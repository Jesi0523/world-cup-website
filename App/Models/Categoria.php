<?php
namespace App\Models;
use PDOException;

/**
 * Class Categoria
 * modelo para la tabla categoria
 * hereda la conexion a la base de datos desde la clase Model
 * contendra todos los metodos para interactuar con la tabla de categorias
 * obtener, registrar, actualizar, etc
 */

class Categoria extends Model
{
    public function obtenerCategorias()
    {
        try {
            $this->db->query("CALL sp_obtener_categorias()");
            $resultado = $this->db->registro();
            $this->db->closeCursor();

            if (!$resultado) {
                return (object) ['exito' => false, 'mensaje' => 'La ejecución del SP de obtener categorias falló.'];
            }

            return $resultado;

        } catch (PDOException $e) {
            return (object) [
                'exito' => false,
                'mensaje' => 'Error en el SP de obtener categorias: ' . $e->getMessage()
            ];
        }
    }

    public function crearCategoria($nombre)
    {
        try {
            $this->db->query("CALL sp_crear_categoria(:nombre)");
            $this->db->bind(":nombre", $nombre);
            $resultado = $this->db->registro();
            $this->db->closeCursor();

            if (!$resultado)
                return (object) [
                    'exito' => false,
                    'mensaje' => 'La ejecucion del SP de creacion de categorias falló'
                ];

            return $resultado;

        } catch (PDOException $e) {
            return (object) [
                'exito' => false,
                'mensaje' => 'Error en el SP de crear categoria' . $e->getMessage()
            ];
        }
    }

    public function renombrarCategoria($id, $nombre)
    {
        try {
            $this->db->query('CALL sp_renombrar_categoria(:id, :nombre)');
            $this->db->bind(':id', $id);
            $this->db->bind(':nombre', $nombre);
            $resultado = $this->db->registro();
            $this->db->closeCursor();

            if (!$resultado) {
                return (object) [
                    'exito' => false,
                    'mensaje' => 'La ejecucion del SP de renombrar categoria falló.'
                ];
            }

            return $resultado;

        } catch (PDOException $e) {
            return (object) [
                'exito' => false,
                'mensaje' => 'Error en el SP de crear categoria' . $e->getMessage()
            ];
        }

    }

    public function desactivarCategoria($id)
    {
        try {

            $this->db->query('CALL sp_desactivar_categoria(:id)');
            $this->db->bind(':id', $id);
            $resultado = $this->db->registro();
            $this->db->closeCursor();

            if (!$resultado) {
                return (object) [
                    'exito' => false,
                    'mensaje' => 'Error en el SP de desactivar usuario'
                ];
            }

            return $resultado;

        } catch (PDOException $e) {
            return (object) [
                'exito' => false,
                'mensaje' => 'Error en el SP de desactivar categoria' . $e->getMessage()
            ];
        }
    }

}
?>