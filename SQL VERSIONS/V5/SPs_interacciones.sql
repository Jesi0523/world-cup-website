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
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "No hay usuarios que hayan reaccionado a esta publicación.";
    DECLARE v_datos JSON DEFAULT NULL;
    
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
