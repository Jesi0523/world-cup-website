CREATE DATABASE IF NOT EXISTS db_world_cup CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE db_world_cup;

-- TABLAS
CREATE TABLE IF NOT EXISTS pais (
    pais_id     INT NOT NULL AUTO_INCREMENT COMMENT 'Identificador único del país',
    nombre      VARCHAR(100) NOT NULL UNIQUE COMMENT 'Nombre del país',
    codigo      VARCHAR(10) NOT NULL COMMENT 'Código interno del país',
    
    CONSTRAINT pk_pais PRIMARY KEY (pais_id)
);
    
CREATE TABLE IF NOT EXISTS ciudad (
    ciudad_id INT NOT NULL AUTO_INCREMENT COMMENT 'Identificador único de la ciudad',
    pais_id   INT NOT NULL COMMENT 'ID del país al que pertenece la ciudad (FK a pais)',
    nombre    VARCHAR(150) NOT NULL COMMENT 'Nombre de la ciudad',
    
    CONSTRAINT pk_ciudad PRIMARY KEY (ciudad_id),
    CONSTRAINT fk_ciudad_pais FOREIGN KEY (pais_id) REFERENCES pais(pais_id)
);

CREATE TABLE IF NOT EXISTS estadio (
    estadio_id INT NOT NULL AUTO_INCREMENT COMMENT 'Identificador único del estadio',
    ciudad_id  INT NOT NULL COMMENT 'ID de la ciudad donde se ubica el estadio (FK a ciudad)',
    api_externa_id     INT NULL UNIQUE COMMENT 'ID de la respuesta de la API (opcional y unico)',
    nombre     VARCHAR(150) NOT NULL COMMENT 'Nombre del estadio',
    
    CONSTRAINT pk_estadio PRIMARY KEY (estadio_id),
    CONSTRAINT fk_estadio_ciudad FOREIGN KEY (ciudad_id) REFERENCES ciudad(ciudad_id)
);

CREATE TABLE IF NOT EXISTS categoria (
    categoria_id INT NOT NULL AUTO_INCREMENT COMMENT 'Identificador único de la categoría',
    nombre       VARCHAR(30) NOT NULL COMMENT 'Nombre de la categoría',
    estado       TINYINT NOT NULL DEFAULT 1 COMMENT 'Estado activo (1) o inactivo (0)',
    
    CONSTRAINT pk_categoria PRIMARY KEY (categoria_id)
);

CREATE TABLE IF NOT EXISTS usuario (
    usuario_id         INT NOT NULL AUTO_INCREMENT COMMENT 'Identificador único del usuario',
    pais_nacimiento_id INT NOT NULL COMMENT 'Identificador único del país de nacimiento (FK a pais)',
    nacionalidad_id    INT NOT NULL COMMENT 'Identificador único de la nacionalidad (FK a pais)',
    avatar             MEDIUMBLOB NOT NULL COMMENT 'Imagen de avatar del usuario',
    nombre             VARCHAR(50) NOT NULL COMMENT 'Nombre(s) del usuario',
    apellido_paterno   VARCHAR(50) NOT NULL COMMENT 'Apellido paterno',
    apellido_materno   VARCHAR(50) NOT NULL COMMENT 'Apellido materno',
    email              VARCHAR(100) NOT NULL UNIQUE COMMENT 'Correo electrónico',
    contrasena         VARCHAR(255) NOT NULL COMMENT 'Contraseña en hash',
    genero             ENUM('Masculino','Femenino','Prefiero no decirlo') NOT NULL COMMENT 'Género del usuario',
    rol                ENUM('Usuario','Admin') NOT NULL DEFAULT 'Usuario' COMMENT 'Rol del usuario',
    estado             TINYINT NOT NULL DEFAULT 1 COMMENT 'Estado activo (1) o inactivo (0)',
    fecha_nacimiento   DATE NOT NULL COMMENT 'Fecha de nacimiento',
    fecha_creacion     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Fecha de creación del registro',
    
    CONSTRAINT pk_usuario PRIMARY KEY (usuario_id),
    CONSTRAINT fk_usuario_pais_nacimiento FOREIGN KEY (pais_nacimiento_id) REFERENCES pais(pais_id),
    CONSTRAINT fk_usuario_nacionalidad FOREIGN KEY (nacionalidad_id) REFERENCES pais(pais_id)
);

