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

}
?>