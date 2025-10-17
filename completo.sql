CREATE DATABASE IF NOT EXISTS db_world_cup;
USE db_world_cup;

-- TABLAS

CREATE TABLE pais (
    pais_id       INT          NOT NULL AUTO_INCREMENT,
    nombre        VARCHAR(100) NOT NULL UNIQUE,
    codigo        VARCHAR(10)  NOT NULL,
    bandera_url   VARCHAR(255) NULL,
    
    CONSTRAINT pk_pais PRIMARY KEY (pais_id)
);

CREATE TABLE ciudad (
    ciudad_id     INT          NOT NULL AUTO_INCREMENT,
    pais_id       INT          NOT NULL,
    nombre        VARCHAR(150) NOT NULL,
    
    CONSTRAINT pk_ciudad PRIMARY KEY (ciudad_id),
    CONSTRAINT fk_ciudad_pais FOREIGN KEY (pais_id) REFERENCES pais(pais_id),
    CONSTRAINT uq_ciudad_en_pais UNIQUE (nombre, pais_id) 
);

CREATE TABLE estadio (
    estadio_id    INT          NOT NULL AUTO_INCREMENT,
    api_id        INT          NOT NULL UNIQUE,
	ciudad_id     INT          NOT NULL,
    nombre        VARCHAR(150) NOT NULL,
    capacidad     INT          NULL,
    imagen_url    VARCHAR(255) NULL,
    
    CONSTRAINT pk_estadio PRIMARY KEY (estadio_id),
    CONSTRAINT fk_estadio_ciudad FOREIGN KEY (ciudad_id) REFERENCES ciudad(ciudad_id)
);

CREATE TABLE IF NOT EXISTS categoria(
	categoria_id	INT			NOT NULL	AUTO_INCREMENT,
    nombre			VARCHAR(30) NOT NULL,
    estado       	TINYINT NOT NULL DEFAULT 1,
    
    CONSTRAINT pk_categoria PRIMARY KEY (categoria_id)
);

CREATE TABLE IF NOT EXISTS usuario (
	usuario_id			INT				NOT NULL	AUTO_INCREMENT,
    pais_nacimiento_id 	INT 			NOT NULL,
    nacionalidad_id 	INT				NOT NULL,
    avatar				MEDIUMBLOB		NOT NULL,
    nombre 				VARCHAR(50)		NOT NULL,
    apellido_paterno	VARCHAR(50)		NOT NULL,
	apellido_materno	VARCHAR(50)		NOT NULL,
    email 				VARCHAR(100)	NOT NULL,
    contrasena			VARCHAR(255) 	NOT NULL,
    genero				ENUM('Masculino', 'Femenino', 'Prefiero no decirlo')	NOT NULL,
    rol 				ENUM('Usuario', 'Admin')	NOT NULL DEFAULT 'Usuario',
    estado				TINYINT			NOT NULL DEFAULT 1,
    fecha_nacimiento 	DATE			NOT NULL,
    fecha_creacion 		TIMESTAMP		NOT NULL	DEFAULT CURRENT_TIMESTAMP, 	

    CONSTRAINT pk_usuario PRIMARY KEY (usuario_id),
    CONSTRAINT uq_usuario_email UNIQUE (email),
    CONSTRAINT fk_usuario_pais_nacimiento FOREIGN KEY (pais_nacimiento_id) REFERENCES pais(pais_id),
    CONSTRAINT fk_usuario_nacionalidad FOREIGN KEY (nacionalidad_id) REFERENCES pais(pais_id)
);


CREATE TABLE IF NOT EXISTS mundial(
	mundial_id		INT		NOT NULL	AUTO_INCREMENT,
   	campeon_id		INT		NOT NULL,
	subcampeon_id	INT		NOT NULL,
	tercer_lugar_id	INT		NOT NULL,
	cuarto_lugar_id	INT		NOT NULL,
	titulo			VARCHAR(150)	NOT NULL,
	descripcion 	TEXT			NOT NULL,
    anio			YEAR 			NOT NULL,
    logo			MEDIUMBLOB		NOT NULL,
    portada			MEDIUMBLOB		NOT NULL,
    
    -- Nuevos datos
	mascota			VARCHAR(50) 	NOT NULL, 	-- nombre
	marcador 		VARCHAR(10)		NOT NULL, 	-- 4 - 2
	cantante 		VARCHAR(100)	NULL,		-- nombre
   	tiempo_extra	text			NULL,		-- momentos mas importantes
    penalties		VARCHAR(10)		NULL,		-- 2 - 3
	lider_goleo		VARCHAR(100)	NOT NULL,	-- nombre

    CONSTRAINT pk_mundial PRIMARY KEY (mundial_id),
	CONSTRAINT fk_mundial_campeon FOREIGN KEY (campeon_id) REFERENCES pais(pais_id),
    CONSTRAINT fk_mundial_subcampeon FOREIGN KEY (subcampeon_id) REFERENCES pais(pais_id),
    CONSTRAINT fk_mundial_tercer_lugar FOREIGN KEY (tercer_lugar_id) REFERENCES pais(pais_id),
    CONSTRAINT fk_mundial_cuarto_lugar FOREIGN KEY (cuarto_lugar_id) REFERENCES pais(pais_id),
    CONSTRAINT uq_mundial_anio UNIQUE (anio)
);

