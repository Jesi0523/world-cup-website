DELIMITER $$
DROP PROCEDURE IF EXISTS sp_crear_categoria;
CREATE PROCEDURE sp_crear_categoria(
	IN p_nombre VARCHAR(30)
)
BEGIN
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'No se pudo registrar la categoria';
    DECLARE v_categoria_id INT DEFAULT NULL;
    DECLARE v_error_info TEXT;
    
    -- Handler para nombre duplicado
    DECLARE EXIT HANDLER FOR 1062
    BEGIN
        ROLLBACK;
        SELECT FALSE as exito, 'Ya existe una categoria con ese nombre.' as mensaje, NULL as id;
    END;

    -- Handler para cualquier otra excepción SQL
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT FALSE as exito, CONCAT('Error en la base de datos: ', v_error_info) as mensaje, NULL as id;
    END;
    
    START TRANSACTION;
    
    INSERT INTO categoria(nombre) VALUES(p_nombre);
    
    SET v_categoria_id = LAST_INSERT_ID();
    
    IF v_categoria_id > 0 THEN -- id valido
        SET v_exito = TRUE;
        SET v_mensaje = 'Categoria creada con éxito.';
        COMMIT;
    ELSE
        ROLLBACK;
    END IF;
    
    SELECT v_exito as exito, v_mensaje as mensaje, v_categoria_id as id;

END$$
DELIMITER ;

-- TRAER CATEGORIAS
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_categorias;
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
    FROM categoria AS c
    WHERE c.estado = 1;
    
    IF v_datos IS NOT NULL THEN
		SET v_exito = TRUE;
        SET v_mensaje = 'Categorias encontradas.';
	END IF;
    
	SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;

END$$
DELIMITER ;