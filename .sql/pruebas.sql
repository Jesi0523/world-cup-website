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
SELECT * FROM publicacion;
SELECT * FROM publicacion_reaccion;

CALL sp_obtener_publicaciones(
    'aprobadas_por_mundial', 
    1,
    0,
    0,
    'cronologia', 
    null 
);

CALL sp_buscar_publicaciones_general(
    'usuaria',   -- texto
    NULL,      -- categoria
    NULL,           -- anio
    NULL,       -- pais sede
    true,          -- buscar por usuario
    'likes'         -- ordenar por
);


describe mundial;
describe publicacion;
SELECT * FROM categoria;
SELECT * FROM PUBLICACION;
SELECT * FROM USUARIO;
describe USUARIO;
describe categoria;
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

SET FOREIGN_KEY_CHECKS = 0; 

TRUNCATE TABLE publicacion_reaccion;
TRUNCATE TABLE publicacion_multimedia;
TRUNCATE TABLE publicacion_categoria;
TRUNCATE TABLE comentario;
TRUNCATE TABLE multimedia;
TRUNCATE TABLE publicacion;
TRUNCATE TABLE mundial_estadio;
TRUNCATE TABLE estadio;
TRUNCATE TABLE ciudad;
TRUNCATE TABLE categoria;
TRUNCATE TABLE usuario;
TRUNCATE TABLE mundial;
TRUNCATE TABLE pais;

SET FOREIGN_KEY_CHECKS = 1;
