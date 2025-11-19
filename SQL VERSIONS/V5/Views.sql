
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

-- PARA EL MUNDIAL
CREATE OR REPLACE VIEW v_mundiales_json_completo AS
SELECT
    m.mundial_id,
    m.anio, 
    
    JSON_OBJECT(
        'mundial_id', m.mundial_id, 'titulo', m.titulo, 'anio', m.anio,
        'descripcion', m.descripcion,
        'descripcion_corta', f_truncar_palabra(m.descripcion, 150), 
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
            SELECT JSON_OBJECTAGG(idx, jsonObject)
            FROM (
                SELECT
                    ROW_NUMBER() OVER (ORDER BY ve.estadio_nombre) - 1 AS idx,
                    JSON_OBJECT(
                        'valor', CONCAT(ve.api_externa_id, '|', ve.estadio_nombre, '|', ve.ciudad_nombre, '|', ve.pais_nombre),
                        'texto', CONCAT(ve.estadio_nombre),
                        'pais_codigo', ve.pais_codigo
                    ) AS jsonObject
                FROM mundial_estadio AS me
                JOIN v_estadios_info_completa AS ve ON me.estadio_id = ve.estadio_id 
                WHERE me.mundial_id = m.mundial_id
            ) AS sub_estadios
        )
    ) AS json_data 
FROM 
    mundial m
LEFT JOIN 
    pais p_campeon ON m.campeon_id = p_campeon.pais_id
LEFT JOIN 
    pais p_subcampeon ON m.subcampeon_id = p_subcampeon.pais_id
LEFT JOIN 
    pais p_tercer ON m.tercer_lugar_id = p_tercer.pais_id
LEFT JOIN 
    pais p_cuarto ON m.cuarto_lugar_id = p_cuarto.pais_id;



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

-- VIEW QUE SE USA EN LAS TARJETAS DE PUBLICACIONES, ES EL NOMBRE DEL USUARIO Y SU FOTO
CREATE OR REPLACE VIEW v_usuario_info_simple AS
SELECT
    usuario_id,
    CONCAT_WS(' ', nombre, apellido_paterno, apellido_materno) AS nombre_completo,
    TO_BASE64(avatar) AS avatar_base64
FROM
    usuario;

-- CATEGORIAS ACTIVAS
CREATE OR REPLACE VIEW v_categorias_activas AS
SELECT
	categoria_id,
	nombre
FROM categoria
WHERE estado = 1;

-- -------- ** VIEWS PARA PUBLICACIONES ** -- -------- 
CREATE OR REPLACE VIEW v_publicacion_master AS
SELECT
    p.publicacion_id,
    p.usuario_id,
    p.mundial_id,
    p.seleccion_id,
    p.titulo,
    f_truncar_palabra(p.descripcion, 100) AS descripcion_corta,
    p.descripcion AS descripcion_completa,
    p.vistas,
    p.estado,
    p.fecha_elaboracion,
    p.fecha_aprobacion,
    
    -- Datos del Mundial
    m.titulo AS mundial_titulo,
    m.anio AS mundial_anio,
    -- Datos de la Selección
    ps.nombre AS seleccion_nombre,
    
    -- Datos del Usuario 
    u.nombre_completo AS usuario_nombre,
    u.avatar_base64 AS usuario_avatar,
    
    -- Datos de Categorías
    (SELECT GROUP_CONCAT(c.nombre SEPARATOR ' | ')
     FROM publicacion_categoria pc
     JOIN categoria c ON pc.categoria_id = c.categoria_id
     WHERE pc.publicacion_id = p.publicacion_id
    ) AS categorias,
    
    (
		SELECT 
			JSON_ARRAYAGG(
				JSON_OBJECT(
					'tipo', mm.tipo_contenido,
					'mime', mm.mime_type,
					'data_base64', TO_BASE64(IFNULL(mm.imagen, mm.video))
				)
			)
		FROM (
			SELECT 
				pm.multimedia_id
			FROM 
				publicacion_multimedia pm 
			WHERE 
				pm.publicacion_id = p.publicacion_id
			ORDER BY 
				pm.multimedia_id ASC
			LIMIT 1
		) AS primera_multimedia
		JOIN 
			multimedia mm ON primera_multimedia.multimedia_id = mm.multimedia_id
	) AS multimedias,
    
    -- paises
    (SELECT 
        GROUP_CONCAT(DISTINCT vei.pais_nombre SEPARATOR '|')
     FROM 
        MUNDIAL_estadio AS me
     JOIN 
        v_estadios_info_completa AS vei 
        ON me.estadio_id = vei.estadio_id
     WHERE 
        me.mundial_id = p.mundial_id
    ) AS paises_sede,
		
    -- Contadores
    f_contar_likes_publicacion(p.publicacion_id) AS total_likes,
    f_contar_comentarios_publicacion(p.publicacion_id) AS total_comentarios
FROM
    publicacion AS p
JOIN 
    mundial AS m ON p.mundial_id = m.mundial_id
JOIN 
    v_usuario_info_simple AS u ON p.usuario_id = u.usuario_id
LEFT JOIN 
    pais AS ps ON p.seleccion_id = ps.pais_id;
    


    
