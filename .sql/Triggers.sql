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

DELIMITER $$
DROP TRIGGER IF EXISTS trg_publicacion_after_aprobacion$$
CREATE TRIGGER trg_publicacion_after_aprobacion
BEFORE UPDATE ON publicacion
FOR EACH ROW
BEGIN
    IF NEW.estado = 'Aprobado' AND OLD.estado != 'Aprobado' THEN
        SET NEW.fecha_aprobacion = NOW();
        
	ELSEIF (NEW.vistas = OLD.vistas) THEN
        IF NEW.titulo <> OLD.titulo OR 
           NEW.descripcion <> OLD.descripcion OR
           NEW.mundial_id <> OLD.mundial_id OR
           IFNULL(NEW.seleccion_id, -1) <> IFNULL(OLD.seleccion_id, -1) OR
           OLD.estado <> 'Pendiente'
        THEN
            -- Resetear datos
            SET NEW.estado = 'Pendiente';
            SET NEW.fecha_aprobacion = NULL;
        END IF;
    END IF;
END$$
DELIMITER ;

/*
DELIMITER $$
DROP TRIGGER IF EXISTS trg_reset_estado_fechas_on_update$$
CREATE TRIGGER trg_reset_estado_fechas_on_update
BEFORE UPDATE ON publicacion
FOR EACH ROW
BEGIN
	IF (NEW.vistas = OLD.vistas) THEN
		-- verificar cambios o si el estado no era Pendiente
		IF NEW.titulo <> OLD.titulo OR 
		   NEW.descripcion <> OLD.descripcion OR
		   NEW.mundial_id <> OLD.mundial_id OR
		   IFNULL(NEW.seleccion_id, -1) <> IFNULL(OLD.seleccion_id, -1) OR
		   OLD.estado <> 'Pendiente'
		THEN
			-- Resetear datos
			SET NEW.estado = 'Pendiente';
			SET NEW.fecha_aprobacion = NULL; -- por si acaso lol
		END IF;
    END IF;
END$$
DELIMITER ;*/