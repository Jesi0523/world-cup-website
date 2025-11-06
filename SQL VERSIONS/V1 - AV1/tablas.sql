CREATE DATABASE IF NOT EXISTS db_world_cup;
USE db_world_cup;

-- TABLAS

CREATE TABLE IF NOT EXISTS pais(
	pais_id INT				NOT NULL 	AUTO_INCREMENT,
    nombre 	VARCHAR(100)	NOT NULL,
    iso2	CHAR(2)			NOT NULL,	
    
    CONSTRAINT pk_pais PRIMARY KEY (pais_id)
);

ALTER TABLE pais
ADD COLUMN api_id INT NULL UNIQUE AFTER pais_id;

CREATE TABLE IF NOT EXISTS estado(
	estado_id INT NOT NULL AUTO_INCREMENT,
    pais_id INT NOT NULL,
    nombre VARCHAR(100) NOT NULL,

	CONSTRAINT pk_estado PRIMARY KEY (estado_id),
    CONSTRAINT fk_estado_pais FOREIGN KEY (pais_id) REFERENCES pais(pais_id)
);



ALTER TABLE estado
ADD COLUMN api_id INT NULL UNIQUE AFTER estado_id;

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
	mundial_id		INT				NOT NULL	AUTO_INCREMENT,
    portada			MEDIUMBLOB		NOT NULL,
    titulo			VARCHAR(150)	NOT NULL,
    descripcion 	TEXT			NOT NULL,
    anio			YEAR 			NOT NULL,
    
    CONSTRAINT pk_mundial PRIMARY KEY (mundial_id),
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

CREATE TABLE IF NOT EXISTS mundial_estado(
	mundial_id	INT NOT NULL,
    estado_id	INT NOT NULL,
    
    CONSTRAINT pk_mundial_estado PRIMARY KEY (mundial_id, estado_id),
    CONSTRAINT fk_mc_mundial FOREIGN KEY (mundial_id) REFERENCES mundial(mundial_id),
    CONSTRAINT fk_mc_estado FOREIGN KEY (estado_id) REFERENCES estado(estado_id)
);

-- INDICES PROPUESTOS
CREATE INDEX inx_pais_nombre ON pais(nombre);

CREATE INDEX inx_categoria_nombre ON categoria(nombre);

CREATE FULLTEXT INDEX ft_usuario_nombre_completo ON usuario(nombre, apellido_paterno, apellido_materno);

CREATE INDEX idx_publicacion_estado ON publicacion(estado);
CREATE FULLTEXT INDEX ft_publicacion_contenido ON publicacion(titulo, descripcion);

CREATE INDEX idx_publicacion_usuario_estado ON publicacion(usuario_id, estado);

CREATE INDEX publicacion_categoriainx_comentario_padre_id ON comentario(padre_id);
CREATE INDEX idx_comentario_publicacion_fecha ON comentario(publicacion_id, fecha_creacion ASC);
CREATE INDEX idx_pc_categoria_publicacion ON publicacion_categoria(categoria_id, publicacion_id);
