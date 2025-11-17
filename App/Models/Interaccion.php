<?php
namespace App\Models;
use PDO;

class Interaccion extends Model
{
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

    public function crearComentario($publicacion_id, $usuario_id, $padre_id, $descripcion_id)
    {
        $this->db->query('CALL sp_crear_comentario(:publicacion_id, :usuario_id, :padre_id, :descripcion_id)');
        $this->db->bind(':publicacion_id', $publicacion_id);
        $this->db->bind(':usuario_id', $usuario_id);
        $this->db->bind(':padre_id', $padre_id);
        $this->db->bind(':descripcion_id', $descripcion_id);
        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if (!$resultado || !$resultado->exito) {
            return (object) ['exito' => false, 'mensaje' => 'Fallo en el SP de crear comentarios: ' . $resultado->mensaje];
        }

        return $resultado;

    }

}