CREATE TABLE IF NOT EXISTS publicacion (
	publicacion_id		INT 			NOT NULL 	AUTO_INCREMENT,
    usuario_id			INT 			NOT NULL,
    mundial_id			INT 			NOT NULL,
    seleccion_id		INT 			NULL,
    titulo				VARCHAR(150)	NOT NULL,
    descripcion			TEXT			NOT NULL,
    vistas				INT 			DEFAULT 0,
    estado				ENUM('Pendiente', 'Aprobado', 'Rechazado') NOT NULL DEFAULT 'Pendiente',
    fecha_elaboracion 	DATETIME		NOT NULL 	DEFAULT CURRENT_TIMESTAMP,
    fecha_aprobacion	DATETIME		NULL,
    
    CONSTRAINT pk_publicacion PRIMARY KEY (publicacion_id),
    CONSTRAINT fk_publicacion_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(usuario_id),
    CONSTRAINT fk_publicacion_mundial FOREIGN KEY (mundial_id)	REFERENCES mundial(mundial_id),
    CONSTRAINT fk_publicacion_seleccion FOREIGN KEY (seleccion_id) REFERENCES pais(pais_id)
);

CREATE TABLE IF NOT EXISTS multimedia(
	multimedia_id 	INT 			NOT NULL	AUTO_INCREMENT,
    tipo_contenido 	ENUM('Imagen', 'Video') NOT NULL,
    imagen			MEDIUMBLOB 		NULL,
    video			VARCHAR(255)	NULL,
    mime_type 		VARCHAR(50)		NULL,
    
	CONSTRAINT pk_multimedia PRIMARY KEY (multimedia_id),
    CONSTRAINT chk_multimedia_fuente CHECK (
        (tipo_contenido = 'Imagen' AND imagen  IS NOT NULL AND video IS NULL) OR
        (tipo_contenido = 'Video' AND imagen  IS NULL AND video IS NOT NULL)
    )
);

CREATE TABLE IF NOT EXISTS comentario(
	comentario_id	INT				NOT NULL	AUTO_INCREMENT,
    publicacion_id	INT 			NOT NULL,
    usuario_id		INT				NOT NULL,
    padre_id		INT 			NULL,
    descripcion		TEXT			NOT NULL,
    estado			TINYINT			NOT NULL DEFAULT 1,
    fecha_creacion	DATETIME		NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT pk_comentario PRIMARY KEY(comentario_id),
    CONSTRAINT fk_comentario_publicacion FOREIGN KEY (publicacion_id) REFERENCES publicacion(publicacion_id),
    CONSTRAINT fk_comentario_usuario FOREIGN KEY (usuario_id)	REFERENCES usuario(usuario_id),
    CONSTRAINT fk_comentario_comentario FOREIGN KEY (padre_id) 	REFERENCES comentario(comentario_id)
);

CREATE TABLE IF NOT EXISTS publicacion_categoria(
	publicacion_id	INT NOT NULL,
    categoria_id 	INT NOT NULL,
    
    CONSTRAINT pk_publicacion_categoria PRIMARY KEY (publicacion_id, categoria_id),
    CONSTRAINT fk_pc_publicacion FOREIGN KEY (publicacion_id) REFERENCES publicacion(publicacion_id),
    CONSTRAINT fk_pc_categoria FOREIGN KEY (categoria_id) REFERENCES categoria(categoria_id)
);

