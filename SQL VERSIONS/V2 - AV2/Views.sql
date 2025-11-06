
-- -------- ***** VIEWS ***** -- -------- 

-- -------- ** VIEWS PARA MUNDIALES ** -- ---------
-- juntar los paises, ciudades y estadios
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
CREATE OR REPLACE VIEW v_mundiales_tarjeta_simple AS
SELECT 
    m.mundial_id, m.titulo, m.anio, 
    f_truncar_palabra(m.descripcion, 100) AS descripcion,
    m.portada, m.portada_mime_type, 
    
    (
        SELECT GROUP_CONCAT(DISTINCT TRIM(v.pais_nombre) ORDER BY TRIM(v.pais_nombre) SEPARATOR '|') -- <-- CAMBIO AQUÍ
        FROM mundial_estadio me
        JOIN v_estadios_info_completa AS v ON me.estadio_id = v.estadio_id
        WHERE me.mundial_id = m.mundial_id
    ) AS paises,
    
    (
        SELECT GROUP_CONCAT(DISTINCT TRIM(v.ciudad_nombre) ORDER BY TRIM(v.ciudad_nombre) SEPARATOR '|') -- <-- CAMBIO AQUÍ
        FROM mundial_estadio me
        JOIN v_estadios_info_completa AS v ON me.estadio_id = v.estadio_id
        WHERE me.mundial_id = m.mundial_id
    ) AS ciudades,
    
    f_contar_likes_mundial(m.mundial_id) AS total_likes,
    f_contar_comentarios_mundial(m.mundial_id) AS total_comentarios
FROM
    mundial AS m;
    
    SELECT * FROM v_mundiales_tarjeta_simple;
    SELECT * FROM v_estadios_info_completa;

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