-- PUBLIS YA FILTRADAS
-- Vista para todas las publicaciones APROBADAS 
CREATE OR REPLACE VIEW v_publicaciones_id AS
SELECT
    pm.publicacion_id,
    pm.usuario_id,
    pm.mundial_id,
    pm.seleccion_id,
    pm.titulo,
    f_truncar_palabra(pm.titulo, 10) AS titulo_corto,
    pm.descripcion_corta,
    pm.descripcion_completa,
    pm.vistas,
    pm.estado,
    pm.fecha_elaboracion,
    pm.fecha_aprobacion,
    pm.mundial_titulo,
    pm.mundial_anio,
    pm.seleccion_nombre,
    pm.usuario_nombre,
    pm.usuario_avatar,
    pm.categorias,
    (
        SELECT 
            JSON_ARRAYAGG(
                JSON_OBJECT(
                    'tipo', mm.tipo_contenido,
                    'mime', mm.mime_type,
                    'data_base64', TO_BASE64(IFNULL(mm.imagen, mm.video))
                )
            )
        FROM 
            publicacion_multimedia pm_sub
        JOIN
            multimedia mm ON pm_sub.multimedia_id = mm.multimedia_id
        WHERE 
            pm_sub.publicacion_id = pm.publicacion_id
        ORDER BY pm_sub.multimedia_id ASC 
    ) AS multimedias,
    pm.total_likes,
    pm.total_comentarios
FROM v_publicacion_master AS pm;

CREATE OR REPLACE VIEW v_publicaciones_aprobadas AS
SELECT
    publicacion_id,
    usuario_id,
    mundial_id,
    seleccion_id,
    titulo,
    f_truncar_palabra(titulo, 10) AS titulo_corto,
    descripcion_corta,
    descripcion_completa,
    vistas,
    estado,
    fecha_elaboracion,
    fecha_aprobacion,
    mundial_titulo,
    mundial_anio,
    seleccion_nombre,
    usuario_nombre,
    usuario_avatar,
    categorias,
    multimedias,
    total_likes,
    total_comentarios
FROM v_publicacion_master
WHERE estado = 'Aprobado';

CREATE OR REPLACE VIEW v_publicaciones_aprobadas_count AS
SELECT
    COUNT(*) AS cantidad
FROM publicacion
WHERE estado = 'Aprobado';

CREATE OR REPLACE VIEW v_publicaciones_aprobadas_mundial_count AS
SELECT
    COUNT(*) AS cantidad
FROM publicacion
WHERE estado = 'Aprobado';

CREATE OR REPLACE VIEW v_publicaciones_pendientes_count AS
SELECT
    COUNT(*) AS cantidad
FROM publicacion
WHERE estado = 'Pendiente';

-- Vista para todas las publicaciones PENDIENTES 
CREATE OR REPLACE VIEW v_publicaciones_pendientes AS
SELECT
    pm.publicacion_id,
    pm.usuario_id,
    pm.titulo,
    pm.descripcion_completa,
    pm.fecha_elaboracion,
    pm.mundial_anio,
    pm.mundial_titulo,
    pm.seleccion_nombre,
    pm.categorias,
    pm.multimedias,
    pm.usuario_nombre,
    pm.usuario_avatar
FROM v_publicacion_master AS pm
WHERE estado = 'Pendiente';

-- Vista para todas las publicaciones RECHAZADAS 
CREATE OR REPLACE VIEW v_publicaciones_rechazadas AS
SELECT
    publicacion_id,
    usuario_id,
    titulo,
    descripcion_completa,
    fecha_elaboracion,
    mundial_titulo,
    seleccion_nombre,
    categorias,
    multimedias
FROM v_publicacion_master
WHERE estado = 'Rechazado';

-- -------- ** VIEWS PARA INTERACCIONES ** -- -------- 
-- -------- LIKES / PERSONAS -------- --
CREATE OR REPLACE VIEW v_publicacion_reacciones_usuarios AS
SELECT
    pr.publicacion_id,
    pr.usuario_id,
    u.nombre_completo AS usuario_nombre,
    u.avatar_base64 AS usuario_avatar_base64
FROM
    publicacion_reaccion AS pr
JOIN
    v_usuario_info_simple AS u ON pr.usuario_id = u.usuario_id
ORDER BY
    pr.publicacion_id DESC;
    
select * from v_comentarios_publicacion; 

describe comentario;

-- -------- COMENTARIOS / PERSONAS -------- --
CREATE OR REPLACE VIEW v_publicacion_comentarios_usuarios AS
SELECT 
    c.publicacion_id,
    c.usuario_id,
    u.nombre_completo AS usuario_nombre,
    u.avatar_base64 AS usuario_avatar_base64
FROM
    comentario AS c
JOIN
    v_usuario_info_simple AS u ON c.usuario_id = u.usuario_id
WHERE c.estado = 1
GROUP BY c.publicacion_id, c.usuario_id, u.nombre_completo, u.avatar_base64;
        
-- -------- COMENTARIOS -------- --
CREATE OR REPLACE VIEW v_comentarios_publicacion AS
SELECT
    c.comentario_id,
    c.publicacion_id,
    c.usuario_id,
    c.padre_id,
    c.descripcion,
    c.fecha_creacion,
    u.nombre_completo AS usuario_nombre,
    u.avatar_base64 AS usuario_avatar_base64,

    COALESCE(c.padre_id, c.comentario_id) AS grupo_referencia_id,
    (SELECT c2.fecha_creacion 
     FROM comentario c2 
     WHERE c2.comentario_id = COALESCE(c.padre_id, c.comentario_id)) AS fecha_padre

FROM comentario c
JOIN v_usuario_info_simple u ON c.usuario_id = u.usuario_id

WHERE
    (
        c.estado = 1
    )
    OR
    (
        c.estado = 0
        AND c.padre_id IS NULL          -- es padre
        AND EXISTS (
                SELECT 1
                FROM comentario h
                WHERE h.padre_id = c.comentario_id
                AND h.estado = 1       -- al menos un hijo activo
        )
    );
