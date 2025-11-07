CREATE UNIQUE INDEX inx_categoria_nombre ON categoria(nombre);

SELECT * FROM categoria;	 
UPDATE categoria SET nombre = 'prueba2' WHERE categoria_id = 3;
UPDATE categoria SET estado = 0 WHERE nombre = 'aaa';
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE categoria;
SET FOREIGN_KEY_CHECKS = 1;

CALL sp_renombrar_categoria('deporte', 5);

DELIMITER $$
DROP FUNCTION IF EXISTS f_normalizar_string$$
CREATE FUNCTION f_normalizar_string
( 
    p_string TEXT
)
RETURNS TEXT
DETERMINISTIC
BEGIN
RETURN CONCAT(
        UPPER(LEFT(p_string, 1)), 
        LOWER(SUBSTRING(p_string, 2))
    );
END$$
DELIMITER ;



-- PRUEBA DE CREAR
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
    
    START TRANSACTION;
    
    -- se checa si existe o no
	SELECT categoria_id, estado
	INTO v_existente_id, v_estado
    FROM categoria
    WHERE nombre = p_nombre
    LIMIT 1;
    
    IF v_existente_id IS NOT NULL THEN
		IF v_estado = 0 THEN
			UPDATE categoria SET estado = 1 WHERE categoria_id = v_existente_id;
            SET v_mensaje = 'Categoria reactivada con exito';
            SET v_exito = TRUE;
            SET v_categoria_id = v_existente_id;
		ELSE
			SET v_mensaje = 'Ya existe una categoria activa con ese nombre';
            SET v_exito = FALSE;
			SET v_categoria_id = v_existente_id;
		END IF;
	ELSE
		INSERT INTO categoria(nombre) VALUES (p_nombre);
        SET v_categoria_id = LAST_INSERT_ID();
        SET v_mensaje = 'Categoria creada correctamente';
        SET v_exito = TRUE;
	END IF;
    
    COMMIT;
    
    SELECT v_exito AS exito, v_mensaje AS mensaje, v_categoria_id AS id;
        
END$$

DELIMITER ;