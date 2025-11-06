USE db_world_cup;

SELECT * FROM PAIS;
SELECT * FROM USUARIO;
SELECT * FROM mundial;
SELECT * FROM ciudad;
SELECT * FROM mundial_estadio;
SELECT * FROM estadio;

CALL sp_obtener_usuario_por_id(3, 'completo');
UPDATE usuario SET rol = "Admin" WHERE usuario_id = 3;

UPDATE usuario SET rol = 'Admin' Where usuario_id = 1;

SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE mundial;
TRUNCATE TABLE mundial_estadio;

SET FOREIGN_KEY_CHECKS = 1;

-- checar que todo este bien

SELECT 
    m.anio,
    m.titulo,
    p_campeon.nombre AS campeon,
    p_subcampeon.nombre AS subcampeon,
    p_tercer.nombre AS tercer_lugar,
    p_cuarto.nombre AS cuarto_lugar
FROM 
    mundial m
JOIN 
    pais p_campeon ON m.campeon_id = p_campeon.pais_id
JOIN 
    pais p_subcampeon ON m.subcampeon_id = p_subcampeon.pais_id
JOIN 
    pais p_tercer ON m.tercer_lugar_id = p_tercer.pais_id
JOIN 
    pais p_cuarto ON m.cuarto_lugar_id = p_cuarto.pais_id
ORDER BY
    m.anio DESC;
    
    
    SELECT 
    m.titulo AS mundial,
    p.nombre AS pais_anfitrion,
    c.nombre AS ciudad_sede,
    e.nombre AS estadio
FROM 
    mundial m
JOIN 
    mundial_estadio me ON m.mundial_id = me.mundial_id
JOIN 
    estadio e ON me.estadio_id = e.estadio_id
JOIN 
    ciudad c ON e.ciudad_id = c.ciudad_id
JOIN 
    pais p ON c.pais_id = p.pais_id
ORDER BY 
    m.anio DESC, p.nombre, c.nombre;
    
    /*
ALTER TABLE mundial
ADD COLUMN logo_mime_type VARCHAR(50) NULL COMMENT 'MIME type del logo' AFTER logo,
ADD COLUMN portada_mime_type VARCHAR(50) NULL COMMENT 'MIME type de la portada' AFTER portada;
    
    */
    
SELECT m.mundial_id, m.titulo, COUNT(pr.publicacion_id) AS cantidad_likes_mundial
FROM mundial AS m
LEFT JOIN publicacion AS p
ON p.mundial_id = m.mundial_id
LEFT JOIN publicacion_reaccion AS pr
ON p.publicacion_id = pr.publicacion_id
GROUP BY
    m.mundial_id, m.titulo;