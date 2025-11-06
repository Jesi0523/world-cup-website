-- INDICES PROPUESTOS
CREATE INDEX inx_pais_nombre ON pais(nombre);

CREATE INDEX inx_categoria_nombre ON categoria(nombre);

CREATE FULLTEXT INDEX ft_usuario_nombre_completo ON usuario(nombre, apellido_paterno, apellido_materno);

CREATE INDEX idx_publicacion_estado ON publicacion(estado);
CREATE FULLTEXT INDEX ft_publicacion_contenido ON publicacion(titulo, descripcion);

CREATE INDEX idx_publicacion_usuario_estado ON publicacion(usuario_id, estado);

CREATE INDEX inx_comentario_padre_id ON comentario(padre_id);
CREATE INDEX idx_comentario_publicacion_fecha ON comentario(publicacion_id, fecha_creacion ASC);

CREATE INDEX idx_pc_categoria_publicacion ON publicacion_categoria(categoria_id, publicacion_id);

