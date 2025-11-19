DELIMITER $$
DROP PROCEDURE IF EXISTS sp_crear_publicacion$$
CREATE PROCEDURE sp_crear_publicacion(
	IN p_usuario_id INT,
	IN p_mundial_id INT,
	IN p_seleccion_id INT,
	IN p_titulo VARCHAR(150),
	IN p_descripcion TEXT,
	IN p_categorias_json JSON, -- [1, 5, 8]
	IN p_multimedia_json JSON -- [{si}]
)
BEGIN
	DECLARE v_error_info TEXT;
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
	DECLARE v_mensaje VARCHAR(255) DEFAULT 'No se pudo registrar la publicacion';
	DECLARE v_publicacion_id INT DEFAULT NULL;
	
	-- para bucle de multimedia
	DECLARE v_i_multi INT DEFAULT 0;
	DECLARE v_multimedia_cantidad INT;
	DECLARE v_multimedia_id INT;
	DECLARE v_i_multitem JSON;
	
	-- para bucle de categorias
    DECLARE v_i_multi_cat INT DEFAULT 0;
    DECLARE v_categoria_cantidad INT;
    DECLARE v_categoria_id_item INT;
    
	DECLARE EXIT HANDLER FOR SQLEXCEPTION
	BEGIN
		GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
		ROLLBACK;
		SELECT FALSE AS exito, v_error_info AS mensaje, NULL AS id;
	END;
	
	START TRANSACTION;
	
	-- INSERT EN LA TABLA DE PUBLICACION
	INSERT INTO publicacion(usuario_id, mundial_id, seleccion_id, titulo, descripcion)
	VALUES(p_usuario_id, p_mundial_id, p_seleccion_id, p_titulo, p_descripcion);
	
	SET v_publicacion_id = LAST_INSERT_ID();

	-- INSERT EN LA TABLA DE PUBLICACION_CATEGORIA
	SET v_categoria_cantidad = JSON_LENGTH(p_categorias_json);
    
    WHILE v_i_multi_cat < v_categoria_cantidad DO
        SET v_categoria_id_item = JSON_EXTRACT(p_categorias_json, CONCAT('$[', v_i_multi_cat, ']'));
        
        INSERT INTO publicacion_categoria (publicacion_id, categoria_id)
        VALUES (v_publicacion_id, v_categoria_id_item);
        
        SET v_i_multi_cat = v_i_multi_cat + 1;
    END WHILE;
		
	-- INSERT EN LA TABLA DE MULTIMEDIA
	SET v_multimedia_cantidad = JSON_LENGTH(p_multimedia_json);
	
	WHILE v_i_multi < v_multimedia_cantidad DO
	-- se agarra el tipo de objeto {"tipo_contenido", "imagen", "video", "mime"}
	SET v_i_multitem = JSON_EXTRACT(p_multimedia_json, CONCAT('$[', v_i_multi, ']'));
	
	INSERT INTO multimedia (
		tipo_contenido,
		imagen,
		video,
		mime_type
	)
	VALUES (
		JSON_UNQUOTE(JSON_EXTRACT(v_i_multitem, '$.tipo_contenido')),
		IF(
			JSON_UNQUOTE(JSON_EXTRACT(v_i_multitem, '$.tipo_contenido')) = 'Imagen',
			FROM_BASE64(JSON_UNQUOTE(JSON_EXTRACT(v_i_multitem, '$.blob'))),
			NULL
		),
		IF(
			JSON_UNQUOTE(JSON_EXTRACT(v_i_multitem, '$.tipo_contenido')) = 'Video',
			FROM_BASE64(JSON_UNQUOTE(JSON_EXTRACT(v_i_multitem, '$.blob'))),
			NULL
		),
		JSON_UNQUOTE(JSON_EXTRACT(v_i_multitem, '$.mime'))
	);
	
	-- el id del ultimo insert
	SET v_multimedia_id = LAST_INSERT_ID();
	
	-- INSERT EN LA TABLA DE PUBLICACION-MULTIMEDIA
	INSERT INTO publicacion_multimedia (publicacion_id, multimedia_id)
	VALUES (v_publicacion_id, v_multimedia_id);
	
	SET v_i_multi = v_i_multi + 1;
