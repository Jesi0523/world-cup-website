<?php
namespace App\Models;
use PDO;

class Usuario extends Model
{
    public function obtenerTodos()
    {
        $statement = $this->db->query("SELECT usuario_id, nombre, email, rol FROM usuario");
        return $statement->fetchAll(PDO::FETCH_OBJ);
    }
}
?>