CREATE TABLE IF NOT EXISTS mundial (
    mundial_id       INT NOT NULL AUTO_INCREMENT COMMENT 'Identificador único del mundial',
    campeon_id       INT NOT NULL COMMENT 'Identificador único del país campeón (FK a pais)',
    subcampeon_id    INT NOT NULL COMMENT 'Identificador único del país subcampeón (FK a pais)',
    tercer_lugar_id  INT NOT NULL COMMENT 'Identificador único del país con tercer lugar (FK a pais)',
    cuarto_lugar_id  INT NOT NULL COMMENT 'Identificador único del país con cuarto lugar (FK a pais)',
    titulo           VARCHAR(150) NOT NULL COMMENT 'Título oficial del mundial',
    anio             YEAR NOT NULL UNIQUE COMMENT 'Año del mundial',
    descripcion      TEXT NOT NULL COMMENT 'Descripción general del mundial',
    mascota          VARCHAR(50) NULL COMMENT 'Nombre de la mascota oficial del mundial',
    cantante         VARCHAR(100) NULL COMMENT 'Nombre del cantante oficial del mundial',
    marcador_campeon        TINYINT UNSIGNED NOT NULL COMMENT 'Cantidad de goles del campeón en la final',
    marcador_subcampeon     TINYINT UNSIGNED NOT NULL COMMENT 'Cantidad de goles del subcampeón en la final',
    lider_goleo     	  VARCHAR(100) NOT NULL COMMENT 'Nombre del jugador líder de goleo',
    tiempo_extra     	 TEXT NULL COMMENT 'Momentos destacados del tiempo extra',
    penales_campeon      TINYINT UNSIGNED NULL COMMENT 'Cantidad de goles de penales del campeón si aplica',
    penales_subcampeon   TINYINT UNSIGNED NULL COMMENT 'Cantidad de goles de penales del subcampeón si aplica',
    muerte_subita     	 TEXT NULL COMMENT 'Momentos destacados de la muerte súbita',
    logo             	 MEDIUMBLOB NOT NULL COMMENT 'Logo oficial del mundial',
    logo_mime_type		 VARCHAR(50),
    portada          	 MEDIUMBLOB NOT NULL COMMENT 'Imagen de portada del mundial',
    portada_mime_type	 VARCHAR(50),
    
    CONSTRAINT pk_mundial PRIMARY KEY (mundial_id),
    CONSTRAINT fk_mundial_campeon FOREIGN KEY (campeon_id) REFERENCES pais(pais_id),
    CONSTRAINT fk_mundial_subcampeon FOREIGN KEY (subcampeon_id) REFERENCES pais(pais_id),
    CONSTRAINT fk_mundial_tercer_lugar FOREIGN KEY (tercer_lugar_id) REFERENCES pais(pais_id),
    CONSTRAINT fk_mundial_cuarto_lugar FOREIGN KEY (cuarto_lugar_id) REFERENCES pais(pais_id)
);


CREATE TABLE IF NOT EXISTS mundial_estadio (
    mundial_id INT NOT NULL COMMENT 'Identificador único del mundial (FK a mundial)',
    estadio_id INT NOT NULL COMMENT 'Identificador único del estadio (FK a estadio)',
    
    CONSTRAINT pk_mundial_estadio PRIMARY KEY (mundial_id, estadio_id),
    CONSTRAINT fk_me_mundial FOREIGN KEY (mundial_id) REFERENCES mundial(mundial_id),
    CONSTRAINT fk_me_estadio FOREIGN KEY (estadio_id) REFERENCES estadio(estadio_id)
);

CREATE TABLE IF NOT EXISTS publicacion (
    publicacion_id    INT NOT NULL AUTO_INCREMENT COMMENT 'Identificador único de la publicación',
    usuario_id        INT NOT NULL COMMENT 'Identificador único del usuario que publica (FK a usuario)',
    mundial_id        INT NOT NULL COMMENT 'Identificador único del mundial asociado (FK a mundial)',
    seleccion_id      INT NULL COMMENT 'Identificador único de la selección comentada (FK a pais)',
    titulo            VARCHAR(150) NOT NULL COMMENT 'Título de la publicación',
    descripcion       TEXT NOT NULL COMMENT 'Contenido de la publicación',
    vistas            INT DEFAULT 0 COMMENT 'Número de vistas',
    estado            ENUM('Pendiente','Aprobado','Rechazado') NOT NULL DEFAULT 'Pendiente' COMMENT 'Estado de la publicación',
    fecha_elaboracion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Fecha de creación',
    fecha_aprobacion  DATETIME NULL COMMENT 'Fecha de aprobación',
    
    CONSTRAINT pk_publicacion PRIMARY KEY (publicacion_id),
    CONSTRAINT fk_publicacion_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(usuario_id),
    CONSTRAINT fk_publicacion_mundial FOREIGN KEY (mundial_id) REFERENCES mundial(mundial_id),
    CONSTRAINT fk_publicacion_seleccion FOREIGN KEY (seleccion_id) REFERENCES pais(pais_id)
);

