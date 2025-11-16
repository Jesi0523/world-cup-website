/* 
DETERMINISTIC cuando se jura que nunca va a cambiar si se le pasan los mismos parametros, como un 2+2
NO DETERMINISTIC default segun yo, que puede cambiar el resultado con los mismos parametros. como en un select
*/

-- MUNDIALES
-- CONTAR LIKES
DELIMITER $$
DROP FUNCTION IF EXISTS f_contar_likes_mundial$$
CREATE FUNCTION f_contar_likes_mundial(
	p_mundial_id INT
)
RETURNS INT 
READS SQL DATA -- indica que solo lee
BEGIN
	DECLARE v_likes_totales INT;
    
	SELECT COUNT(pr.publicacion_id) 
    INTO v_likes_totales
    FROM publicacion AS p
    JOIN publicacion_reaccion AS pr ON p.publicacion_id = pr.publicacion_id
    WHERE p.mundial_id = p_mundial_id;
    
    RETURN IFNULL(v_likes_totales, 0); -- devuelve el conteo, si es null devuelve 0
END$$

DELIMITER ;

-- CONTAR COMENTARIOS
DELIMITER $$
DROP FUNCTION IF EXISTS f_contar_comentarios_mundial$$
CREATE FUNCTION f_contar_comentarios_mundial(
    p_mundial_id INT
)
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE v_comentarios_totales INT;
    
    SELECT COUNT(c.comentario_id) 
    INTO v_comentarios_totales
    FROM publicacion AS p
    JOIN comentario AS c ON p.publicacion_id = c.publicacion_id
    WHERE p.mundial_id = p_mundial_id AND c.estado = 1; 
    
    RETURN IFNULL(v_comentarios_totales, 0);
END$$
DELIMITER ;

-- PUBLICACIONES
-- CONTAR LIKES POR PUBLICACIÓN
DELIMITER $$
DROP FUNCTION IF EXISTS f_contar_likes_publicacion$$
CREATE FUNCTION f_contar_likes_publicacion(
	in_publicacion_id INT
)
RETURNS INT 
READS SQL DATA
BEGIN
	DECLARE v_likes_totales INT;
	SELECT COUNT(pr.publicacion_id) 
    INTO v_likes_totales
    FROM publicacion_reaccion AS pr
    WHERE pr.publicacion_id = in_publicacion_id;
    RETURN IFNULL(v_likes_totales, 0);
END$$
DELIMITER ;

-- CONTAR COMENTARIOS POR PUBLICACIÓN
DELIMITER $$
DROP FUNCTION IF EXISTS f_contar_comentarios_publicacion$$
CREATE FUNCTION f_contar_comentarios_publicacion(
    in_publicacion_id INT
)
RETURNS INT
READS SQL DATA
BEGIN
    DECLARE v_comentarios_totales INT;
    SELECT COUNT(c.comentario_id) 
    INTO v_comentarios_totales
    FROM comentario AS c
    WHERE c.publicacion_id = in_publicacion_id AND c.estado = 1; 
    RETURN IFNULL(v_comentarios_totales, 0);
END$$
DELIMITER ;


-- MOSTRAR LOS TRES PUNTOS ... DESPUES DE X CARACTERES
DELIMITER $$
DROP FUNCTION IF EXISTS f_truncar_palabra$$
CREATE FUNCTION f_truncar_palabra(
    p_texto TEXT,   
    p_longitud INT
)
RETURNS TEXT
DETERMINISTIC
BEGIN
    DECLARE v_caracter_cortado CHAR(1);
    DECLARE v_posicion_espacio INT;
    
    -- si el texto es menor o igual a la longitud, devolver tal cual
    IF CHAR_LENGTH(p_texto) <= p_longitud THEN
        RETURN p_texto;
    END IF;
    
    -- buscar el siguiente caracter de donde se cortó la string
    SET v_caracter_cortado = SUBSTRING(p_texto, p_longitud + 1, 1);

	-- si es un espacio, regresamos el string con sus ... sin modificar nada, pq no cortó la palabra
    IF v_caracter_cortado = ' ' THEN
        RETURN CONCAT(SUBSTRING(p_texto, 1, p_longitud), '...');
    END IF;
    
    -- si llegó acá es pq cortó la palabra. se busca el siguiente espacio a partir de donde se cortó
    SET v_posicion_espacio = LOCATE(' ', p_texto, p_longitud);
    
    -- si no se encontró, regresar asi, pq significa que era la ultima palabra
    IF v_posicion_espacio = 0 THEN
        RETURN p_texto;
    ELSE
		-- sino, regresar la palabra completa, y sus ...
        RETURN CONCAT(SUBSTRING(p_texto, 1, v_posicion_espacio - 1), '...');
    END IF;

END$$
DELIMITER ;

-- FUNCION PARA PONER LA PRIMERAL LETRA EN MAYUSCULAS
DELIMITER $$
DROP FUNCTION IF EXISTS f_normalizar_string$$
CREATE FUNCTION f_normalizar_string
( 
    p_string TEXT
)
RETURNS TEXT
DETERMINISTIC
BEGIN
RETURN CONCAT(
        UPPER(LEFT(p_string, 1)), 
        LOWER(SUBSTRING(p_string, 2))
    );
END$$
DELIMITER ;