END WHILE;
	
	-- FINAL --
	SET v_exito = TRUE;
	SET v_mensaje = 'Publicacion registrada con exito.';
	
	COMMIT;
	
	SELECT v_exito as exito, v_mensaje as mensaje, v_publicacion_id as id;
END$$
DELIMITER ;



DELIMITER $$
DROP PROCEDURE IF EXISTS sp_buscar_publicaciones$$
CREATE PROCEDURE sp_buscar_publicaciones(
	IN p_texto_busqueda VARCHAR(255),
    IN p_buscar_usuario VARCHAR(5), -- 'Si' 'No'
    IN p_categoria_nombre VARCHAR(100),
    IN p_mundial_anio INT, 
    IN p_pais_sede_nombre VARCHAR(100)
)
BEGIN
	DECLARE v_datos JSON DEFAULT NULL;
	SELECT JSON_OBJECTAGG(idx, jsonObject)
		INTO v_datos
		FROM (
			SELECT
				ROW_NUMBER() OVER (
					ORDER BY
						CASE WHEN p_ordenar_por = 'likes' THEN v.total_likes END DESC,
						v.fecha_aprobacion DESC
				) - 1 AS idx,
				
				JSON_OBJECT(
					'publicacion_id', v.publicacion_id, 
					'categorias', JSON_EXTRACT(CONCAT('["', REPLACE(v.categorias, ' | ', '", "'), '"]'), '$')
				) AS jsonObject
				
			FROM v_publicaciones_aprobadas AS v 
			
			WHERE 1=1
			
			AND (
				p_categoria_nombre IS NULL 
				OR FIND_IN_SET(p_categoria_nombre, REPLACE(v.categorias, ' | ', ',')) > 0
			)
			
			AND (p_mundial_anio IS NULL OR v.anio = p_mundial_anio)
			
			AND (
				p_pais_sede_nombre IS NULL 
				OR v.paises LIKE CONCAT('%', p_pais_sede_nombre, '%')
			)
			
			AND (
				p_texto_busqueda IS NULL OR p_texto_busqueda = ''
				OR (
					(p_buscar_usuario = 'Si' AND v.usuario_nombre LIKE CONCAT('%', p_texto_busqueda, '%'))
					
					OR (p_buscar_usuario = 'No' AND (
						v.titulo LIKE CONCAT('%', p_texto_busqueda, '%') OR
						v.descripcion_corta LIKE CONCAT('%', p_texto_busqueda, '%')
					))
				)
			)
			
		) AS sub;
		
		SELECT TRUE AS exito, IF(v_datos IS NOT NULL AND JSON_LENGTH(v_datos) > 0, 'Búsqueda exitosa.', 'No se encontraron resultados.') AS mensaje, IFNULL(v_datos, JSON_OBJECT()) AS datos;

END$$
DELIMITER ;

DELIMITER $$
DROP PROCEDURE IF EXISTS sp_rechazar_publicacion$$
CREATE PROCEDURE sp_rechazar_publicacion(
	IN p_publicacion_id INT
)
BEGIN
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'Operación no completada.';
    DECLARE v_error_info TEXT;
    DECLARE v_filas_afectadas INT DEFAULT 0;

	-- Generico
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT FALSE AS exito, CONCAT('Error en la base de datos: ', v_error_info) as mensaje, p_publicacion_id as id;
    END;

    START TRANSACTION;
		UPDATE publicacion SET estado = 'Rechazado' WHERE publicacion_id = p_publicacion_id;
		SET v_filas_afectadas = ROW_COUNT();

		IF v_filas_afectadas = 0 THEN 
			SET v_exito = TRUE;
			SET v_mensaje = 'No se detectaron cambios en los datos.';
		ELSE
			SET v_exito = TRUE;
			SET v_mensaje = 'Publicacion actualizado con éxito.';
		END IF;
		
	COMMIT;
	
	SELECT v_exito as exito, v_mensaje as mensaje;
    
    
END$$
DELIMITER ;

describe publicacion;