CREATE TABLE IF NOT EXISTS multimedia(
    multimedia_id INT NOT NULL AUTO_INCREMENT COMMENT 'Identificador único de contenido multimedia',
    tipo_contenido ENUM('Imagen','Video') NOT NULL COMMENT 'Tipo de contenido: Imagen o Video',
    imagen MEDIUMBLOB NULL COMMENT 'Archivo de imagen si aplica',
    video VARCHAR(255) NULL COMMENT 'URL o ruta del video si aplica',
    mime_type VARCHAR(50) NULL COMMENT 'Tipo MIME del contenido (image/png, video/mp4)',
    
    CONSTRAINT pk_multimedia PRIMARY KEY (multimedia_id),
    CONSTRAINT chk_multimedia_fuente CHECK (
        (tipo_contenido='Imagen' AND imagen IS NOT NULL AND video IS NULL) OR
        (tipo_contenido='Video' AND imagen IS NULL AND video IS NOT NULL)
    )
);

CREATE TABLE IF NOT EXISTS comentario(
    comentario_id INT NOT NULL AUTO_INCREMENT COMMENT 'Identificador único del comentario',
    publicacion_id INT NOT NULL COMMENT 'Identificador único de la publicación (FK a publicacion)',
    usuario_id INT NOT NULL COMMENT 'Identificador único del usuario que comenta (FK a usuario)',
    padre_id INT NULL COMMENT 'Identificador único del comentario padre si es respuesta (FK a comentario)',
    descripcion TEXT NOT NULL COMMENT 'Contenido del comentario',
    estado TINYINT NOT NULL DEFAULT 1 COMMENT 'Estado activo (1) o eliminado (0)',
    fecha_creacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'Fecha de creación del comentario',
    
    CONSTRAINT pk_comentario PRIMARY KEY(comentario_id),
    CONSTRAINT fk_comentario_publicacion FOREIGN KEY (publicacion_id) REFERENCES publicacion(publicacion_id),
    CONSTRAINT fk_comentario_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(usuario_id),
    CONSTRAINT fk_comentario_comentario FOREIGN KEY (padre_id) REFERENCES comentario(comentario_id)
);

CREATE TABLE IF NOT EXISTS publicacion_categoria(
    publicacion_id INT NOT NULL COMMENT 'Identificador único de la publicación (FK a publicacion)',
    categoria_id INT NOT NULL COMMENT 'Identificador único de la categoría (FK a categoria)',
    
    CONSTRAINT pk_publicacion_categoria PRIMARY KEY (publicacion_id, categoria_id),
    CONSTRAINT fk_pc_publicacion FOREIGN KEY (publicacion_id) REFERENCES publicacion(publicacion_id),
    CONSTRAINT fk_pc_categoria FOREIGN KEY (categoria_id) REFERENCES categoria(categoria_id)
);

