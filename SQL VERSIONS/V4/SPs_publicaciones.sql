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
	-- se agarra el objeto actual: {"tipo_contenido", "imagen", "video", "mime"}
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


-- OBTENER PUBLICACIONES
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_publicaciones$$
CREATE PROCEDURE sp_obtener_publicaciones(
    IN p_vista ENUM(
        'pendientes', 
        'aprobadas_por_mundial', 
        'aprobadas_por_usuario', 
        'rechazadas_por_usuario',
        'pendientes_por_usuario'
    ),
    IN p_mundial_id INT, -- Opcional
    IN p_usuario_id INT, -- Opcional
    IN p_ordenar_por ENUM('fecha_reciente', 'likes', 'vistas')
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "No se encontraron publicaciones.";
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;
    
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT FALSE AS exito, CONCAT('Error SQL: ', v_error_info) as mensaje, NULL AS datos;
    END;

    -- tabla temporal para construir la consulta pq es más limpio que un if gigante
    DROP TEMPORARY TABLE IF EXISTS tmp_resultados;
    CREATE TEMPORARY TABLE tmp_resultados (
        idx INT,
        json_data JSON
    );

    -- Lógica de ordenamiento
    SET @v_order_by = 'ORDER BY v.fecha_aprobacion DESC'; -- Default
    IF p_ordenar_por = 'likes' THEN
        SET @v_order_by = 'ORDER BY v.total_likes DESC';
    ELSEIF p_ordenar_por = 'vistas' THEN
        SET @v_order_by = 'ORDER BY v.vistas DESC';
    END IF;


    CASE p_vista
    
        WHEN 'pendientes' THEN
            INSERT INTO tmp_resultados
            SELECT 
                ROW_NUMBER() OVER (ORDER BY v.fecha_elaboracion ASC) - 1 AS idx,
                JSON_OBJECT(
                    'publicacion_id', v.publicacion_id,
                    'titulo', v.titulo,
                    'mundial_titulo', v.mundial_titulo,
                    'categorias', v.categorias,
                    'seleccion_nombre', v.seleccion_nombre,
                    'fecha_elaboracion', v.fecha_elaboracion,
                    'usuario_avatar', v.usuario_avatar,
                    'usuario_nombre', v.usuario_nombre,
                    'descripcion_corta', v.descripcion_corta,
                    'thumbnail_base64', v.thumbnail_base64,
                    'thumbnail_mime', v.thumbnail_mime
                ) AS json_data
            FROM v_publicaciones_pendientes AS v;

       WHEN 'aprobadas_por_mundial' THEN
            INSERT INTO tmp_resultados
            SELECT 
                ROW_NUMBER() OVER (
                    ORDER BY
                        CASE WHEN p_ordenar_por = 'likes' THEN v.total_likes END DESC,
                        CASE WHEN p_ordenar_por = 'vistas' THEN v.vistas END DESC,
                        v.fecha_aprobacion DESC
                ) - 1 AS idx,
                
                JSON_OBJECT(
                    'publicacion_id', v.publicacion_id,
                    'titulo', v.titulo,
                    'usuario_avatar', v.usuario_avatar,
                    'usuario_nombre', v.usuario_nombre,
                    'total_comentarios', v.total_comentarios,
                    'total_likes', v.total_likes,
                    'vistas', v.vistas,
                    'fecha_aprobacion', v.fecha_aprobacion,
                    'thumbnail_base64', v.thumbnail_base64,
                    'thumbnail_mime', v.thumbnail_mime
                ) AS json_data
            FROM v_publicaciones_aprobadas AS v
            WHERE v.mundial_id = p_mundial_id;

        WHEN 'aprobadas_por_usuario' THEN
            INSERT INTO tmp_resultados
            SELECT 
                ROW_NUMBER() OVER (ORDER BY v.fecha_aprobacion DESC) - 1 AS idx,
                JSON_OBJECT(
                    'publicacion_id', v.publicacion_id,
                    'fecha_aprobacion', v.fecha_aprobacion,
                    'titulo', v.titulo,
                    'mundial_titulo', v.mundial_titulo,
                    'categorias', v.categorias,
                    'seleccion_nombre', v.seleccion_nombre,
                    'descripcion_corta', v.descripcion_corta,
                    'total_likes', v.total_likes,
                    'total_comentarios', v.total_comentarios,
                    'vistas', v.vistas
                ) AS json_data
            FROM v_publicaciones_aprobadas AS v
            WHERE v.usuario_id = p_usuario_id;
            
        WHEN 'rechazadas_por_usuario' THEN
            INSERT INTO tmp_resultados
            SELECT 
                ROW_NUMBER() OVER (ORDER BY v.fecha_elaboracion DESC) - 1 AS idx,
                JSON_OBJECT(
                    'publicacion_id', v.publicacion_id,
                    'fecha_elaboracion', v.fecha_elaboracion,
                    'titulo', v.titulo,
                    'mundial_titulo', v.mundial_titulo,
                    'categorias', v.categorias,
                    'seleccion_nombre', v.seleccion_nombre,
                    'descripcion_corta', v.descripcion_corta
                ) AS json_data
            FROM v_publicaciones_rechazadas AS v
            WHERE v.usuario_id = p_usuario_id;
            
        WHEN 'pendientes_por_usuario' THEN
            INSERT INTO tmp_resultados
            SELECT 
                ROW_NUMBER() OVER (ORDER BY v.fecha_elaboracion DESC) - 1 AS idx,
                JSON_OBJECT(
                    'publicacion_id', v.publicacion_id,
                    'fecha_elaboracion', v.fecha_elaboracion,
                    'titulo', v.titulo,
                    'mundial_titulo', v.mundial_titulo,
                    'categorias', v.categorias,
                    'seleccion_nombre', v.seleccion_nombre,
                    'descripcion_corta', v.descripcion_corta
                ) AS json_data
            FROM v_publicaciones_pendientes AS v
            WHERE v.usuario_id = p_usuario_id;

    END CASE;

    -- se mete el JSON final
    SELECT JSON_OBJECTAGG(idx, json_data)
    INTO v_datos
    FROM tmp_resultados;
    
    DROP TEMPORARY TABLE IF EXISTS tmp_resultados;
    
    IF v_datos IS NOT NULL AND JSON_LENGTH(v_datos) > 0 THEN
        SET v_exito = TRUE;
        SET v_mensaje = 'Publicaciones obtenidas con éxito.';
    ELSE
        SET v_exito = TRUE;
        SET v_datos = JSON_OBJECT();
        SET v_mensaje = 'No se encontraron publicaciones.';
    END IF;

    SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;
    
END$$
DELIMITER ;
