CREATE UNIQUE INDEX inx_categoria_nombre ON categoria(nombre);

SELECT * FROM categoria;	 
UPDATE categoria SET nombre = 'prueba2' WHERE categoria_id = 3;
UPDATE categoria SET estado = 0 WHERE nombre = 'aaa';


SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE categoria;
TRUNCATE TABLE mundial;
TRUNCATE TABLE mundial_estadio;
SET FOREIGN_KEY_CHECKS = 1;

call sp_obtener_mundiales('todos_minimo', null, null, null);
DESCRIBE publicacion_multimedia;
DESCRIBE PUBLICACION;
DESCRIBE mundial;
DESCRIBE multimedia;

SELECT * FROM pais;
SELECT * FROM usuario;

SELECT 
    p.publicacion_id, 
    m.titulo AS mundial_titulo, 
    ps.nombre AS seleccion_nombre,
    
    -- 1. Agrega todas las categorías en un solo string
    (SELECT 
        GROUP_CONCAT(c.nombre SEPARATOR ' | ')
     FROM publicacion_categoria pc
     JOIN categoria c ON pc.categoria_id = c.categoria_id
     WHERE pc.publicacion_id = p.publicacion_id
    ) AS categorias,
     
    -- 2. Agrega toda la multimedia en un objeto JSON
    (SELECT 
        JSON_OBJECTAGG(idx, jsonObject)
     FROM (
        SELECT 
          ROW_NUMBER() OVER (ORDER BY mul.multimedia_id) - 1 AS idx,
          JSON_OBJECT(
			  'id_multi', mul.multimedia_id,
              'tipo', mul.tipo_contenido,
              'mime_type', mul.mime_type
              -- Combina imagen/video y codifica a Base64
          ) AS jsonObject
        FROM publicacion_multimedia pm
        JOIN multimedia mul ON pm.multimedia_id = mul.multimedia_id
        WHERE pm.publicacion_id = p.publicacion_id
     ) AS sub_multimedia
    ) AS multimedia
     
FROM 
    publicacion AS p
-- Usamos LEFT JOIN para la selección, ya que puede ser NULL en tu tabla
LEFT JOIN 
    pais AS ps ON ps.pais_id = p.seleccion_id
-- Usamos INNER JOIN para mundial, ya que es NOT NULL
INNER JOIN 
    mundial AS m ON m.mundial_id = p.mundial_id;
    
    
CALL sp_obtener_publicaciones(
    'aprobadas_por_mundial', 
    1,
    0,
    0,
    'cronologia', 
    null 
);
describe mundial;
describe publicacion;
SELECT * FROM categoria;
SELECT * FROM PUBLICACION;
SELECT * FROM PUBLICACION;
SELECT * FROM mundial;
SELECT * FROM v_publicaciones_aprobadas;
SELECT * FROM publicacion_categoria;
SELECT * FROM publicacion_reaccion;

INSERT INTO publicacion_reaccion VALUES(1,1);
INSERT INTO publicacion_reaccion VALUES(5,1);

SET SQL_SAFE_UPDATES = 0;
SET SQL_SAFE_UPDATES = 1;
UPDATE publicacion SET estado = 'Aprobado' WHERE publicacion_id = 5;
UPDATE publicacion SET titulo =  'Nuevo titulo para la publi 3 mas texto para ver que pasa. Nuevo titulo para la publi 3 mas texto para ver que pasa.Nuevo titulo para la publi 3 maSSSS' WHERE publicacion_id = 5;
UPDATE publicacion SET titulo =  'Nuevo titulo para la publi 3 mas texto para ver que pasa' WHERE publicacion_id = 3;


