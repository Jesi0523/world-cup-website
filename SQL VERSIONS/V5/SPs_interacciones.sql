-- toggle del like
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_toggle_publicacion_reaccion$$
CREATE PROCEDURE sp_toggle_publicacion_reaccion(
    IN p_publicacion_id INT,
    IN p_usuario_id INT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255);
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
		ROLLBACK;
		GET DIAGNOSTICS CONDITION 1 v_mensaje = MESSAGE_TEXT;
        SELECT FALSE AS exito, v_mensaje AS mensaje;
    END;
		
    START TRANSACTION;
    
    -- se intante eliminar el like
    DELETE FROM publicacion_reaccion
    WHERE publicacion_id = p_publicacion_id AND usuario_id = p_usuario_id;
    
    -- si el count es mayor a 0, el like existía y se eliminó
    IF ROW_COUNT() > 0 THEN
        SET v_exito = TRUE;
        SET v_mensaje = 'Reacción eliminada Dislike';
    ELSE
        -- si el count fue 0, se inserta el like
        INSERT INTO publicacion_reaccion (publicacion_id, usuario_id)
        VALUES (p_publicacion_id, p_usuario_id);
        
        IF ROW_COUNT() > 0 THEN
            SET v_exito = TRUE;
            SET v_mensaje = 'Reacción registrada - Like';
        ELSE
            SET v_exito = FALSE;
            SET v_mensaje = 'Fallo al registrar la reacción.';
        END IF;
    END IF;
    
    IF v_exito THEN
        COMMIT;
    ELSE
        ROLLBACK;
    END IF;
    
    SELECT v_exito AS exito, v_mensaje AS mensaje;

END$$
DELIMITER ;

DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_usuarios_con_likes$$
CREATE PROCEDURE sp_obtener_usuarios_con_likes(
    IN p_publicacion_id INT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "No hay usuarios que hayan reaccionado a esta publicación.";
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;
	
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT FALSE AS exito, CONCAT('Error SQL: ', v_error_info) AS mensaje, NULL AS id;
    END;
    
    SELECT 
        JSON_OBJECTAGG(idx, jsonObject)
    INTO v_datos
    FROM (
        SELECT 
            ROW_NUMBER() OVER (ORDER BY v.publicacion_id) - 1 AS idx,
            JSON_OBJECT(
                'usuario_id', v.usuario_id,
                'nombre', v.usuario_nombre,
                'avatar_base64', v.usuario_avatar_base64
            ) AS jsonObject
        FROM v_publicacion_reacciones_usuarios AS v
        WHERE v.publicacion_id = p_publicacion_id
    ) AS sub;

    SELECT TRUE AS exito, 
   IF(v_datos IS NOT NULL AND JSON_LENGTH(v_datos) > 0, 
	  'Reacciones obtenidas con éxito.', 
	  v_mensaje) AS mensaje, 
   IFNULL(v_datos, JSON_OBJECT()) AS datos;
           
END$$
DELIMITER ;

-- OBTENER COMENTARIOS POR USUARIO

DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_usuarios_con_comentarios$$
CREATE PROCEDURE sp_obtener_usuarios_con_comentarios(
    IN p_publicacion_id INT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "No hay usuarios que hayan comentado en esta publicación.";
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;

    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT FALSE AS exito, CONCAT('Error SQL: ', v_error_info) AS mensaje, NULL AS datos;
    END;
    
    SELECT 
        JSON_OBJECTAGG(idx, jsonObject)
    INTO v_datos
    FROM (
        SELECT 
            ROW_NUMBER() OVER (ORDER BY v.usuario_id) - 1 AS idx, 
            JSON_OBJECT(
                'usuario_id', v.usuario_id,
                'nombre', v.usuario_nombre,
                'avatar_base64', v.usuario_avatar_base64
            ) AS jsonObject
        FROM v_publicacion_comentarios_usuarios AS v
        WHERE v.publicacion_id = p_publicacion_id
    ) AS sub;

    SELECT 
        TRUE AS exito, 
        IF(v_datos IS NOT NULL AND JSON_LENGTH(v_datos) > 0, 
            'Comentarios obtenidos con éxito.', 
            v_mensaje) AS mensaje, 
        IFNULL(v_datos, JSON_OBJECT()) AS datos;
        
END$$
DELIMITER ;

-- CREAR COMENTARIO
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_crear_comentario$$
CREATE PROCEDURE sp_crear_comentario(
    IN p_publicacion_id INT,
    IN p_usuario_id INT,
    IN p_padre_id INT, -- NULL si es el primer comentario   
    IN p_descripcion TEXT
)
BEGIN
    DECLARE v_comentario_id INT;
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'Fallo al registrar el comentario.';
    DECLARE v_error_info TEXT;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT FALSE AS exito, CONCAT('Error SQL: ', v_error_info) AS mensaje, NULL AS id;
    END;

    START TRANSACTION;

    IF p_publicacion_id IS NULL OR p_usuario_id IS NULL OR p_descripcion IS NULL OR p_descripcion = '' THEN
        SET v_mensaje = 'Datos incompletos para el comentario.';
    ELSE
        INSERT INTO comentario (
            publicacion_id, 
            usuario_id, 
            padre_id, 
            descripcion
        )
        VALUES (
            p_publicacion_id, 
            p_usuario_id, 
            p_padre_id, 
            p_descripcion
        );
        
        SET v_comentario_id = LAST_INSERT_ID();
        
        IF v_comentario_id > 0 THEN
            SET v_exito = TRUE;
            SET v_mensaje = 'Comentario registrado con éxito.';
        END IF;
    END IF;

    IF v_exito THEN
        COMMIT;
    ELSE
        ROLLBACK;
    END IF;

    SELECT v_exito AS exito, v_mensaje AS mensaje, IF(v_exito, v_comentario_id, NULL) AS id;

END$$
DELIMITER ;


DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_comentarios$$
CREATE PROCEDURE sp_obtener_comentarios(
    IN p_publicacion_id INT
)
BEGIN
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;

    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT FALSE AS exito, CONCAT('Error SQL: ', v_error_info) AS mensaje, NULL AS datos;
    END; 

    SELECT 
        JSON_OBJECTAGG(idx, jsonObject)
    INTO v_datos
    FROM (
        SELECT 
            ROW_NUMBER() OVER (
                ORDER BY
                    v.fecha_padre DESC,         -- padres más recientes primero
                    v.padre_id IS NULL DESC,     -- primero el padre, luego hijos
                    v.fecha_creacion ASC       -- hijos más antiguos primero
            ) - 1 AS idx,

            JSON_OBJECT(
                'comentario_id', v.comentario_id,
                'publicacion_id', v.publicacion_id,
                'usuario_id', v.usuario_id,
                'padre_id', v.padre_id,
                'descripcion', v.descripcion,
                'nombre', v.usuario_nombre,
                'estado', v.estado,
                'fecha_creacion', v.fecha_creacion,
                'usuario_avatar', v.usuario_avatar_base64
            ) AS jsonObject

        FROM v_comentarios_publicacion AS v
        WHERE v.publicacion_id = p_publicacion_id
    ) AS sub;

    SELECT TRUE AS exito,
           IF(v_datos IS NOT NULL AND JSON_LENGTH(v_datos) > 0,
              'Comentarios obtenidos con éxito.',
              'No hay usuarios que hayan comentado esta publicación.') AS mensaje,
           IFNULL(v_datos, JSON_OBJECT()) AS datos;

END$$
DELIMITER ;


DELIMITER $$
DROP PROCEDURE IF EXISTS sp_eliminar_comentario$$
CREATE PROCEDURE sp_eliminar_comentario(
    IN p_comentario_id INT,
    IN p_rol_usuario VARCHAR(10)
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'No autorizado para eliminar este comentario.';
    DECLARE v_info_error TEXT;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
		ROLLBACK;
        GET DIAGNOSTICS CONDITION 1 v_info_error = MESSAGE_TEXT;
        SELECT FALSE AS exito, v_info_error AS mensaje;
    END;
    
    START TRANSACTION;

    IF p_rol_usuario = 'Admin' THEN
        UPDATE comentario
        SET 
            estado = 0,
            descripcion = '[Mensaje eliminado por el administrador]'
        WHERE 
            comentario_id = p_comentario_id;
        
        IF ROW_COUNT() > 0 THEN
            SET v_exito = TRUE;
            SET v_mensaje = 'Comentario eliminado con éxito.';
        ELSE
            SET v_mensaje = 'El comentario no existe o ya ha sido eliminado.';
        END IF;
        
    END IF;

    IF v_exito THEN
        COMMIT;
    ELSE
        ROLLBACK;
    END IF;
    
    SELECT v_exito AS exito, v_mensaje AS mensaje;

END$$
DELIMITER ;


-- REGISTRAR VISUALIZACION
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_registrar_vista$$
CREATE PROCEDURE sp_registrar_vista(
	IN p_publicacion_id INT
)
BEGIN
    DECLARE v_error_info TEXT;
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
     DECLARE v_mensaje VARCHAR(255) DEFAULT 'No se logró registrar la vista';
     
	DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
		ROLLBACK;
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT FALSE AS exito, v_error_info AS mensaje;
    END;
    
    START TRANSACTION;
		UPDATE publicacion 
        SET vistas = vistas + 1 
        WHERE publicacion_id = p_publicacion_id;
		
		SET v_exito = TRUE;
        SET v_mensaje = 'Vista registrada con exito';
    COMMIT;
    
    SELECT v_exito AS exito, v_mensaje AS mensaje;
    
END$$
DELIMITER ;