CREATE TABLE IF NOT EXISTS publicacion_reaccion(
    publicacion_id INT NOT NULL COMMENT 'Identificador único de la publicación (FK a publicacion)',
    usuario_id INT NOT NULL COMMENT 'Identificador único del usuario que reaccionó (FK a usuario)',
    
    CONSTRAINT pk_publicacion_reaccion PRIMARY KEY (publicacion_id, usuario_id),
    CONSTRAINT fk_pr_publicacion FOREIGN KEY (publicacion_id) REFERENCES publicacion(publicacion_id) ON DELETE CASCADE,
    CONSTRAINT fk_pr_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(usuario_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS publicacion_multimedia(
    publicacion_id INT NOT NULL COMMENT 'Identificador único de la publicación (FK a publicacion)',
    multimedia_id INT NOT NULL COMMENT 'Identificador único del contenido multimedia (FK a multimedia)',
    
    CONSTRAINT pk_publicacion_multimedia PRIMARY KEY (publicacion_id, multimedia_id),
    CONSTRAINT fk_pm_publicacion FOREIGN KEY (publicacion_id) REFERENCES publicacion(publicacion_id),
    CONSTRAINT fk_pm_multimedia FOREIGN KEY (multimedia_id) REFERENCES multimedia(multimedia_id)
);

-- INDICES PROPUESTOS
CREATE FULLTEXT INDEX ft_usuario_nombre_completo ON usuario(nombre, apellido_paterno, apellido_materno); -- PARA EL FILTRO DE USUARIO
CREATE FULLTEXT INDEX ft_publicacion_contenido ON publicacion(titulo, descripcion); -- PARA BUSQUEDA DE PUBLICACIONES
CREATE INDEX idx_publicacion_usuario_estado ON publicacion(usuario_id, estado); -- PARA PUBLICACIONES DE X USUARIO Y CON "Y" ESTADO
CREATE INDEX idx_comentario_publicacion_fecha ON comentario(publicacion_id, fecha_creacion ASC); -- PARA ORDENAR LOS COMENTARIOS EN ORDEN ASC

 
-- -------- ***** SPTORED PROCEDURES ***** -- -------- 

-- -------- ** SPs PARA USUARIOS ** -- -------- 
-- -- SP PARA REGISTRAR USUARIO -- --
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

-- -- ACTUALIZAR USUARIO -- --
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


-- -- DESACTIVAR LOGICAMENTE EL USUARIO -- --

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

-- ---- SPs USUARIOS PARA TRAER DATOS ---- --

-- -- OBTENER DATOS DEL USUARIO POR ID -- --
-- (para la pagina de usuario en especifico)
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
                    'codigo_pais_nacimiento', p_nacimiento.codigo,
                    'nacionalidad_id', u.nacionalidad_id,
                    'nombre_nacionalidad', p_nacionalidad.nombre, 
                    'codigo_nacionalidad', p_nacionalidad.codigo
            )
            INTO v_datos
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

    IF v_datos IS NOT NULL THEN
        SET v_exito = TRUE;
        SET v_mensaje = 'Usuario obtenido con exito';
    END IF;

    SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;

END$$
DELIMITER ;

-- -- VERIFICAR EL LOGIN -- --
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

-- -- OBTENER LA FOTO POR USUARIO -- --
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

    IF v_datos IS NOT NULL THEN 
		SET v_exito = TRUE;
		SET v_mensaje = "Pais encontrado con exito";
	ELSE 
		INSERT INTO pais (nombre, codigo) VALUES (p_nombre_pais, p_codigo);
        SELECT
        JSON_OBJECT(
            'pais_id', LAST_INSERT_ID()
        )
		INTO v_datos;
        SET v_exito = TRUE;
		SET v_mensaje = "Pais insertado con exito";
    END IF;

   SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;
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

    IF v_datos IS NOT NULL THEN 
		SET v_exito = TRUE;
		SET v_mensaje = "Ciudad encontrada con exito";
	ELSE 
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

    IF v_datos IS NOT NULL THEN 
		SET v_exito = TRUE;
		SET v_mensaje = "Estadio encontrado con exito";
	ELSE 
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

    -- IGNORE previene un error si el vínculo ya existe
    INSERT IGNORE INTO mundial_estadio (mundial_id, estadio_id)
    VALUES (p_mundial_id, p_estadio_id);
    
    SET v_filas_afectadas = ROW_COUNT();
    
    IF v_filas_afectadas = 1 THEN
        SET v_exito = TRUE;
        SET v_mensaje = 'Estadio vinculado al mundial con éxito.';
    ELSEIF v_filas_afectadas = 0 THEN
        SET v_exito = TRUE;
        SET v_mensaje = 'Este estadio ya estaba vinculado al mundial.';
    END IF;

    SELECT v_exito as exito, v_mensaje as mensaje, p_mundial_id as id;

END$$
DELIMITER ;

CALL sp_obtener_mundiales('todos_completo', 0);
-- TODOS LOS MUNDIALES
DELIMITER $$
DROP PROCEDURE IF EXISTS sp_obtener_mundiales$$
CREATE PROCEDURE sp_obtener_mundiales(
    IN p_vista ENUM('id', 'todos_completo', 'todos_simple'),
    IN p_mundial_id INT -- SOLO PARA CUANDO SE USA ID EN PARAMETRO VISTA
)
BEGIN
    DECLARE v_exito BOOLEAN DEFAULT FALSE;
    DECLARE v_mensaje VARCHAR(255) DEFAULT "No se encontraron mundiales.";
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

    -- Usamos un CASE para decidir qué consulta ejecutar
    CASE p_vista
    
        -- --- CASO 1: TRAER SOLO UN MUNDIAL (PARA EDITAR) ---
        WHEN 'id' THEN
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
                'estadios', (
                    SELECT JSON_ARRAYAGG(
                        JSON_OBJECT(
                            'valor', CONCAT(v.api_externa_id, '|', v.estadio_nombre, '|', v.ciudad_nombre, '|', v.pais_nombre),
                            'texto', CONCAT(v.estadio_nombre, ' (', v.ciudad_nombre, ')'),
                            'pais_codigo', v.pais_codigo
                        )
                    )
                    FROM mundial_estadio me
                    JOIN v_estadios_info_completa v ON me.estadio_id = v.estadio_id 
                    WHERE me.mundial_id = m.mundial_id
                )
            )
            INTO v_datos
            FROM mundial m
            LEFT JOIN pais p_campeon ON m.campeon_id = p_campeon.pais_id
            LEFT JOIN pais p_subcampeon ON m.subcampeon_id = p_subcampeon.pais_id
            LEFT JOIN pais p_tercer ON m.tercer_lugar_id = p_tercer.pais_id
            LEFT JOIN pais p_cuarto ON m.cuarto_lugar_id = p_cuarto.pais_id
            WHERE m.mundial_id = p_mundial_id; -- <-- El filtro de ID

        -- TODOS LOS MUNDIALES --
        WHEN 'todos_completo' THEN
            SELECT JSON_ARRAYAGG(
                JSON_OBJECT(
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
                    'estadios', (
                        SELECT JSON_ARRAYAGG(
                            JSON_OBJECT(
                                'valor', CONCAT(v.api_externa_id, '|', v.estadio_nombre, '|', v.ciudad_nombre, '|', v.pais_nombre),
                                'texto', CONCAT(v.estadio_nombre, ' (', v.ciudad_nombre, ')'),
                                'pais_codigo', v.pais_codigo
                            )
                        )
                        FROM mundial_estadio me
                        JOIN v_estadios_info_completa v ON me.estadio_id = v.estadio_id 
                        WHERE me.mundial_id = m.mundial_id
                    )
                )
            )
            INTO v_datos
            FROM mundial m
            LEFT JOIN pais p_campeon ON m.campeon_id = p_campeon.pais_id
            LEFT JOIN pais p_subcampeon ON m.subcampeon_id = p_subcampeon.pais_id
            LEFT JOIN pais p_tercer ON m.tercer_lugar_id = p_tercer.pais_id
            LEFT JOIN pais p_cuarto ON m.cuarto_lugar_id = p_cuarto.pais_id;
            
    END CASE;

    IF v_datos IS NOT NULL THEN
        SET v_exito = TRUE;
        SET v_mensaje = 'Mundiales obtenidos con éxito.';
    ELSEIF p_vista = 'todos' THEN
        SET v_exito = TRUE;
        SET v_datos = JSON_ARRAY();
        SET v_mensaje = 'No se encontraron mundiales.';
    END IF;

    SELECT v_exito as exito, v_mensaje as mensaje, v_datos as datos;
    