DELIMITER $$
DROP PROCEDURE IF EXISTS sp_aprobar_publicacion$$
CREATE PROCEDURE sp_aprobar_publicacion(
	IN p_publicacion_id INT
)
BEGIN
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'Operación no completada.';
    DECLARE v_error_info TEXT;
    DECLARE v_filas_afectadas INT DEFAULT 0;

	-- Generico
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT FALSE AS exito, CONCAT('Error en la base de datos: ', v_error_info) as mensaje, p_publicacion_id as id;
    END;

    START TRANSACTION;
		UPDATE publicacion SET estado = 'Aprobado' WHERE publicacion_id = p_publicacion_id;
		SET v_filas_afectadas = ROW_COUNT();

		IF v_filas_afectadas = 0 THEN 
			SET v_exito = TRUE;
			SET v_mensaje = 'No se detectaron cambios en los datos.';
		ELSE
			SET v_exito = TRUE;
			SET v_mensaje = 'Publicacion actualizada con éxito.';
		END IF;
		
	COMMIT;
	
	SELECT v_exito as exito, v_mensaje as mensaje;
    
END$$
DELIMITER ;

DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_publicaciones$$
CREATE PROCEDURE sp_obtener_publicaciones(
	IN p_vista ENUM(
        'pendientes', 
        'aprobadas_por_mundial', 	
        'aprobadas_por_usuario', 
        'rechazadas_por_usuario',
        'pendientes_por_usuario',
        'todos',
        'id',
        'id-simple'
    ),
    IN p_mundial_id INT,
    IN p_publicacion_id INT,
    IN p_usuario_id INT,
    IN p_ordenar_por ENUM('cronologia', 'likes', 'vistas', 'comentarios'),
    IN p_categorias_json JSON,
	IN p_usuario_id_like INT,
    IN p_limit INT,
    IN p_offset INT
)
BEGIN
	DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "No se encontraron publicaciones.";
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;
	DECLARE v_total_registros INT DEFAULT 0;

    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT FALSE AS exito, CONCAT('Error SQL: ', v_error_info) as mensaje, NULL AS datos;
    END;
    
    IF p_vista = 'aprobadas_por_mundial'THEN
		SELECT COUNT(*)
		INTO v_total_registros
		FROM v_publicaciones_aprobadas AS v
		WHERE v.mundial_id = p_mundial_id
		AND (
			p_categorias_json IS NULL
			OR
			EXISTS (
				SELECT 1 FROM JSON_TABLE(
					p_categorias_json,
					'$[*]' COLUMNS (categoria_filtro VARCHAR(100) PATH '$')
				) AS filtro
				WHERE FIND_IN_SET(
					filtro.categoria_filtro,
					REPLACE(v.categorias COLLATE utf8mb4_unicode_ci, ' | ', ',')
				) > 0
			)
		);
	END IF;
    
    IF p_vista = 'pendientes'THEN
		SELECT cantidad
		INTO v_total_registros
		FROM v_publicaciones_pendientes_count;
	END IF;
    
    CASE p_vista
		WHEN 'aprobadas_por_mundial' THEN
			SELECT JSON_OBJECTAGG(idx, jsonObject)
            INTO v_datos
            FROM(
				SELECT
    				ROW_NUMBER() OVER (
    					ORDER BY
    						CASE WHEN p_ordenar_por = 'likes' THEN v.total_likes END DESC,
    						CASE WHEN p_ordenar_por = 'comentarios' THEN v.total_comentarios END DESC,
    						CASE WHEN p_ordenar_por = 'cronologia' THEN v.fecha_aprobacion END DESC,
    						CASE WHEN p_ordenar_por = 'vistas' THEN v.vistas END DESC
    				) - 1 AS idx, 
              
                    JSON_OBJECT(
						'publicacion_id', v.publicacion_id,
						'usuario_id', v.usuario_id,
						'titulo', v.titulo,
						'usuario_avatar', v.usuario_avatar,
						'usuario_nombre', v.usuario_nombre,
						'total_comentarios', v.total_comentarios,
						'total_likes', v.total_likes,
						'vistas', v.vistas,
						'fecha_aprobacion', v.fecha_aprobacion,
						'multimedias', v.multimedias, 
                        'seleccion', v.seleccion_nombre,
						'categorias', JSON_EXTRACT(CONCAT('["', REPLACE(v.categorias, ' | ', '", "'), '"]'), '$'),
                        -- para mostrar el colorsito en el like si ya lo había likeado
						'usuario_dio_like', (
							-- si el usuario es 0 o si es nulo se le pone falso al valor de like, para los visitantes
							CASE WHEN p_usuario_id_like IS NULL OR p_usuario_id_like = 0 THEN 0
							ELSE
								-- si si tiene id, se busca
								(SELECT 
									COUNT(pr.publicacion_id) 
								FROM 
									publicacion_reaccion pr 
								WHERE 
									pr.publicacion_id = v.publicacion_id 
									AND pr.usuario_id = p_usuario_id_like 
								)
							END
						)
                    ) AS jsonObject
				FROM v_publicaciones_aprobadas AS v
				WHERE v.mundial_id = p_mundial_id 
				AND (
					p_categorias_json IS NULL
					OR
					EXISTS (
						SELECT 1 FROM JSON_TABLE(
							p_categorias_json,
							'$[*]' COLUMNS (categoria_filtro VARCHAR(100) PATH '$')
						) AS filtro
						WHERE FIND_IN_SET(
							filtro.categoria_filtro, 
							REPLACE(v.categorias COLLATE utf8mb4_unicode_ci, ' | ', ',')
						) > 0
					)
				)
                LIMIT p_limit OFFSET p_offset
            ) AS sub;
				
        WHEN 'pendientes' THEN
			SELECT JSON_OBJECTAGG(idx, jsonObject)
            INTO v_datos
            FROM(
				SELECT
    				ROW_NUMBER() OVER (
    					ORDER BY v.fecha_elaboracion ASC
    				) - 1 AS idx, 
                    JSON_OBJECT(
						'publicacion_id', v.publicacion_id,
						'titulo', v.titulo,
                        'descripcion', v.descripcion_completa,
						'anio', v.mundial_anio,
                        'mundial_titulo', v.mundial_titulo,
						'usuario_avatar', v.usuario_avatar,
						'usuario_nombre', v.usuario_nombre,
                        'seleccion', seleccion_nombre,
						'fecha_elaboracion', v.fecha_elaboracion,
						'multimedias', v.multimedias, 
						'categorias', JSON_EXTRACT(CONCAT('["', REPLACE(v.categorias, ' | ', '", "'), '"]'), '$')
                    ) AS jsonObject
				FROM v_publicaciones_pendientes AS v
                LIMIT p_limit OFFSET p_offset
            ) AS sub;
				
        WHEN 'id' THEN
			SELECT JSON_OBJECT(
				'publicacion_id', v.publicacion_id,
                'mundial_id', v.mundial_id,
                'usuario_id', v.usuario_id,
                'mundial_titulo', v.mundial_titulo,
				'titulo_corto', f_truncar_palabra(v.titulo, 10),
				'titulo', v.titulo,
				'descripcion', v.descripcion_completa,
				'usuario_avatar', v.usuario_avatar,
				'usuario_nombre', v.usuario_nombre,
				'total_comentarios', v.total_comentarios,
				'total_likes', v.total_likes,
				'vistas', v.vistas,
				'fecha_aprobacion', v.fecha_aprobacion,
				'multimedias', v.multimedias, 
                'seleccion', v.seleccion_nombre,
                'seleccion_id', v.seleccion_id,
				'categorias', JSON_EXTRACT(CONCAT('["', REPLACE(v.categorias, ' | ', '", "'), '"]'), '$'),
                -- para mostrar el colorsito en el like si ya lo había likeado
				'usuario_dio_like', (
					-- si el usuario es 0 o si es nulo se le pone falso al valor de like, para los visitantes
					CASE WHEN p_usuario_id_like IS NULL OR p_usuario_id_like = 0 THEN 0
					ELSE
						-- si si tiene id, se busca
						(SELECT 
							COUNT(pr.publicacion_id) 
						FROM 
							publicacion_reaccion pr 
						WHERE 
							pr.publicacion_id = v.publicacion_id 
							AND pr.usuario_id = p_usuario_id_like 
						)
					END
				)
			)
			INTO v_datos
			FROM v_publicaciones_id AS v
			WHERE v.publicacion_id = p_publicacion_id
			LIMIT 1;
		
        WHEN 'id-simple' THEN
			SELECT JSON_OBJECT(
				'publicacion_id', v.publicacion_id,
                'usuario_id', v.usuario_id,
                'usuario_avatar', v.usuario_avatar
			)
			INTO v_datos
			FROM v_publicaciones_id AS v
			WHERE v.publicacion_id = p_publicacion_id
			LIMIT 1;
			
        WHEN 'aprobadas_por_usuario' THEN
			SELECT JSON_OBJECTAGG(idx, jsonObject)
            INTO v_datos
            FROM(
				SELECT
    				ROW_NUMBER() OVER (
    					ORDER BY v.fecha_aprobacion DESC
    				) - 1 AS idx, 
                    JSON_OBJECT(
						'publicacion_id', v.publicacion_id,
						'usuario_id', v.usuario_id,
						'titulo', v.titulo,
						'mundial_titulo', v.mundial_titulo,
						'seleccion_nombre', v.seleccion_nombre,
                        'descripcion', v.descripcion_completa,
						'total_comentarios', v.total_comentarios,
						'total_likes', v.total_likes,
						'vistas', v.vistas,
						'fecha_aprobacion', v.fecha_aprobacion,
						'multimedias', v.multimedias, 
						'categorias', JSON_EXTRACT(CONCAT('["', REPLACE(v.categorias, ' | ', '", "'), '"]'), '$')
                    ) AS jsonObject
				FROM v_publicaciones_aprobadas AS v
				WHERE v.usuario_id = p_usuario_id
				AND (
					p_categorias_json IS NULL
					OR
					EXISTS (
						SELECT 1 FROM JSON_TABLE(
							p_categorias_json,
							'$[*]' COLUMNS (categoria_filtro VARCHAR(100) PATH '$')
						) AS filtro
						WHERE FIND_IN_SET(
							filtro.categoria_filtro, 
							REPLACE(v.categorias COLLATE utf8mb4_unicode_ci, ' | ', ',')
						) > 0
					)
				)
            ) AS sub;
            
        WHEN 'rechazadas_por_usuario' THEN
			SELECT JSON_OBJECTAGG(idx, jsonObject)
            INTO v_datos
            FROM(
				SELECT
    				ROW_NUMBER() OVER (
    					ORDER BY v.fecha_elaboracion DESC
    				) - 1 AS idx, 
                    JSON_OBJECT(
						'publicacion_id', v.publicacion_id,
						'usuario_id', v.usuario_id,
						'titulo', v.titulo,
						'mundial_titulo', v.mundial_titulo,
						'seleccion_nombre', v.seleccion_nombre,
                        'descripcion', v.descripcion_completa,
                        'fecha_elaboracion', v.fecha_elaboracion,
						'multimedias', v.multimedias, 
						'categorias', JSON_EXTRACT(CONCAT('["', REPLACE(v.categorias, ' | ', '", "'), '"]'), '$')
                    ) AS jsonObject
				FROM v_publicaciones_rechazadas AS v
				WHERE v.usuario_id = p_usuario_id
				AND (
					p_categorias_json IS NULL
					OR
					EXISTS (
						SELECT 1 FROM JSON_TABLE(
							p_categorias_json,
							'$[*]' COLUMNS (categoria_filtro VARCHAR(100) PATH '$')
						) AS filtro
						WHERE FIND_IN_SET(
							filtro.categoria_filtro, 
							REPLACE(v.categorias COLLATE utf8mb4_unicode_ci, ' | ', ',')
						) > 0
					)
				)
            ) AS sub;
            
			 WHEN 'pendientes_por_usuario' THEN
			SELECT JSON_OBJECTAGG(idx, jsonObject)
            INTO v_datos
            FROM(
				SELECT
    				ROW_NUMBER() OVER (
    					ORDER BY v.fecha_elaboracion DESC
    				) - 1 AS idx, 
                    JSON_OBJECT(
						'publicacion_id', v.publicacion_id,
						'usuario_id', v.usuario_id,
						'titulo', v.titulo,
						'mundial_titulo', v.mundial_titulo,
						'seleccion_nombre', v.seleccion_nombre,
                        'descripcion', v.descripcion_completa,
                        'fecha_elaboracion', v.fecha_elaboracion,
						'multimedias', v.multimedias, 
						'categorias', JSON_EXTRACT(CONCAT('["', REPLACE(v.categorias, ' | ', '", "'), '"]'), '$')
                    ) AS jsonObject
				FROM v_publicaciones_pendientes AS v
				WHERE v.usuario_id = p_usuario_id
				AND (
					p_categorias_json IS NULL
					OR
					EXISTS (
						SELECT 1 FROM JSON_TABLE(
							p_categorias_json,
							'$[*]' COLUMNS (categoria_filtro VARCHAR(100) PATH '$')
						) AS filtro
						WHERE FIND_IN_SET(
							filtro.categoria_filtro, 
							REPLACE(v.categorias COLLATE utf8mb4_unicode_ci, ' | ', ',')
						) > 0
					)
				)
            ) AS sub;
            

	END CASE;
    
    IF p_vista = 'pendientes' OR p_vista = 'aprobadas_por_mundial' THEN		
		SELECT
        TRUE AS exito,
		JSON_OBJECT(
			'publicaciones', v_datos, -- Los 6 (o p_limit) elementos
			'total', v_total_registros         -- El conteo total para calcular páginas
		) AS datos;
    ELSE
		SELECT
        TRUE AS exito,
        IF(v_datos IS NOT NULL AND JSON_LENGTH(v_datos) > 0,
           'Publicaciones obtenidas con éxito.',
           'No se encontraron publicaciones.'
        ) AS mensaje,
        IFNULL(v_datos, JSON_OBJECT()) AS datos;
    END IF;
    
           
