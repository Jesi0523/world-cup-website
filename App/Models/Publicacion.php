<?php
namespace App\Models;
use PDO;
use PDOException;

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
    public function obtenerPublicaciones($vista, $mundial_id, $publicacion_id, $usuario_id, $ordenar_por, $categorias_json, $usuario_like, $limit, $offset)
    {
        $this->db->query('CALL sp_obtener_publicaciones(
            :p_vista, 
            :p_mundial_id, 
            :p_publicacion_id, 
            :p_usuario_id, 
            :p_ordenar_por,
            :p_categorias_json,
            :p_usuario_like,
            :p_limit,
            :p_offset
        )');

        $this->db->bind(':p_vista', $vista);
        $this->db->bind(':p_mundial_id', $mundial_id);
        $this->db->bind(':p_publicacion_id', $publicacion_id);
        $this->db->bind(':p_usuario_id', $usuario_id);
        $this->db->bind(':p_ordenar_por', $ordenar_por);
        $this->db->bind(':p_categorias_json', $categorias_json);
        $this->db->bind(':p_usuario_like', $usuario_like);
        $this->db->bind(':p_limit', $limit);
        $this->db->bind(':p_offset', $offset);

        $this->db->closeCursor();
        $resultado = $this->db->registro();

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


    public function buscarPublicacion($texto, $categoria, $anio, $sede, $usuario, $ordenar_por, $usuario_like, $limit, $offset)
    {
        $this->db->query('CALL sp_buscar_publicaciones_general(:texto, :categoria, :anio, :sede, :usuario, :ordenar_por, :usuario_like, :p_limit, :p_offset)');
        $this->db->bind(':texto', $texto);
        $this->db->bind(':categoria', $categoria);
        $this->db->bind(':anio', $anio);
        $this->db->bind(':sede', $sede);
        $this->db->bind(':usuario', $usuario, PDO::PARAM_BOOL);
        $this->db->bind(':ordenar_por', $ordenar_por);
        $this->db->bind(':usuario_like', $usuario_like, PDO::PARAM_INT);
        $this->db->bind(':p_limit', $limit);
        $this->db->bind(':p_offset', $offset);

        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if (!$resultado || !$resultado->exito) {
            return (object) ['exito' => false, 'mensaje' => 'La ejecución del SP de busqueda de publicacion falló: ' . $resultado->mensaje];
        }

        return $resultado;
    }

    public function actualizarPublicacion(array $data, array $multimedia_array)
    {
        $multimedias_json = json_encode($multimedia_array);
        $categorias = $data['categorias'] ?? [];
        $categorias_json = json_encode($categorias);

        try {
            $sql = 'CALL sp_actualizar_publicacion(:id, :usuario, :mundial, :seleccion, :titulo, :descripcion, :multimedia_json, :categorias_json)';

            $this->db->query($sql);

            $this->db->bind(':id', $data['publicacion_id'], PDO::PARAM_INT);
            $this->db->bind(':usuario', $data['usuario_id'], PDO::PARAM_INT);
            $this->db->bind(':mundial', $data['mundial_id'], PDO::PARAM_INT);
            $this->db->bind(':seleccion', $data['seleccion_id'], PDO::PARAM_INT);
            $this->db->bind(':titulo', $data['titulo'], PDO::PARAM_STR);
            $this->db->bind(':descripcion', $data['descripcion'], PDO::PARAM_STR);
            $this->db->bind(':multimedia_json', $multimedias_json, PDO::PARAM_STR);
            $this->db->bind(':categorias_json', $categorias_json, PDO::PARAM_STR);

            $resultado = $this->db->registro();
            $this->db->closeCursor();

            if (!$resultado || !($resultado->exito ?? false)) {
                return (object) [
                    'exito' => false,
                    'mensaje' => 'La edición de la publicación falló en el SP: ' . ($resultado->mensaje ?? 'Error desconocido')
                ];
            }

            return $resultado;

        } catch (PDOException $e) {
            return (object) [
                'exito' => false,
                'mensaje' => 'Error crítico en el modelo al editar: ' . $e->getMessage()
            ];
        }
    }


}
?>