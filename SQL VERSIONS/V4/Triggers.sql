DELIMITER $$
DROP TRIGGER IF EXISTS trg_checar_categorias_antes_de_desactivar$$
CREATE TRIGGER trg_checar_categorias_antes_de_desactivar
BEFORE UPDATE ON categoria
FOR EACH ROW
BEGIN
    DECLARE v_pub_count INT;

    -- Revisa si el cambio es para desactivar
    IF NEW.estado = 0 AND OLD.estado = 1 THEN
    
        -- checar si hay publis que usan la categoria esa
        SELECT COUNT(*) 
        INTO v_pub_count
        FROM publicacion_categoria
        WHERE categoria_id = NEW.categoria_id; 
        
        -- si hay 1 o mas, se evita el update
        IF v_pub_count > 0 THEN
            SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Esta categoría tiene publicaciones activas y no puede ser desactivada.';
        END IF;
    
    END IF;
END$$
DELIMITER ;