CREATE TABLE IF NOT EXISTS publicacion_reaccion(
	publicacion_id	INT NOT NULL,
    usuario_id		INT NOT NULL,
    
    CONSTRAINT pk_publicacion_reaccion PRIMARY KEY (publicacion_id, usuario_id),
    CONSTRAINT fk_pr_publicacion FOREIGN KEY (publicacion_id) REFERENCES publicacion(publicacion_id) ON DELETE CASCADE,
    CONSTRAINT fk_pr_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(usuario_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS publicacion_multimedia (
	publicacion_id	INT NOT NULL,
    multimedia_id	INT NOT NULL,
    
    CONSTRAINT pk_publicacion_multimedia PRIMARY KEY (publicacion_id, multimedia_id),
    CONSTRAINT fk_pm_publicacion FOREIGN KEY (publicacion_id) REFERENCES publicacion(publicacion_id),
    CONSTRAINT fk_pm_multimedia	 FOREIGN KEY (multimedia_id)	REFERENCES multimedia(multimedia_id)
);

CREATE TABLE IF NOT EXISTS mundial_sede (
    mundial_id INT NOT NULL,
    estadio_id INT NOT NULL,

    CONSTRAINT pk_mundial_sede PRIMARY KEY (mundial_id, estadio_id),
    CONSTRAINT fk_ms_mundial FOREIGN KEY (mundial_id) REFERENCES mundial(mundial_id),
    CONSTRAINT fk_ms_estadio FOREIGN KEY (estadio_id) REFERENCES estadio(estadio_id)
);

-- INDICES PROPUESTOS
CREATE INDEX inx_pais_nombre ON pais(nombre);

CREATE INDEX inx_categoria_nombre ON categoria(nombre);

CREATE FULLTEXT INDEX ft_usuario_nombre_completo ON usuario(nombre, apellido_paterno, apellido_materno);

CREATE INDEX idx_publicacion_estado ON publicacion(estado);
CREATE FULLTEXT INDEX ft_publicacion_contenido ON publicacion(titulo, descripcion);

CREATE INDEX idx_publicacion_usuario_estado ON publicacion(usuario_id, estado);

CREATE INDEX idx_comentario_padre_id ON comentario(padre_id);
CREATE INDEX idx_comentario_publicacion_fecha ON comentario(publicacion_id, fecha_creacion ASC);
CREATE INDEX idx_pc_categoria_publicacion ON publicacion_categoria(categoria_id, publicacion_id);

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
    
    -- handler llave duplicada (email ya existe por ejemplo)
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

    -- checar parametros de entrada
    IF p_nombre IS NULL OR p_email IS NULL OR p_contrasena IS NULL OR p_fecha_nacimiento IS NULL THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Faltan datos obligatorios para el registro (nombre, email, contraseña, fecha de nacimiento).';
    END IF;
    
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
        fecha_nacimiento   = IFNULL(p_fecha_nacimiento, fecha_nacimiento)
    WHERE 
        usuario_id = p_usuario_id;
        
	SET v_filas_afectadas = ROW_COUNT();
	IF p_nueva_contrasena_hash IS NOT NULL AND p_nueva_contrasena_hash != '' THEN
        UPDATE usuario
        SET contrasena = p_nueva_contrasena_hash
        WHERE usuario_id = p_usuario_id;
        
        SET v_filas_afectadas = v_filas_afectadas + ROW_COUNT();
    END IF;
        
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
    SELECT avatar 
    FROM v_usuarios_activos 
    WHERE usuario_id = p_usuario_id;
END$$

DELIMITER ;

-- PAISES
DELIMITER $$
DROP PROCEDURE IF EXISTS obtener_paises$$
CREATE PROCEDURE obtener_paises()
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

    IF v_datos IS NOT NULL THEN -- si no es nulo, exito
        SET v_exito = TRUE;
        SET v_mensaje = 'Paises obtenidos con exito';
    END IF;

    SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;
END$$
DELIMITER ;

CALL obtener_paises()

DELIMITER $$


DELIMITER $$

DROP PROCEDURE IF EXISTS sp_desactivar_usuario$$
CREATE PROCEDURE sp_desactivar_usuario(
    IN p_usuario_id INT
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT 'No se pudo desactivar el usuario.';

    DECLARE EXIT HANDLER FOR SQLEXCEPTION
    BEGIN
        ROLLBACK;
        SELECT FALSE AS exito, 'Ocurrió un error en la base de datos.' AS mensaje;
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
    
    SELECT v_exito AS exito, v_mensaje AS mensaje, p_usuario_id;
    
END$$
DELIMITER ;

-- VIEW USUARIOS ACTIVOS
CREATE OR REPLACE VIEW v_usuarios_activos AS
SELECT
    usuario_id,
    pais_nacimiento_id,
    nacionalidad_id,
    avatar,
    nombre,
    apellido_paterno,
    apellido_materno,
    email,
    contrasena,
    genero,
    rol,
    fecha_nacimiento
FROM
    usuario
WHERE
    estado = 1;

USE db_world_cup;
SELECT * FROM usuario;