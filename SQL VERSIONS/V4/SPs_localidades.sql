
-- -------- ** SPs PARA MANEJO DE LOCALIDADES (NO DE MUNDIALES) ** -- -------- 
-- PAISES --
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_crear_pais$$
CREATE PROCEDURE sp_obtener_crear_pais
(
    IN p_nombre_pais VARCHAR(100),
    IN p_codigo VARCHAR(10)
)
BEGIN
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "Error insertando o leyendo paises";
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
		GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT
			FALSE AS exito,
            CONCAT ('Ocurrió un error inesperado: ', v_error_info) as mensaje,
            NULL AS datos;
    END;

	SELECT
        JSON_OBJECT(
            'pais_id', pais_id
        )
    INTO v_datos
    FROM 
        pais AS p
    WHERE 
        p.nombre = p_nombre_pais AND p.codigo = p_codigo;

    IF v_datos IS NOT NULL THEN -- GET si el pais existe
		SET v_exito = TRUE;
		SET v_mensaje = "Pais encontrado con exito";
	ELSE  -- SET si el pais no existe
		INSERT INTO pais (nombre, codigo) VALUES (p_nombre_pais, p_codigo);
        SELECT
        JSON_OBJECT(
            'pais_id', LAST_INSERT_ID()
        )
		INTO v_datos;
        SET v_exito = TRUE;
		SET v_mensaje = "Pais insertado con exito";
    END IF;

   SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos; -- en ambos casos devuelve el id
END$$
DELIMITER ;

-- CIUDADES --
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_crear_ciudad$$
CREATE PROCEDURE sp_obtener_crear_ciudad
(
    IN p_pais_id INT,
    IN p_nombre_ciudad VARCHAR(150)
)
BEGIN
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "Error insertando o leyendo ciudad";
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
		GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT
			FALSE AS exito,
            CONCAT ('Ocurrió un error inesperado: ', v_error_info) as mensaje,
            NULL AS datos;
    END;

	SELECT
		JSON_OBJECT(
			'ciudad_id', ciudad_id
        )
	INTO v_datos
	FROM ciudad AS c WHERE c.pais_id = p_pais_id && c.nombre = p_nombre_ciudad;

    IF v_datos IS NOT NULL THEN  -- encontro la ciudad y la devuelve
		SET v_exito = TRUE;
		SET v_mensaje = "Ciudad encontrada con exito";
	ELSE  -- la inserta si no
		INSERT INTO ciudad (pais_id, nombre) VALUES (p_pais_id, p_nombre_ciudad);
        SELECT
        JSON_OBJECT(
            'ciudad_id', LAST_INSERT_ID()
        )
		INTO v_datos;
        SET v_exito = TRUE;
		SET v_mensaje = "Ciudad insertada con exito";
    END IF;

   SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;
END$$
DELIMITER ;

-- ESTADIOS --
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_crear_estadio$$
CREATE PROCEDURE sp_obtener_crear_estadio
(
    IN p_estadio_api_externa_id INT,
	IN p_ciudad_id INT,
    IN p_nombre_estadio VARCHAR(150)
)
BEGIN
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "Error insertando o leyendo estadio";
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
		GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT
			FALSE AS exito,
            CONCAT ('Ocurrió un error inesperado: ', v_error_info) as mensaje,
            NULL AS datos;
    END;

	-- LLAVE EXTERNA YA EXISTE
	DECLARE EXIT HANDLER FOR 1062
    BEGIN
        ROLLBACK;
        SELECT FALSE as exito, 'El id de la api externa ya está en uso por otro estadio.' as mensaje;
    END;

	SELECT
		JSON_OBJECT(
			'estadio_id', estadio_id
        )
	INTO v_datos
	FROM estadio AS e WHERE e.api_externa_id = p_estadio_api_externa_id;

    IF v_datos IS NOT NULL THEN  -- GET
		SET v_exito = TRUE;
		SET v_mensaje = "Estadio encontrado con exito";
	ELSE  -- SET
		INSERT INTO estadio (ciudad_id, api_externa_id, nombre) VALUES (p_ciudad_id, p_estadio_api_externa_id, p_nombre_estadio);
        SELECT
        JSON_OBJECT(
            'estadio_id', LAST_INSERT_ID()
        )
		INTO v_datos;
        SET v_exito = TRUE;
		SET v_mensaje = "Estadio insertado con exito";
    END IF;

   SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;
END$$
DELIMITER ;