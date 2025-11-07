
-- -------- ** SPs PARA MANEJO DE MUNDIALES ** -- -------- 

-- CREAR EL MUNDIAL
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_crear_mundial$$
CREATE PROCEDURE sp_crear_mundial(

    IN p_campeon_id INT,
    IN p_subcampeon_id INT,
    IN p_tercer_lugar_id INT,
    IN p_cuarto_lugar_id INT,
    
    IN p_titulo VARCHAR(150),
    IN p_anio YEAR,
    IN p_descripcion TEXT,
    IN p_lider_goleo VARCHAR(100),
    
    IN p_marcador_campeon TINYINT UNSIGNED,
    IN p_marcador_subcampeon TINYINT UNSIGNED,
    
    IN p_logo MEDIUMBLOB,
    IN p_logo_mime_type VARCHAR(50),
    IN p_portada MEDIUMBLOB,
	IN p_portada_mime_type VARCHAR(50),
    
    IN p_mascota VARCHAR(50),
    IN p_cantante VARCHAR(100),
    IN p_tiempo_extra TEXT,
    IN p_penales_campeon TINYINT UNSIGNED,
    IN p_penales_subcampeon TINYINT UNSIGNED,
    IN p_muerte_subita TEXT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'No se pudo registrar el mundial.';
    DECLARE v_mundial_id INT DEFAULT NULL;
    DECLARE v_error_info TEXT;
    
    -- Handler para Año Duplicado 
    DECLARE EXIT HANDLER FOR 1062
    BEGIN
        ROLLBACK;
        SELECT FALSE as exito, 'Ya existe un mundial registrado con ese año.' as mensaje, NULL as id;
    END;

    -- Handler para cualquier otra excepción SQL
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT FALSE as exito, CONCAT('Error en la base de datos: ', v_error_info) as mensaje, NULL as id;
    END;

    START TRANSACTION;
    
    INSERT INTO mundial (
        campeon_id, subcampeon_id, tercer_lugar_id, cuarto_lugar_id,
        titulo, anio, descripcion, lider_goleo, 
        marcador_campeon, marcador_subcampeon,
        logo, logo_mime_type, portada, portada_mime_type,
        mascota, cantante, tiempo_extra, 
        penales_campeon, penales_subcampeon, muerte_subita
    ) VALUES (
        p_campeon_id, p_subcampeon_id, p_tercer_lugar_id, p_cuarto_lugar_id,
        p_titulo, p_anio, p_descripcion, p_lider_goleo,
        p_marcador_campeon, p_marcador_subcampeon,
        p_logo, p_logo_mime_type, p_portada, p_portada_mime_type,
        p_mascota, p_cantante, p_tiempo_extra,
        p_penales_campeon, p_penales_subcampeon, p_muerte_subita
    );
    
    SET v_mundial_id = LAST_INSERT_ID();
    
    IF v_mundial_id > 0 THEN
        SET v_exito = TRUE;
        SET v_mensaje = 'Mundial creado con éxito.';
        COMMIT;
    ELSE
        ROLLBACK;
    END IF;
    
    SELECT v_exito as exito, v_mensaje as mensaje, v_mundial_id as id;

END$$
DELIMITER ;

-- ES PARA EL INSERT EN mundial_estadio

DELIMITER $$
DROP PROCEDURE IF EXISTS sp_vincular_mundial_estadio$$
CREATE PROCEDURE sp_vincular_mundial_estadio(
    IN p_mundial_id INT,
    IN p_estadio_id INT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "Error al vincular estadio y mundial.";
    DECLARE v_error_info TEXT;
    DECLARE v_filas_afectadas INT DEFAULT 0;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT FALSE as exito, CONCAT('Error SQL: ', v_error_info) as mensaje, NULL as id;
    END;

    -- IGNORE previene un error si el vínculo ya existe, si existe no hace nada
    INSERT IGNORE INTO mundial_estadio (mundial_id, estadio_id)
    VALUES (p_mundial_id, p_estadio_id);
    
    SET v_filas_afectadas = ROW_COUNT(); -- si es que se insertó
    
    IF v_filas_afectadas = 1 THEN -- vinculo nuevo
        SET v_exito = TRUE;
        SET v_mensaje = 'Estadio vinculado al mundial con éxito.';
    ELSEIF v_filas_afectadas = 0 THEN -- ya existia
        SET v_exito = TRUE;
        SET v_mensaje = 'Este estadio ya estaba vinculado al mundial.';
    END IF;

    SELECT v_exito as exito, v_mensaje as mensaje, p_mundial_id as id;

END$$
DELIMITER ;


-- OBTENER LOS MUNDIALES

DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_mundiales$$
CREATE PROCEDURE sp_obtener_mundiales(
    IN p_vista ENUM('id', 'todos_completo', 'todos_simple', 'todos_minimo'),
    IN p_mundial_id INT, -- solo se usa el id en la vista 'id'
    IN p_ordenar_por ENUM('cronologia', 'likes', 'comentarios'), -- para ordenamiento
    IN p_filtro_pais VARCHAR(100) -- para filtro
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "No se encontraron mundiales.";
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;
    
    -- Errores genericos
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT
            FALSE AS exito,
            CONCAT('Ocurrió un error inesperado: ', v_error_info) as mensaje,
            NULL AS datos;
    END;

    CASE p_vista
        WHEN 'id' THEN -- un mundial solo
            SELECT JSON_OBJECT(
                'mundial_id', m.mundial_id, 'titulo', m.titulo, 'anio', m.anio,
                'descripcion', m.descripcion, 
                'mascota', m.mascota, 
                'cantante', m.cantante,
                'lider_goleo', m.lider_goleo, 
                'marcador_campeon', m.marcador_campeon, 'marcador_subcampeon', m.marcador_subcampeon, 
                'tiempo_extra', m.tiempo_extra,
                'penales_campeon', m.penales_campeon, 'penales_subcampeon', m.penales_subcampeon,
                'muerte_subita', m.muerte_subita,
                
                'logo', TO_BASE64(m.logo), 'logo_mime', m.logo_mime_type, 
                'portada', TO_BASE64(m.portada), 'portada_mime', m.portada_mime_type,
                
                'campeon_valor_compuesto', CONCAT(p_campeon.codigo, '|', p_campeon.nombre),
                'subcampeon_valor_compuesto', CONCAT(p_subcampeon.codigo, '|', p_subcampeon.nombre),
                'tercer_lugar_valor_compuesto', CONCAT(p_tercer.codigo, '|', p_tercer.nombre),
                'cuarto_lugar_valor_compuesto', CONCAT(p_cuarto.codigo, '|', p_cuarto.nombre),
                'estadios', ( -- subcunsulta array json para los estadios, usa la view que tiene los datos ya seleccionados
                    SELECT JSON_ARRAYAGG(
                        JSON_OBJECT(
                            'valor', CONCAT(v.api_externa_id, '|', v.estadio_nombre, '|', v.ciudad_nombre, '|', v.pais_nombre),
                            'texto', CONCAT(v.estadio_nombre, ' (', v.ciudad_nombre, ')'),
                            'pais_codigo', v.pais_codigo
                        )
                    )
                    FROM mundial_estadio AS me
                    JOIN v_estadios_info_completa AS v ON me.estadio_id = v.estadio_id 
                    WHERE me.mundial_id = m.mundial_id
                )
            )
            INTO v_datos
            FROM mundial m
            
            -- joins para los paises de los podios
            LEFT JOIN pais p_campeon ON m.campeon_id = p_campeon.pais_id
            LEFT JOIN pais p_subcampeon ON m.subcampeon_id = p_subcampeon.pais_id
            LEFT JOIN pais p_tercer ON m.tercer_lugar_id = p_tercer.pais_id
            LEFT JOIN pais p_cuarto ON m.cuarto_lugar_id = p_cuarto.pais_id
            WHERE m.mundial_id = p_mundial_id; 
            
		WHEN 'todos_completo' THEN -- todos los mundiales + filtros y ordenamiento (cronologia por default)
            SELECT JSON_OBJECTAGG(idx, jsonObject) -- es jsonObjectAgg pq el arrayAgg no respeta el ordenby
            INTO v_datos
            FROM (
                SELECT 
                    ids_ordenados.idx, -- los indices para el objeto
                    JSON_OBJECT( -- json de cada mundial
                        'mundial_id', m.mundial_id, 'titulo', m.titulo, 'anio', m.anio,
                        'descripcion', m.descripcion, 
                        'mascota', m.mascota, 
                        'cantante', m.cantante,
                        'lider_goleo', m.lider_goleo, 
                        'marcador_campeon', m.marcador_campeon, 'marcador_subcampeon', m.marcador_subcampeon, 
                        'tiempo_extra', m.tiempo_extra,
                        'penales_campeon', m.penales_campeon, 'penales_subcampeon', m.penales_subcampeon,
                        'muerte_subita', m.muerte_subita, 
                        
                        'logo', TO_BASE64(m.logo), 'logo_mime', m.logo_mime_type,
                        'portada', TO_BASE64(m.portada), 'portada_mime', m.portada_mime_type,
                        
                        'campeon_valor_compuesto', CONCAT(p_campeon.codigo, '|', p_campeon.nombre),
                        'subcampeon_valor_compuesto', CONCAT(p_subcampeon.codigo, '|', p_subcampeon.nombre),
                        'tercer_lugar_valor_compuesto', CONCAT(p_tercer.codigo, '|', p_tercer.nombre),
                        'cuarto_lugar_valor_compuesto', CONCAT(p_cuarto.codigo, '|', p_cuarto.nombre),
                        
                        'estadios', ( -- subcunsulta array json para los estadios, usa la view que tiene los datos ya seleccionados
                            SELECT JSON_ARRAYAGG(
                                JSON_OBJECT(
                                    'valor', CONCAT(ve.api_externa_id, '|', ve.estadio_nombre, '|', ve.ciudad_nombre, '|', ve.pais_nombre),
                                    'texto', CONCAT(ve.estadio_nombre),
                                    'pais_codigo', ve.pais_codigo
                                )
                            )
                            FROM mundial_estadio AS me
                            JOIN v_estadios_info_completa AS ve ON me.estadio_id = ve.estadio_id 
                            WHERE me.mundial_id = m.mundial_id
                        )
                    ) AS jsonObject
                
                FROM ( -- sub consulta para el sorted ids
                    SELECT  -- filtra y ordena con datos mas ligeros, la vista simple, para evitar que expote la memoria
                        m.mundial_id,
                        ROW_NUMBER() OVER ( -- genera el numero de fila
                            ORDER BY 
                                CASE WHEN p_ordenar_por = 'likes' THEN v.total_likes END DESC,
                                CASE WHEN p_ordenar_por = 'comentarios' THEN v.total_comentarios END DESC,
                                CASE WHEN p_ordenar_por = 'cronologia' THEN m.anio END DESC
                        ) - 1 AS idx
                    FROM mundial m
                    LEFT JOIN v_mundiales_tarjeta_simple v ON m.mundial_id = v.mundial_id -- tmb sirve la view para ordenar por los likes y comentariso
                    WHERE ( -- para filtrar
						p_filtro_pais IS NULL OR -- si es null no filtra
						v.paises LIKE CONCAT( -- si no no es nullo aja, se busca el nombre, puede ser de q MX|Mexico o solo de q, Mexico
							'%', 
							SUBSTRING_INDEX(p_filtro_pais, '|', -1), 
							'%'
						)
					)
                ) AS ids_ordenados
                
                -- para podios
                JOIN mundial m ON ids_ordenados.mundial_id = m.mundial_id
                LEFT JOIN pais p_campeon ON m.campeon_id = p_campeon.pais_id
                LEFT JOIN pais p_subcampeon ON m.subcampeon_id = p_subcampeon.pais_id
                LEFT JOIN pais p_tercer ON m.tercer_lugar_id = p_tercer.pais_id
                LEFT JOIN pais p_cuarto ON m.cuarto_lugar_id = p_cuarto.pais_id
                
            ) AS sub;
		
        WHEN 'todos_simple' THEN -- tarjetas simples para el mundial
			SELECT JSON_OBJECTAGG(idx, jsonObject) -- lo mismo, con obj para ordenar
			INTO v_datos
			FROM (
			SELECT 
				ROW_NUMBER() OVER ( -- para el indice
					ORDER BY
						CASE WHEN p_ordenar_por = 'likes' THEN v.total_likes END DESC,
						CASE WHEN p_ordenar_por = 'comentarios' THEN v.total_comentarios END DESC,
						CASE WHEN p_ordenar_por = 'cronologia' THEN v.anio END DESC
				) - 1 AS idx, 
				JSON_OBJECT( -- tarjeta
					'mundial_id', v.mundial_id,
					'titulo', v.titulo,
					'anio', v.anio,
					'descripcion', v.descripcion, 
					'portada', TO_BASE64(v.portada), 
					'portada_mime', v.portada_mime_type,
					'paises', v.paises,
					'ciudades', v.ciudades,
					'total_likes', v.total_likes,
					'total_comentarios', v.total_comentarios
				) AS jsonObject
			FROM v_mundiales_tarjeta_simple AS v -- de la vista
            WHERE (
				p_filtro_pais IS NULL OR
				v.paises LIKE CONCAT(
					'%', 
					SUBSTRING_INDEX(p_filtro_pais, '|', -1), 
					'%'
				)
			)
		) AS sub;
        
        WHEN 'todos_minimo' THEN -- titulo, año e id
			SELECT JSON_OBJECTAGG(idx, jsonObject) -- lo mismo, con obj para ordenar
			INTO v_datos
			FROM (
			SELECT 
				ROW_NUMBER() OVER ( -- para el indice
					ORDER BY v.anio DESC
				) - 1 AS idx, 
				JSON_OBJECT( -- tarjeta
					'mundial_id', v.mundial_id,
					'titulo', v.titulo,
					'anio', v.anio
				) AS jsonObject
			FROM v_mundiales_tarjeta_simple AS v -- de la vista
		) AS sub;
            
		END CASE;

    IF v_datos IS NOT NULL THEN -- si no es null, todo bien
        SET v_exito = TRUE;
        SET v_mensaje = 'Mundiales obtenidos con éxito.';
    ELSEIF (p_vista = 'todos_completo' OR p_vista = 'todos_simple') THEN -- si es null, pero la vista son esas, ps nomas no hay
        SET v_exito = TRUE;
        SET v_datos = JSON_OBJECT();
        SET v_mensaje = 'No se encontraron mundiales.';
    END IF;

    SELECT v_exito AS exito, v_mensaje AS mensaje, v_datos AS datos;

END$$
DELIMITER ;


-- ACTUALIZAR MUNDIAL --

DELIMITER $$
DROP PROCEDURE IF EXISTS sp_actualizar_mundial$$
CREATE PROCEDURE sp_actualizar_mundial(
    IN p_mundial_id INT,
    
    IN p_campeon_id INT,
    IN p_subcampeon_id INT,
    IN p_tercer_lugar_id INT,
    IN p_cuarto_lugar_id INT,
    
    IN p_titulo VARCHAR(150),
    IN p_anio YEAR,
    IN p_descripcion TEXT,
    IN p_lider_goleo VARCHAR(100),
    
    IN p_marcador_campeon TINYINT UNSIGNED,
    IN p_marcador_subcampeon TINYINT UNSIGNED,
    
    IN p_logo MEDIUMBLOB,
    IN p_portada MEDIUMBLOB,
    
    IN p_logo_mime_type VARCHAR(50),
    IN p_portada_mime_type VARCHAR(50),

    -- opcionales
    IN p_mascota VARCHAR(50),
    IN p_cantante VARCHAR(100),
    IN p_tiempo_extra TEXT,
    IN p_penales_campeon VARCHAR(10),
    IN p_penales_subcampeon VARCHAR(10),
    IN p_muerte_subita TEXT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'Operación no completada.';
    DECLARE v_error_info TEXT;
    DECLARE v_filas_afectadas INT DEFAULT 0;
	DECLARE v_penales_subcampeon INT DEFAULT NULL;
	DECLARE v_penales_campeon INT DEFAULT NULL;

    -- Handler para Año Duplicado
    DECLARE EXIT HANDLER FOR 1062
    BEGIN
        ROLLBACK;
        SELECT FALSE as exito, 'El año del mundial ya está en uso por otro registro.' as mensaje, p_mundial_id as id;
    END;

	-- Generico
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT FALSE as exito, CONCAT('Error en la base de datos: ', v_error_info) as mensaje, p_mundial_id as id;
    END;

    START TRANSACTION;

    -- validar que el id exista
    IF p_mundial_id IS NULL OR p_mundial_id <= 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El ID del mundial no es válido.';
    END IF;

	IF p_penales_subcampeon = '' || NULL THEN
		SET v_penales_subcampeon = NULL;
	ELSE
		SET v_penales_subcampeon = p_penales_subcampeon;
	END IF;
    
	IF p_penales_campeon = '' || NULL THEN
		SET v_penales_campeon = NULL;
	ELSE
		SET v_penales_campeon = p_penales_campeon;
	END IF;

    UPDATE mundial -- actualizar solo los campos que no se pasaron como nulos
    SET
        campeon_id = IFNULL(p_campeon_id, campeon_id),
        subcampeon_id = IFNULL(p_subcampeon_id, subcampeon_id),
        tercer_lugar_id = IFNULL(p_tercer_lugar_id, tercer_lugar_id),
        cuarto_lugar_id = IFNULL(p_cuarto_lugar_id, cuarto_lugar_id),
        titulo = IFNULL(p_titulo, titulo),
        anio = IFNULL(p_anio, anio),
        descripcion = IFNULL(p_descripcion, descripcion),
        mascota = IFNULL(p_mascota, mascota),
        cantante = IFNULL(p_cantante, cantante),
        marcador_campeon = IFNULL(p_marcador_campeon, marcador_campeon),
        marcador_subcampeon = IFNULL(p_marcador_subcampeon, marcador_subcampeon),
        lider_goleo = IFNULL(p_lider_goleo, lider_goleo),
        tiempo_extra = IFNULL(p_tiempo_extra, tiempo_extra),
        penales_campeon = v_penales_campeon, -- checar
        penales_subcampeon = v_penales_subcampeon, -- checar
        muerte_subita = IFNULL(p_muerte_subita, muerte_subita),
        logo = IFNULL(p_logo, logo),
        logo_mime_type = IFNULL(p_logo_mime_type, logo_mime_type),
        portada = IFNULL(p_portada, portada),
        portada_mime_type = IFNULL(p_portada_mime_type, portada_mime_type)
    WHERE
        mundial_id = p_mundial_id;
        
    SET v_filas_afectadas = ROW_COUNT();

    IF v_filas_afectadas = 0 THEN -- si es 0 los datos eran iguales o no se enviaron
        SET v_exito = TRUE;
        SET v_mensaje = 'No se detectaron cambios en los datos.';
    ELSE
        SET v_exito = TRUE;
        SET v_mensaje = 'Mundial actualizado con éxito.';
    END IF;
    
    COMMIT;
    
    -- Devolver el resultado
    SELECT v_exito as exito, v_mensaje as mensaje;

END$$
DELIMITER ;

-- Desvincular los estadios y el mundial
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_desvincular_estadios$$
CREATE PROCEDURE sp_desvincular_estadios(
    IN p_mundial_id INT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'Error al desvincular estadios.';
    DECLARE v_error_info TEXT;
    DECLARE v_filas_afectadas INT DEFAULT 0;

	-- error generico
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT FALSE as exito, CONCAT('Error SQL: ', v_error_info) as mensaje, p_mundial_id as id;
    END;

    START TRANSACTION;

	-- validacion id
    IF p_mundial_id IS NULL OR p_mundial_id <= 0 THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'El ID del mundial no es válido.';
    END IF;

	-- borrar los estadios que pertenezcan a un mundial
    DELETE FROM mundial_estadio
    WHERE mundial_id = p_mundial_id;
    
    SET v_filas_afectadas = ROW_COUNT();
    
    SET v_exito = TRUE;
    SET v_mensaje = CONCAT('Vinculaciones de estadios eliminadas: ', v_filas_afectadas);
    
    COMMIT;
    
    SELECT v_exito as exito, v_mensaje as mensaje, p_mundial_id as id;

END$$
DELIMITER ;
