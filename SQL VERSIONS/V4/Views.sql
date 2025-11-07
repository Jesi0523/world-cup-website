
-- -------- ***** VIEWS ***** -- -------- 

-- -------- ** VIEWS PARA MUNDIALES ** -- ---------
-- juntar los paises, ciudades y estadios
-- para tener mas que nada en un mismo lugar toda la info de un estadio 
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
    estadio AS e
JOIN
    ciudad AS c ON e.ciudad_id = c.ciudad_id
JOIN
    pais AS p ON c.pais_id = p.pais_id;

-- view para la tarjeta simple
-- solo trae datos necesarios para las tarjetas simples del index
-- sirve tmb para filtrar la vdd
CREATE OR REPLACE VIEW v_mundiales_tarjeta_simple AS
SELECT 
    m.mundial_id, m.titulo, m.anio, 
    f_truncar_palabra(m.descripcion, 100) AS descripcion, -- para mostrar los ... en la descripcion
    m.portada, m.portada_mime_type, 
    
    (   -- todos los paises, se usa group contact en vez de arrayJson pq nos permite ordenar. 
        SELECT GROUP_CONCAT(DISTINCT TRIM(v.pais_nombre) ORDER BY TRIM(v.pais_nombre) SEPARATOR '|') -- para evitar bug pq hay ciudades mas que nada q son de q, (lugar1, lugar2)
        FROM mundial_estadio me
        JOIN v_estadios_info_completa AS v ON me.estadio_id = v.estadio_id -- se usa la vista de estadios para simplificar
        WHERE me.mundial_id = m.mundial_id
    ) AS paises,
    
    ( -- lo mismo
        SELECT GROUP_CONCAT(DISTINCT TRIM(v.ciudad_nombre) ORDER BY TRIM(v.ciudad_nombre) SEPARATOR '|') -- para evitar bug
        FROM mundial_estadio me
        JOIN v_estadios_info_completa AS v ON me.estadio_id = v.estadio_id
        WHERE me.mundial_id = m.mundial_id
    ) AS ciudades,
    
    f_contar_likes_mundial(m.mundial_id) AS total_likes, -- funciones para contar likes y comentarios
    f_contar_comentarios_mundial(m.mundial_id) AS total_comentarios
FROM
    mundial AS m;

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

-- CATEGORIAS ACTIVAS
CREATE OR REPLACE VIEW v_categorias_activas AS
SELECT
	categoria_id,
	nombre
FROM categoria
WHERE estado = 1;