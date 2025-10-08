<?php
namespace App\Models;
use PDO;

/**
 * Class Usuario
 * modelo para la tabla usuario
 * hereda la conexion a la base de datos desde la clase Model
 * contendra todos los metodos para interactuar con la tabla de usuarios
 * obtener, registrar, actualizar, etc
 */
class Usuario extends Model
{
    private $usuarioModel;

    public function registrarUsuario($datos, $avatar){
        $this->db->query("Call sp_registrar_usuario
        (:p_pais_nacimiento_id, :p_nacionalidad_id, :p_avatar, 
        :p_nombre, :p_apellido_paterno, :p_apellido_materno, :p_email, 
        :p_contrasena, :p_genero, :p_fecha_nacimiento)");

        //vinculamos cada variable
        $this->db->bind(':p_pais_nacimiento_id', $datos['pais'], PDO::PARAM_INT);
        $this->db->bind(':p_nacionalidad_id', $datos['nacionalidad'], PDO::PARAM_INT);
        $this->db->bind(':p_avatar', $avatar, PDO::PARAM_LOB); //blob
        $this->db->bind(':p_nombre', $datos['nombre'], PDO::PARAM_STR);
        $this->db->bind(':p_apellido_paterno', $datos['apellido-paterno'], PDO::PARAM_STR);
        $this->db->bind(':p_apellido_materno', $datos['apellido-materno'], PDO::PARAM_STR);
        $this->db->bind(':p_email', $datos['correo'], PDO::PARAM_STR);
        $this->db->bind(':p_contrasena', $datos['contrasena'], PDO::PARAM_STR);
        $this->db->bind(':p_genero', $datos['genero'], PDO::PARAM_STR);
        $this->db->bind(':p_fecha_nacimiento', $datos['nacimiento'], PDO::PARAM_STR);

        if($this->db->execute()){
            return true;
        } else {
            return false;
        }
    }

    public function emailExiste($email){
        $this->db->query("Call sp_verificar_email_existente(:email)");
        $this->db->bind(':email', $email, PDO::PARAM_STR);
        $resutlado = $this->db->registro();
        return $resutlado !== false; // devuelve 1 si existe, se hace esa comparacion para que devuelva booleanos
    }
}
?>