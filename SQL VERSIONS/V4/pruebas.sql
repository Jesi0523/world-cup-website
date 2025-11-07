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