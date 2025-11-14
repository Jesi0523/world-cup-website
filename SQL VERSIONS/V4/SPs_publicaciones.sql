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


