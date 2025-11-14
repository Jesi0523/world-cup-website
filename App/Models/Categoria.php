<?php
namespace App\Models;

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
        $this->db->query("CALL sp_obtener_categorias()");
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

    public function crearCategoria($nombre)
    {
        $this->db->query("CALL sp_crear_categoria(:nombre)");
        $this->db->bind(":nombre", $nombre);
        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if ($resultado === false)
            return (object) [
                'exito' => false,
                'mensaje' => 'La ejecucion del SP de creacion de categorias falló'
            ];

        return $resultado;
    }

    public function renombrarCategoria($id, $nombre)
    {
        $this->db->query('CALL sp_renombrar_categoria(:id, :nombre)');
        $this->db->bind(':id', $id);
        $this->db->bind(':nombre', $nombre);
        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if ($resultado === false) {
            return (object) [
                'exito' => false,
                'mensaje' => 'La ejecucion del SP de renombrar categoria falló.'
            ];
        }

        return $resultado;
    }

    public function desactivarCategoria($id)
    {
        $this->db->query('CALL sp_desactivar_categoria(:id)');
        $this->db->bind(':id', $id);
        $resultado = $this->db->registro();
        $this->db->closeCursor();

        if ($resultado === false) {
            return (object) [
                'exito' => false,
                'mensaje' => 'Error en el SP de desactivar usuario'
            ];
        }

        return $resultado;
    }

}
?>