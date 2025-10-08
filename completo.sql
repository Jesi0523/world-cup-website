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
	INSERT INTO usuario (
        pais_nacimiento_id,
        nacionalidad_id,
        avatar,
        nombre,
        apellido_paterno,
        apellido_materno,
        email,
        contrasena,
        genero,
        fecha_nacimiento
    ) VALUES (
        p_pais_nacimiento_id,
        p_nacionalidad_id,
        p_avatar,
        p_nombre,
        p_apellido_paterno,
        p_apellido_materno,
        p_email,
        p_contrasena,
        p_genero,
        p_fecha_nacimiento
    );

END$$
DELIMITER ;

-- OBTENER DATOS DEL USUARIO POR ID
DELIMITER $$
CREATE PROCEDURE sp_obtener_usuario_por_id(
    IN p_usuario_id INT,
    IN p_incluir_contrasena BOOLEAN
)
BEGIN
    IF p_incluir_contrasena = TRUE THEN
        -- Se necesita la contraseña
        SELECT
            u.nombre,
            u.apellido_paterno,
            u.apellido_materno,
            u.email,
            u.fecha_nacimiento,
            u.genero,
            u.pais_nacimiento_id,
            u.nacionalidad_id,
            p_nacimiento.nombre AS nombre_pais_nacimiento,
            p_nacionalidad.nombre AS nombre_nacionalidad,
            u.contrasena
        FROM 
            usuario u
        JOIN 
            pais p_nacimiento ON u.pais_nacimiento_id = p_nacimiento.pais_id
        JOIN 
            pais p_nacionalidad ON u.nacionalidad_id = p_nacionalidad.pais_id
        WHERE 
            u.usuario_id = p_usuario_id;
            
    ELSE
        -- NO contraseña 
        SELECT
            u.nombre,
            u.apellido_paterno,
            u.apellido_materno,
            u.email,
            u.fecha_nacimiento,
            u.genero,
            u.pais_nacimiento_id,
            u.nacionalidad_id,
            p_nacimiento.nombre AS nombre_pais_nacimiento,
            p_nacionalidad.nombre AS nombre_nacionalidad
        FROM 
            usuario u
        JOIN 
            pais p_nacimiento ON u.pais_nacimiento_id = p_nacimiento.pais_id
        JOIN 
            pais p_nacionalidad ON u.nacionalidad_id = p_nacionalidad.pais_id
        WHERE 
            u.usuario_id = p_usuario_id;
            
    END IF;
END$$
DELIMITER ;

-- VERIFICAR EL LOGIN 
DELIMITER $$
CREATE PROCEDURE sp_verificar_login(
    IN p_email VARCHAR(100),
    IN p_contrasena VARCHAR(255)
)
BEGIN
    SELECT usuario_id, rol, nombre
    FROM usuario
    WHERE email = p_email AND contrasena = p_contrasena; 
END$$
DELIMITER ;

-- MODIFICAR EL USUARIO

DELIMITER $$
CREATE PROCEDURE sp_actualizar_usuario_completo(
    IN p_usuario_id INT,
    IN p_pais_nacimiento_id INT,
    IN p_nacionalidad_id INT,
    IN p_avatar MEDIUMBLOB,
    IN p_nombre VARCHAR(50),
    IN p_apellido_paterno VARCHAR(50),
    IN p_apellido_materno VARCHAR(50),
    IN p_genero ENUM('Masculino', 'Femenino', 'Prefiero no decirlo'),
    IN p_fecha_nacimiento DATE,
    IN p_nueva_contrasena_plana VARCHAR(255)
)
BEGIN
    UPDATE usuario
    SET
        pais_nacimiento_id = p_pais_nacimiento_id,
        nacionalidad_id = p_nacionalidad_id,
        avatar = p_avatar,
        nombre = p_nombre,
        apellido_paterno = p_apellido_paterno,
        apellido_materno = p_apellido_materno,
        genero = p_genero,
        fecha_nacimiento = p_fecha_nacimiento,
        contrasena = p_nueva_contrasena_plana
    WHERE 
        usuario_id = p_usuario_id;
END$$
DELIMITER ;

DELIMITER $$

CREATE PROCEDURE sp_verificar_email_existente(IN p_email VARCHAR(100))
BEGIN
    SELECT 1 
    FROM usuario 
    WHERE email = p_email 
    LIMIT 1;
END$$

DELIMITER ;

-- PAISES
DELIMITER $$

CREATE PROCEDURE obtener_paises()
BEGIN
    SELECT 
        pais_id, 
        nombre
    FROM 
        pais
    ORDER BY 
        nombre ASC;
END$$

DELIMITER ;