END$$
DELIMITER ;

DELIMITER $$
DROP PROCEDURE IF EXISTS sp_buscar_publicaciones_general$$
CREATE PROCEDURE sp_buscar_publicaciones_general(
    IN p_texto_busqueda VARCHAR(255),
    IN p_categoria VARCHAR(100),
    IN p_anio_mundial YEAR,
    IN p_pais_sede VARCHAR(100),
    IN p_buscar_usuario BOOLEAN,
    IN p_ordenar_por ENUM('cronologia','likes','vistas','comentarios'),
    IN p_usuario_id_like INT,
    IN p_limit INT,
    IN p_offset INT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'No se encontraron publicaciones.';
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;

    -- Flags para activar filtros
    DECLARE v_usar_text BOOLEAN DEFAULT FALSE;
    DECLARE v_usar_categoria BOOLEAN DEFAULT FALSE;
    DECLARE v_usar_anio BOOLEAN DEFAULT FALSE;
    DECLARE v_usar_pais BOOLEAN DEFAULT FALSE;
    
    DECLARE v_total_registros INT DEFAULT 0;

    -- Orden por defecto cronologia si p_ordenar_por es NULL o no es valido
    DECLARE v_order_by VARCHAR(20) DEFAULT 'cronologia';

    -- Handler para errores SQL
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT FALSE AS exito, CONCAT('Error SQL: ', v_error_info) AS mensaje, NULL AS datos;
    END;

    -- Normalizar parametros y activar banderas
    SET v_usar_text = (p_texto_busqueda IS NOT NULL AND TRIM(p_texto_busqueda) <> '');
    SET v_usar_categoria = (p_categoria IS NOT NULL AND TRIM(p_categoria) <> '' AND p_categoria <> 'Todos');
    SET v_usar_anio = (p_anio_mundial IS NOT NULL AND p_anio_mundial <> 0);
    SET v_usar_pais = (p_pais_sede IS NOT NULL AND TRIM(p_pais_sede) <> '' AND p_pais_sede <> 'Todos');

    IF p_ordenar_por IS NOT NULL THEN
        SET v_order_by = p_ordenar_por;
    ELSE
        SET v_order_by = 'cronologia';
    END IF;
    
	SELECT COUNT(*)
INTO v_total_registros
FROM v_publicaciones_aprobadas AS v
WHERE
    -- 1. Texto / Usuario
    ( NOT v_usar_text
      OR
      (
        p_buscar_usuario = TRUE
        AND v.usuario_nombre LIKE CONCAT('%', p_texto_busqueda, '%')
      )
      OR
      (
        p_buscar_usuario = FALSE
        AND (
            v.titulo LIKE CONCAT('%', p_texto_busqueda, '%')
            OR v.descripcion_corta LIKE CONCAT('%', p_texto_busqueda, '%')
        )
      )
    )

    AND
    -- 2. Categoría
    ( NOT v_usar_categoria
      OR FIND_IN_SET(p_categoria, REPLACE(v.categorias COLLATE utf8mb4_unicode_ci, ' | ', ',')) > 0
    )

    AND
    -- 3. Año del Mundial
    ( NOT v_usar_anio
      OR v.mundial_anio = p_anio_mundial
    )

    AND
    -- 4. Sede/País
    ( NOT v_usar_pais
      OR EXISTS (
          SELECT 1
          FROM MUNDIAL_estadio AS me
          JOIN v_estadios_info_completa AS vei
            ON me.estadio_id = vei.estadio_id
          WHERE me.mundial_id = v.mundial_id
            AND vei.pais_nombre = p_pais_sede
      )
    );

    -- Consulta principal
    SELECT JSON_OBJECTAGG(idx, jsonObject)
    INTO v_datos
    FROM (
        SELECT
            ROW_NUMBER() OVER (
                ORDER BY
                    CASE WHEN v_order_by = 'likes' THEN v.total_likes END DESC,
                    CASE WHEN v_order_by = 'comentarios' THEN v.total_comentarios END DESC,
                    CASE WHEN v_order_by = 'vistas' THEN v.vistas END DESC,
                    CASE WHEN v_order_by = 'cronologia' THEN v.fecha_aprobacion END DESC
            ) - 1 AS idx,

            JSON_OBJECT(
                'publicacion_id', v.publicacion_id,
                'titulo', v.titulo,
                'usuario_avatar', v.usuario_avatar,
                'usuario_id', v.usuario_id,
                'usuario_nombre', v.usuario_nombre,
                'total_comentarios', v.total_comentarios,
                'total_likes', v.total_likes,
                'vistas', v.vistas,
                'fecha_aprobacion', v.fecha_aprobacion,
                'mundial_anio', v.mundial_anio,
                'mundial_titulo', v.mundial_titulo,
                'multimedias', v.multimedias,
                'seleccion', v.seleccion_nombre,
                'descripcion_corta', v.descripcion_corta,
                'categorias', JSON_EXTRACT(CONCAT('["', REPLACE(v.categorias, ' | ', '", "'), '"]'), '$'),
				-- para mostrar el colorsito en el like si ya lo había likeado
				'usuario_dio_like', (
					-- si el usuario es 0 o si es nulo se le pone falso al valor de like, para los visitantes
					CASE WHEN p_usuario_id_like IS NULL OR p_usuario_id_like = 0 THEN 0
					ELSE
						-- si si tiene id, se busca
						(SELECT 
							COUNT(pr.publicacion_id) 
						FROM 
							publicacion_reaccion pr 
						WHERE 
							pr.publicacion_id = v.publicacion_id 
							AND pr.usuario_id = p_usuario_id_like 
						)
					END
				)
            ) AS jsonObject

        FROM v_publicaciones_aprobadas AS v

        WHERE
            -- texto / usuario - solo aplica si v_usar_text = TRUE
            ( NOT v_usar_text
              OR
              (
                p_buscar_usuario = TRUE
                AND v.usuario_nombre LIKE CONCAT('%', p_texto_busqueda, '%')
              )
              OR
              (
                p_buscar_usuario = FALSE
                AND (
                    v.titulo LIKE CONCAT('%', p_texto_busqueda, '%')
                    OR v.descripcion_corta LIKE CONCAT('%', p_texto_busqueda, '%')
                )
              )
            )

        AND
            -- categoria - solo aplica si v_usar_categoria = TRUE
            ( NOT v_usar_categoria
              OR FIND_IN_SET(p_categoria, REPLACE(v.categorias COLLATE utf8mb4_unicode_ci, ' | ', ',')) > 0
            )

        AND
            -- anio del mundial - solo aplica si v_usar_anio = TRUE
            ( NOT v_usar_anio
              OR v.mundial_anio = p_anio_mundial
            )

        AND
            -- sede - solo aplica si v_usar_pais = TRUE
            ( NOT v_usar_pais
              OR EXISTS (
                  SELECT 1
                  FROM MUNDIAL_estadio AS me
                  JOIN v_estadios_info_completa AS vei
                    ON me.estadio_id = vei.estadio_id
                  WHERE me.mundial_id = v.mundial_id
                    AND vei.pais_nombre = p_pais_sede
              )
            )
			LIMIT p_limit OFFSET p_offset
    ) AS sub;

   SELECT
        TRUE AS exito,
		JSON_OBJECT(
			'publicaciones', v_datos,
			'total', v_total_registros
		) AS datos;

END$$
DELIMITER ;

-- EDITAR
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_actualizar_publicacion$$
CREATE PROCEDURE sp_actualizar_publicacion(
    IN p_publicacion_id INT,
    IN p_usuario_id INT,
    IN p_mundial_id INT,
    IN p_seleccion_id INT,
    IN p_titulo VARCHAR(150),
    IN p_descripcion TEXT,
    IN p_multimedias_json JSON,
    IN p_categorias_json JSON
)
BEGIN
	DECLARE v_mensaje VARCHAR(255) DEFAULT 'Publicacion no encontrada';
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_error_info TEXT;
    
    DECLARE v_tipo VARCHAR(10);
    DECLARE v_mime VARCHAR(50);
    DECLARE v_blob LONGBLOB;
    DECLARE v_multimedia_id_nuevo INT;
    
    DECLARE v_inx_multimedia INT DEFAULT 0;
    DECLARE v_inx_categoria INT DEFAULT 0;
    DECLARE v_categoria_id INT;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
		ROLLBACK;
		GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
		SELECT FALSE AS exito, v_error_info AS mensaje;
    END;
    
	START TRANSACTION;

	-- ACTUALIZAR
    UPDATE publicacion
	SET
		mundial_id = p_mundial_id,
		seleccion_id = p_seleccion_id,
		titulo = p_titulo,
		descripcion = p_descripcion
	WHERE publicacion_id = p_publicacion_id;
    
    -- ELIMINAR MULTIMEDIA	
	DELETE m, pm 
    FROM multimedia AS m
    JOIN publicacion_multimedia AS pm
    ON pm.multimedia_id = m.multimedia_id
    WHERE pm.publicacion_id = p_publicacion_id;

	-- INSERTAR EN LA MULTIMEDIA
    WHILE v_inx_multimedia < JSON_LENGTH(p_multimedias_json) DO
		SET v_tipo = JSON_UNQUOTE(JSON_EXTRACT(p_multimedias_json, CONCAT('$[', v_inx_multimedia, '].tipo_contenido')));
		SET v_mime = JSON_UNQUOTE(JSON_EXTRACT(p_multimedias_json, CONCAT('$[', v_inx_multimedia, '].mime')));
		SET v_blob = FROM_BASE64(JSON_UNQUOTE(JSON_EXTRACT(p_multimedias_json, CONCAT('$[', v_inx_multimedia, '].blob'))));
        
		INSERT INTO multimedia(tipo_contenido, imagen, video, mime_type)
		VALUES (
            v_tipo,
			CASE WHEN v_tipo = 'Imagen' THEN v_blob ELSE NULL END,
			CASE WHEN v_tipo = 'Video' THEN v_blob ELSE NULL END,
			v_mime
		);
        
        -- tabla de relacion
        SET v_multimedia_id_nuevo = LAST_INSERT_ID();
		INSERT INTO publicacion_multimedia (publicacion_id, multimedia_id)
		VALUES (p_publicacion_id, v_multimedia_id_nuevo);
        
        SET v_inx_multimedia = v_inx_multimedia + 1;
    END WHILE;
    
	-- ELIMINAR COMENTARIOS
	DELETE FROM publicacion_categoria
    WHERE publicacion_id = p_publicacion_id;
    
    -- INSERTAR EN CATEGORIAS
    WHILE v_inx_categoria < JSON_LENGTH(p_categorias_json) DO
		SET v_categoria_id = JSON_UNQUOTE(JSON_EXTRACT(p_categorias_json, CONCAT('$[', v_inx_categoria, ']')));
        
		INSERT INTO publicacion_categoria(publicacion_id, categoria_id)
		VALUES (p_publicacion_id, v_categoria_id);
        SET v_inx_categoria = v_inx_categoria + 1;
    END WHILE;
    
	SELECT TRUE AS exito, 'Datos modificados con exito' AS mensaje;
    
    COMMIT;
END$$