END$$
DELIMITER ;


-- -------- ***** VIEWS ***** -- -------- 
SELECT * FROM v_estadios_info_completa;

-- -------- ** VIEWS PARA MUNDIALES ** -- ---------
CREATE OR REPLACE VIEW v_estadios_info_completa AS
SELECT
    e.estadio_id,
    c.ciudad_id,
    p.pais_id,
    e.nombre AS estadio_nombre,
    e.api_externa_id,
    c.nombre AS ciudad_nombre,
    p.nombre AS pais_nombre,
    p.codigo AS pais_codigo
FROM
    estadio e
JOIN
    ciudad c ON e.ciudad_id = c.ciudad_id
JOIN
    pais p ON c.pais_id = p.pais_id;

-- -------- ** VIEWS PARA USUARIOS ** -- -------- 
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

-- -------- ***** DICCIONARIO DE DATOS ***** -- -------- 

SELECT
    t.table_schema AS db_name,
    t.table_name,
    CASE 
        WHEN t.table_type = 'BASE TABLE' THEN 'table'
        WHEN t.table_type = 'VIEW' THEN 'view'
        ELSE t.table_type
    END AS table_type,
    c.column_name,
    c.column_type,
    c.column_default,
    c.column_key,
    c.is_nullable,
    c.extra,
    c.column_comment,
    c.ordinal_position
FROM information_schema.tables AS t
JOIN information_schema.columns AS c
  ON t.table_name = c.table_name
 AND t.table_schema = c.table_schema
WHERE t.table_type IN ('BASE TABLE','VIEW')
  AND t.table_schema = 'db_world_cup'
ORDER BY
    t.table_name,
    c.ordinal_position;
    
