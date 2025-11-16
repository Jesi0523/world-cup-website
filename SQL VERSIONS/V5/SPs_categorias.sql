DELIMITER $$
DROP PROCEDURE IF EXISTS sp_crear_categoria$$
CREATE PROCEDURE sp_crear_categoria(
	IN p_nombre VARCHAR(30)
)
BEGIN
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'No se pudo registrar la categoria';
    DECLARE v_categoria_id INT DEFAULT NULL;
    DECLARE v_error_info TEXT;
		
	DECLARE v_existente_id INT;
    DECLARE v_estado TINYINT;
        
    -- categoria duplicada
    DECLARE EXIT HANDLER FOR 1062
    BEGIN
		ROLLBACK;
        SELECT FALSE AS exito, 'Ya existe una categoria con este nombre' AS mensaje, NULL AS id;
    END;
    
    -- handler generico
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
		GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
		ROLLBACK;
        SELECT FALSE AS exito, CONCAT('Error en la base de datos:', v_error_info) AS mensaje, NULL AS id;
    END;
    
  	SET p_nombre = f_normalizar_string(p_nombre);

    START TRANSACTION;
    
    -- se checa si existe o no
	SELECT categoria_id, estado
	INTO v_existente_id, v_estado
    FROM categoria
    WHERE nombre = p_nombre
    LIMIT 1;
    
    IF v_existente_id IS NOT NULL THEN
		IF v_estado = 0 THEN
			UPDATE categoria SET estado = 1, nombre = p_nombre WHERE categoria_id = v_existente_id;
            SET v_mensaje = 'Categoría reactivada con éxito';
            SET v_exito = TRUE;
            SET v_categoria_id = v_existente_id;
		ELSE
			SET v_mensaje = 'Ya existe una categoría activa con ese nombre';
            SET v_exito = FALSE;
			SET v_categoria_id = v_existente_id;
		END IF;
	ELSE
		INSERT INTO categoria(nombre) VALUES (p_nombre);
        SET v_categoria_id = LAST_INSERT_ID();
        SET v_mensaje = 'Categoría creada correctamente';
        SET v_exito = TRUE;
	END IF;
    
    COMMIT;
    
    SELECT v_exito AS exito, v_mensaje AS mensaje, v_categoria_id AS id;
        
END$$

DELIMITER ;

-- TRAER CATEGORIAS
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_categorias$$
CREATE PROCEDURE sp_obtener_categorias()
BEGIN
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "No se encontraron categorias";
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT
            FALSE AS exito,
            CONCAT('Ocurrió un error inesperado: ', v_error_info) as mensaje,
            NULL AS datos;
    END;

	SELECT JSON_ARRAYAGG(
		JSON_OBJECT(
			'categoria_id', c.categoria_id,
            'nombre', c.nombre
        )
    ) 
    INTO v_datos
    FROM v_categorias_activas AS c;
    
    IF v_datos IS NOT NULL AND JSON_LENGTH(v_datos) > 0 THEN
		SET v_exito = TRUE;
        SET v_mensaje = 'Categorias encontradas.';
	ELSE
		SET v_exito = TRUE;
        SET v_mensaje = 'No se encontraron categorias.';
        SET v_datos = JSON_ARRAY(); -- Devuelve [] en vez de NULL
	END IF;
    
	SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;

END$$
DELIMITER ;

-- Editar categoria
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_renombrar_categoria$$
CREATE PROCEDURE sp_renombrar_categoria
(
	IN p_categoria_id INT,
	IN p_nombre VARCHAR(30)
)
BEGIN
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "No se logró renombrar la categoria";
    DECLARE v_error_info TEXT;
    
    DECLARE v_id_existente INT DEFAULT NULL;
	DECLARE v_estado_existente TINYINT;
        
    -- nombre duplicado
    DECLARE EXIT HANDLER FOR 1062
    BEGIN
		ROLLBACK;
        SELECT FALSE AS exito, 'Nombre duplicado, no se puede editar la categoria' AS mensaje, NULL as id;
    END;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
		GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT FALSE AS exito, CONCAT('Error en la base de datos: ', v_error_info) AS mensaje;
    END;
   
	SET p_nombre = f_normalizar_string(p_nombre);
   
    START TRANSACTION;
    
	SELECT categoria_id, estado 
    INTO v_id_existente, v_estado_existente
    FROM categoria 
    WHERE nombre = p_nombre
    AND categoria_id != p_categoria_id
    LIMIT 1;
    
    IF v_id_existente IS NULL THEN -- SE RENOMBRA SI NO EXISTE YA EL NOMBRE
		UPDATE categoria
        SET nombre = CONCAT(nombre, '_temp_update') 
        WHERE categoria_id = p_categoria_id;
        
		UPDATE categoria
        SET nombre = p_nombre
        WHERE categoria_id = p_categoria_id;
        
        IF ROW_COUNT() > 0 THEN
            SET v_exito = TRUE;
            SET v_mensaje = 'Categoría renombrada con éxito.';
        ELSE
            SET v_exito = FALSE;
            SET v_mensaje = 'No se encontró la categoría, ID inválido.';
        END IF;

    ELSE -- YA EXISTE EL NOMBRE
        IF v_id_existente = p_categoria_id THEN
            SET v_exito = TRUE;
            SET v_mensaje = 'El nombre proporcionado es el mismo que el actual.';
        ELSE
            IF v_estado_existente = 1 THEN -- CATEGORIA ACTIVA
                SET v_exito = FALSE;
                SET v_mensaje = 'Ya existe otra categoría activa con ese nombre.';
            ELSE -- CATEGORIA INACTIVA
                SET v_exito = FALSE;
                SET v_mensaje = 'Ya existe una categoría inactiva con ese nombre. Para reactivarla, ingresar el nombre en crear categoria.';
            END IF;
        END IF;
        ROLLBACK;
    END IF;
    
    IF v_exito = TRUE THEN
        COMMIT;
    END IF;
    
    SELECT v_exito as exito, v_mensaje as mensaje;
    
END$$
DELIMITER ;

-- DESACTIVAR CATEGORIA
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_desactivar_categoria$$
CREATE PROCEDURE sp_desactivar_categoria
(
	IN p_categoria_id INT
)
BEGIN
	DECLARE v_mensaje VARCHAR(255) DEFAULT 'No se logró desactivar la categoria';
    DECLARE v_error_info TEXT;
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_filas_afectadas INT;
    
    -- Handler excepciones generales
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
		GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT FALSE AS exito, v_error_info AS mensaje, NULL as ID;
    END;
    
    START TRANSACTION;
    
    -- actualizar estado
    UPDATE categoria SET estado = 0 WHERE categoria_id = p_categoria_id;
    
    SET v_filas_afectadas = ROW_COUNT();
    
    IF v_filas_afectadas = 0 THEN
		SET v_mensaje = 'No se encontró el ID o no se realizaron cambios';
        SET v_exito = TRUE;
    ELSE
		SET v_mensaje = 'Se desactivó correctamente la categoría';
        SET v_exito = TRUE;
    END IF;
    
    COMMIT;
    
    SELECT v_exito AS exito, v_mensaje AS mensaje, p_categoria_id AS id;
    
END$$

DELIMITER ;