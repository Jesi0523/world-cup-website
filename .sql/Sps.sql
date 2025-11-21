USE db_world_cup;
-- SP PARA USUARIOS 
-- SP PARA REGISTRAR USUARIO
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_registrar_usuario$$
CREATE PROCEDURE sp_registrar_usuario(
    IN p_pais_nacimiento_id INT,
    IN p_nacionalidad_id INT,
    IN p_avatar MEDIUMBLOB,
    IN p_nombre VARCHAR(50),
    IN p_apellido_paterno VARCHAR(50),
    IN p_apellido_materno VARCHAR(50),
    IN p_email VARCHAR(100),
    IN p_contrasena VARCHAR(255),
    IN p_genero ENUM('Masculino', 'Femenino', 'Prefiero no decirlo'),
    IN p_fecha_nacimiento DATE
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'Operación no completada.';
    DECLARE v_usuario_id INT DEFAULT NULL;
    DECLARE v_error_info TEXT;
    
    -- handler llave duplicada
    DECLARE EXIT HANDLER FOR 1062
    BEGIN
        ROLLBACK;
        SET v_exito = FALSE;
        SET v_mensaje = 'El correo electronico ya esta registrado';
        SELECT v_exito as exito, v_mensaje as mensaje, NULL as id;
    END;

    -- handler excepcion SQL
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SET v_exito = FALSE;
        SET v_mensaje = CONCAT('Error en la base de datos: ', v_error_info);
        SELECT v_exito as exito, v_mensaje as mensaje, NULL as id;
    END;

    START TRANSACTION;
    
    INSERT INTO usuario (
        pais_nacimiento_id, nacionalidad_id, avatar, nombre, 
        apellido_paterno, apellido_materno, email, contrasena, 
        genero, fecha_nacimiento
    ) VALUES (
        p_pais_nacimiento_id, p_nacionalidad_id, p_avatar, p_nombre, 
        p_apellido_paterno, p_apellido_materno, p_email, p_contrasena, 
        p_genero, p_fecha_nacimiento
    );
    
    -- ID del ultimo insertado
    SET v_usuario_id = LAST_INSERT_ID();

    SET v_exito = TRUE;
    SET v_mensaje = 'Usuario registrado con exito.';
    
    -- se confirma la transaccion
    COMMIT;
    
    -- devolvemos el resultado
    SELECT v_exito as exito, v_mensaje as mensaje, v_usuario_id as id;

END$$
DELIMITER ;

-- OBTENER DATOS DEL USUARIO POR ID
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_usuario_por_id$$
CREATE PROCEDURE sp_obtener_usuario_por_id(
    IN p_usuario_id INT,
    IN p_tipo_vista ENUM('simple', 'completo', 'contrasena')
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'El usuario no fue encontrado.';
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;

    -- handler excepcion SQL
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT 
            FALSE as exito, 
            CONCAT('Ocurrió un error inesperado: ', v_error_info) as mensaje,
            NULL as datos;
    END;

    CASE p_tipo_vista
        WHEN 'simple' THEN
			SELECT JSON_OBJECT(
                'nombre_completo', CONCAT_WS(' ', u.nombre, u.apellido_paterno, u.apellido_materno),
                'pais_nacimiento', p.nombre
            )
            INTO v_datos
            FROM v_usuarios_activos u
            JOIN pais p ON u.pais_nacimiento_id = p.pais_id
            WHERE u.usuario_id = p_usuario_id;
        WHEN 'completo' THEN
			SELECT JSON_OBJECT(
					'usuario_id', u.usuario_id,
					'nombre', u.nombre,
					'apellido_paterno', u.apellido_paterno,
					'apellido_materno', u.apellido_materno,
					'email', u.email,
					'fecha_nacimiento', u.fecha_nacimiento,
					'genero', u.genero,
					'pais_nacimiento_id', u.pais_nacimiento_id,
					'nombre_pais_nacimiento', p_nacimiento.nombre,
					'nacionalidad_id', u.nacionalidad_id,
					'nombre_nacionalidad', p_nacionalidad.nombre
			)
			INTO v_datos -- se guarda en esta variable
			FROM 
				v_usuarios_activos u
			JOIN 
				pais p_nacimiento ON u.pais_nacimiento_id = p_nacimiento.pais_id
			JOIN 
				pais p_nacionalidad ON u.nacionalidad_id = p_nacionalidad.pais_id
			WHERE 
				u.usuario_id = p_usuario_id;
		WHEN 'contrasena' THEN
			SELECT JSON_OBJECT(
                'contrasena', contrasena
            )
            INTO v_datos
            FROM v_usuarios_activos
            WHERE usuario_id = p_usuario_id;
		END CASE;

    IF v_datos IS NOT NULL THEN -- si no es nullo, se encontro usuario
        SET v_exito = TRUE;
        SET v_mensaje = 'Usuario obtenido con exito';
    END IF;

    SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;

END$$
DELIMITER ;

-- VERIFICAR EL LOGIN 
DELIMITER $$

DROP PROCEDURE IF EXISTS sp_auth_login$$
CREATE PROCEDURE sp_auth_login(
    IN p_email VARCHAR(100)
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'El correo electrónico no se encuentra registrado.';
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;

    -- handler excepcion SQL
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT 
            FALSE as exito, 
            CONCAT('Ocurrió un error inesperado: ', v_error_info) as mensaje,
            NULL as datos;
    END;

    -- se busca al usuario y se empaquetan sus datos para el login en un JSON
    SELECT
        JSON_OBJECT(
            'usuario_id', usuario_id,
            'rol', rol,
            'nombre', nombre,
            'contrasena', contrasena -- devuelve el HASH de la contraseña
        )
    INTO v_datos
    FROM 
        v_usuarios_activos
    WHERE 
        email = p_email;

    IF v_datos IS NOT NULL THEN -- si no es nullo, se encontro usuario
        SET v_exito = TRUE;
        SET v_mensaje = 'Usuario encontrado.';
    END IF;

    SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;

END$$

DELIMITER ;

-- MODIFICAR EL USUARIO
DELIMITER $$

DROP PROCEDURE IF EXISTS sp_actualizar_usuario$$
CREATE PROCEDURE sp_actualizar_usuario(
    IN p_usuario_id INT,
    IN p_pais_nacimiento_id INT,
    IN p_nacionalidad_id INT,
    IN p_avatar MEDIUMBLOB,
    IN p_nombre VARCHAR(50),
    IN p_apellido_paterno VARCHAR(50),
    IN p_apellido_materno VARCHAR(50),
    IN p_email VARCHAR(100),
    IN p_genero ENUM('Masculino', 'Femenino', 'Prefiero no decirlo'),
    IN p_fecha_nacimiento DATE,
    IN p_nueva_contrasena_hash VARCHAR(255) 
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'Operación no completada.';
    DECLARE v_error_info TEXT;
    DECLARE v_filas_afectadas INT DEFAULT 0;

	-- email duplicado handler
    DECLARE EXIT HANDLER FOR 1062
    BEGIN
        ROLLBACK;
        SELECT FALSE as exito, 'El correo electrónico ya está en uso por otro usuario.' as mensaje, p_usuario_id as id;
    END;

    -- handler excepcion SQL
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT 
            FALSE as exito, 
            CONCAT('Ocurrió un error en la base de datos: ', v_error_info) as mensaje,
            p_usuario_id as id;
    END;

    START TRANSACTION;

    -- validar ID
    IF p_usuario_id IS NULL OR p_usuario_id <= 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'El ID de usuario proporcionado no es válido.';
    END IF;

    -- hacemos el update
    UPDATE usuario
    SET
		pais_nacimiento_id = IFNULL(p_pais_nacimiento_id, pais_nacimiento_id),
        nacionalidad_id    = IFNULL(p_nacionalidad_id, nacionalidad_id),
        avatar             = IFNULL(p_avatar, avatar),
        nombre             = IFNULL(p_nombre, nombre),
        apellido_paterno   = IFNULL(p_apellido_paterno, apellido_paterno),
        apellido_materno   = IFNULL(p_apellido_materno, apellido_materno),
        email              = IFNULL(p_email, email),
        genero             = IFNULL(p_genero, genero),
        fecha_nacimiento   = IFNULL(p_fecha_nacimiento, fecha_nacimiento),
        contrasena         = IFNULL(p_nueva_contrasena_hash, contrasena)
    WHERE 
        usuario_id = p_usuario_id;
        
	SET v_filas_afectadas = ROW_COUNT();
        
    -- si hubo un efecto
    IF v_filas_afectadas = 0 THEN
        SIGNAL SQLSTATE '45000' 
        SET MESSAGE_TEXT = 'No se encontró el usuario o no se realizaron cambios.';
    ELSE
        SET v_exito = TRUE;
        SET v_mensaje = 'Usuario actualizado con éxito.';
    END IF;
    
    COMMIT;
    
    SELECT v_exito as exito, v_mensaje as mensaje, p_usuario_id as id;

END$$

DELIMITER ;

-- OBTENER LA FOTO POR USUARIO
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_avatar_usuario$$
CREATE PROCEDURE sp_obtener_avatar_usuario(
    IN p_usuario_id INT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'El usuario no fue encontrado.';
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;

    -- handler excepcion SQL
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT 
            FALSE as exito, 
            CONCAT('Ocurrió un error inesperado: ', v_error_info) as mensaje,
            NULL as datos;
    END;

    SELECT
        JSON_OBJECT(
            'avatar', avatar
        )
    INTO v_datos
    FROM 
        v_usuarios_activos
    WHERE 
        usuario_id = p_usuario_id;

    IF v_datos IS NOT NULL THEN -- si no es nulo, se encontro usuario
        SET v_exito = TRUE;
        SET v_mensaje = 'Avatar obtenido con éxito.';
    END IF;

    SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;

END$$
DELIMITER ;

DELIMITER $$

DROP PROCEDURE IF EXISTS sp_desactivar_usuario$$
CREATE PROCEDURE sp_desactivar_usuario(
    IN p_usuario_id INT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'No se pudo desactivar el usuario.';
    DECLARE v_error_info TEXT;

    -- cualquier excepcion SQL
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        ROLLBACK;
        SELECT 
            FALSE as exito, 
            CONCAT('Ocurrió un error inesperado: ', v_error_info) as mensaje,
            p_usuario_id as id; 
    END;

    START TRANSACTION;

    -- ID del usuario sea valido
    IF p_usuario_id IS NULL OR p_usuario_id <= 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'El ID de usuario proporcionado no es válido.';
    END IF;

    -- actualizar  a 0
    UPDATE usuario
    SET 
        estado = 0 
    WHERE 
        usuario_id = p_usuario_id;

    -- verificar
    IF ROW_COUNT() = 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'No se encontró el usuario especificado.';
    ELSE
        SET v_exito = TRUE;
        SET v_mensaje = 'Usuario desactivado con éxito.';
    END IF;
    
    COMMIT;
    
	SELECT v_exito AS exito, v_mensaje AS mensaje, p_usuario_id AS id;    
END$$
DELIMITER ;


-- PAISES
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_paises$$
CREATE PROCEDURE sp_obtener_paises()
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'Error trayendo paises';
    DECLARE v_datos JSON DEFAULT NULL;
    DECLARE v_error_info TEXT;

    -- cualquier excepcion SQL
    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        GET DIAGNOSTICS CONDITION 1 v_error_info = MESSAGE_TEXT;
        SELECT 
            FALSE as exito, 
            CONCAT('Ocurrió un error inesperado: ', v_error_info) as mensaje,
            NULL as datos;
    END;

    SELECT
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'pais_id', pais_id,
                'nombre', nombre
            )
        ) INTO v_datos
    FROM
        pais;
        
	SET v_exito = TRUE;

    IF v_datos IS NULL THEN
    	SET v_exito = FALSE;
        SET v_mensaje = 'No se encontraron países registrados.';
        SET v_datos = JSON_ARRAY();
    ELSE
        -- Si v_datos NO es NULL, encontramos países.
        SET v_mensaje = 'Paises obtenidos con exito.';
    END IF;

    SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;
END$$
DELIMITER ;

DELIMITER $$
