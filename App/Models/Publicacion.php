<?php
namespace App\Models;
use PDO;


/**
 * Class Publicacion
 * modelo para la tabla publicacion
 * hereda la conexion a la base de datos desde la clase Model
 * contendra todos los metodos para interactuar con la tabla de publicaciones
 * obtener, registrar, actualizar, etc
 */

class Publicacion extends Model
{
    public function crearPublicacion($data, $multimedia)
    {
        $categoriasJSON = json_encode($data['categorias']);
        $multimediaJSON = json_encode($multimedia);

        $this->db->query('CALL sp_crear_publicacion(
            :p_usuario_id,
            :p_mundial_id,
            :p_seleccion_id,
            :p_titulo,
            :p_descripcion,
            :p_categorias_json,
            :p_multimedia_json
        )');

        $this->db->bind(':p_usuario_id', $data['usuario_id']);
        $this->db->bind(':p_mundial_id', $data['mundial_id']);
        $this->db->bind(':p_seleccion_id', $data['seleccion_id']);
        $this->db->bind(':p_titulo', $data['titulo']);
        $this->db->bind(':p_descripcion', $data['descripcion']);
        $this->db->bind(':p_categorias_json', $categoriasJSON);
        $this->db->bind(':p_multimedia_json', $multimediaJSON);

        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if (!$resultado || !$resultado->exito) {
            return (object) ['exito' => false, 'mensaje' => 'La ejecución del SP de instert de publicacion falló: ' . $this->db->getError()];
        }

        return $resultado;
    }

    /**
     * Llama al SP para obtener las diferentes vistas de publicaciones.
     */
    public function obtenerPublicaciones($vista, $mundial_id, $publicacion_id, $usuario_id, $ordenar_por, $categorias_json, $usuario_like)
    {
        $this->db->query('CALL sp_obtener_publicaciones(
            :p_vista, 
            :p_mundial_id, 
            :p_publicacion_id, 
            :p_usuario_id, 
            :p_ordenar_por,
            :p_categorias_json,
            :p_usuario_like
        )');

        $this->db->bind(':p_vista', $vista);
        $this->db->bind(':p_mundial_id', $mundial_id);
        $this->db->bind(':p_publicacion_id', $publicacion_id);
        $this->db->bind(':p_usuario_id', $usuario_id);
        $this->db->bind(':p_ordenar_por', $ordenar_por);
        $this->db->bind(':p_categorias_json', $categorias_json);
        $this->db->bind(':p_usuario_like', $usuario_like);

        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if ($resultado === false) {
            return (object) [
                'exito' => false,
                'mensaje' => 'Error en la base de datos: ' . $this->db->getError()
            ];
        }

        return $resultado;
    }

    public function rechazarPublicacion($publicacion_id)
    {
        $this->db->query('CALL sp_rechazar_publicacion(:p_publicacion_id)');

        $this->db->bind(':p_publicacion_id', $publicacion_id);

        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if (!$resultado || !$resultado->exito) {
            return (object) ['exito' => false, 'mensaje' => 'La ejecución del SP de rechazo de publicacion falló: ' . $this->db->getError()];
        }

        return $resultado;
    }

    public function aprobarPublicacion($publicacion_id)
    {
        $this->db->query('CALL sp_aprobar_publicacion(:p_publicacion_id)');

        $this->db->bind(':p_publicacion_id', $publicacion_id);

        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if (!$resultado || !$resultado->exito) {
            return (object) ['exito' => false, 'mensaje' => 'La ejecución del SP de aprobación de publicacion falló: ' . $this->db->getError()];
        }

        return $resultado;
    }


    public function buscarPublicacion($texto, $categoria, $anio, $sede, $usuario, $ordenar_por, $usuario_like)
    {
        $this->db->query('CALL sp_buscar_publicaciones_general(:texto, :categoria, :anio, :sede, :usuario, :ordenar_por, :usuario_like)');
        $this->db->bind(':texto', $texto);
        $this->db->bind(':categoria', $categoria);
        $this->db->bind(':anio', $anio);
        $this->db->bind(':sede', $sede);
        $this->db->bind(':usuario', $usuario, PDO::PARAM_BOOL);
        $this->db->bind(':ordenar_por', $ordenar_por);
        $this->db->bind(':usuario_like', $usuario_like, PDO::PARAM_INT);

        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if (!$resultado || !$resultado->exito) {
            return (object) ['exito' => false, 'mensaje' => 'La ejecución del SP de busqueda de publicacion falló: ' . $resultado->mensaje];
        }

        return $resultado;
    }

    public function togglePublicacionReaccion($publicacion_id, $usuario_id)
    {
        $this->db->query('CALL sp_toggle_publicacion_reaccion(:p_publicacion_id, :p_usuario_id)');

        $this->db->bind(':p_publicacion_id', $publicacion_id);
        $this->db->bind(':p_usuario_id', $usuario_id);

        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if (!$resultado || !$resultado->exito) {
            return (object) ['exito' => false, 'mensaje' => 'Fallo en el SP de toggle: ' . $this->db->getError()];
        }

        return $resultado;
    }

    public function obtenerUsuariosConLikes($publicacion_id)
    {
        $this->db->query('CALL sp_obtener_usuarios_con_likes(:p_publicacion_id)');
        $this->db->bind(':p_publicacion_id', $publicacion_id);
        $resultado = $this->db->registro();
        $this->db->closeCursor();
        return $resultado;
    }


}
?>