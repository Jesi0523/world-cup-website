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
    nombre       VARCHAR(30) NOT NULL UNIQUE COMMENT 'Nombre de la categoría',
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
    video LONGBLOB NULL COMMENT 'BLOB del video si aplica',
    mime_type VARCHAR(50) NULL COMMENT 'Tipo MIME del contenido (image/png, video/mp4)',
    
    CONSTRAINT pk_multimedia PRIMARY KEY (multimedia_id),
    CONSTRAINT chk_multimedia_fuente CHECK (
        (tipo_contenido='Imagen' AND imagen IS NOT NULL AND video IS NULL) OR
        (tipo_contenido='Video' AND imagen IS NULL AND video IS NOT NULL)
    )
);

-- ALTER TABLE multimedia MODIFY video LONGBLOB;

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
/*
-- INDICES PROPUESTOS
CREATE FULLTEXT INDEX ft_usuario_nombre_completo ON usuario(nombre, apellido_paterno, apellido_materno); -- PARA EL FILTRO DE USUARIO
CREATE FULLTEXT INDEX ft_publicacion_contenido ON publicacion(titulo, descripcion); -- PARA BUSQUEDA DE PUBLICACIONES
CREATE INDEX idx_publicacion_usuario_estado ON publicacion(usuario_id, estado); -- PARA PUBLICACIONES DE X USUARIO Y CON "Y" ESTADO
CREATE INDEX idx_comentario_publicacion_fecha ON comentario(publicacion_id, fecha_creacion ASC); -- PARA ORDENAR LOS COMENTARIOS EN ORDEN ASC*/