<?php
namespace App\Models;
use PDO;
use PDOException;

/**
 * Class Usuario
 * modelo para la tabla usuario
 * hereda la conexion a la base de datos desde la clase Model
 * contendra todos los metodos para interactuar con la tabla de usuarios
 * obtener, registrar, actualizar, etc
 */
class Usuario extends Model
{

    public function registrarUsuario($datos, $avatar){
        try {
            $this->db->query("Call sp_registrar_usuario
            (:p_pais_nacimiento_id, :p_nacionalidad_id, :p_avatar, 
            :p_nombre, :p_apellido_paterno, :p_apellido_materno, :p_email, 
            :p_contrasena, :p_genero, :p_fecha_nacimiento)");

            $this->db->bind(':p_pais_nacimiento_id', $datos['pais_nacimiento_id'], PDO::PARAM_INT);
            $this->db->bind(':p_nacionalidad_id',  $datos['nacionalidad_id'], PDO::PARAM_INT);
            $this->db->bind(':p_avatar',            $avatar, PDO::PARAM_LOB); 
            $this->db->bind(':p_nombre',            $datos['nombre'], PDO::PARAM_STR);
            $this->db->bind(':p_apellido_paterno',  $datos['apellido_paterno'], PDO::PARAM_STR);
            $this->db->bind(':p_apellido_materno',  $datos['apellido_materno'], PDO::PARAM_STR);
            $this->db->bind(':p_email',             $datos['email'], PDO::PARAM_STR); 
            $this->db->bind(':p_contrasena',        $datos['contrasena'], PDO::PARAM_STR);
            $this->db->bind(':p_genero',            $datos['genero'], PDO::PARAM_STR);
            $this->db->bind(':p_fecha_nacimiento',  $datos['fecha_nacimiento'], PDO::PARAM_STR);

            $resultado = $this->db->registro();

            if (!$resultado) {
                return (object)['exito' => false, 'mensaje' => 'La ejecución del SP de registro falló.'];
            }
            
            // resultado del SP
            return $resultado; 

        } catch (PDOException $e) {
            return (object)[
                'exito' => false, 
                'mensaje' => 'Error de base de datos (registrar): ' . $e->getMessage()
            ];
        }
    }

    public function obtenerDatosLogin(string $email)
    {
        try {
            $this->db->query("CALL sp_auth_login(:p_email)");
            $this->db->bind(':p_email', $email);
            
            $resultado = $this->db->registro();

            if (!$resultado) {
                return (object)['exito' => false, 'mensaje' => 'La ejecución del SP de login falló.'];
            }

            return $resultado;

        } catch (PDOException $e) {
            return (object)[
                'exito' => false, 
                'mensaje' => 'Error de base de datos (login): ' . $e->getMessage()
            ];
        }
    }

    public function obtenerAvatarPorId(int $id)
    {
        try {
            $this->db->query(sql: "CALL sp_obtener_avatar_usuario(:id)");
            $this->db->bind(':id', $id, PDO::PARAM_INT);
            $resultado = $this->db->registro();
            
            if (!$resultado) {
                return (object)['exito' => false, 'mensaje' => 'No se pudo obtener el avatar.'];
            }
            
            return $resultado; 

        } catch (PDOException $e) {
            return (object)[
                'exito' => false, 
                'mensaje' => 'Error de base de datos (avatar): ' . $e->getMessage()
            ];
        }
    }

    public function obtenerPerfilPorId(int $id, string $tipoVista)
    {
        try {
            $this->db->query(sql: "CALL sp_obtener_usuario_por_id(:id, :tipoVista)");
            $this->db->bind(':id', $id, PDO::PARAM_INT);
            $this->db->bind(':tipoVista', $tipoVista, PDO::PARAM_STR);

            $resultado = $this->db->registro();

            if (!$resultado) {
                return (object)['exito' => false, 'mensaje' => 'No se pudo obtener el perfil.'];
            }
            return $resultado;

        } catch (PDOException $e) {
            return (object)[
                'exito' => false, 
                'mensaje' => 'Error de base de datos (perfil): ' . $e->getMessage()
            ];
        }
    }

    protected function obtenerHashPorId(int $id)
    {
        try {
            $this->db->query("CALL sp_obtener_usuario_por_id(:id, 'contrasena')");
            $this->db->bind(':id', $id);
            
            $resultado_sp = $this->db->registro();

            if ($resultado_sp && $resultado_sp->exito) {
                $datos = json_decode($resultado_sp->datos);
                return $datos->contrasena;
            }

            return false; 
        } catch (PDOException $e) {
            return false;
        }
    }

    public function actualizarUsuario(array $datos) {

        $nuevoHash = null;
        
        if (isset($datos['contrasena_actual']) && !empty($datos['contrasena_actual'])) {
            $hashGuardado = $this->obtenerHashPorId($datos['usuario_id']); 
            
            if (!$hashGuardado || !password_verify($datos['contrasena_actual'], $hashGuardado)) {
                return (object)[
                    'exito' => false,
                    'mensaje' => 'La contraseña actual es incorrecta.'
                ];
            }
            
            // contraseña  correcta, nuevo hash
            $nuevoHash = password_hash($datos['contrasena_nueva'], PASSWORD_DEFAULT);
        }
        
        try {
            $this->db->query("CALL sp_actualizar_usuario(
                :p_usuario_id, :p_pais_nacimiento_id, :p_nacionalidad_id,
                :p_avatar, :p_nombre, :p_apellido_paterno, :p_apellido_materno,
                :p_email, :p_genero, :p_fecha_nacimiento, :p_nueva_contrasena_hash
            )");

            // Binds
            $this->db->bind(':p_usuario_id', $datos['usuario_id']);
            $this->db->bind(':p_pais_nacimiento_id', $datos['pais_nacimiento_id'] ?? null);
            $this->db->bind(':p_nacionalidad_id', $datos['nacionalidad_id'] ?? null);
            $this->db->bind(':p_nombre', $datos['nombre'] ?? null);
            $this->db->bind(':p_apellido_paterno', $datos['apellido_paterno'] ?? null);
            $this->db->bind(':p_apellido_materno', $datos['apellido_materno'] ?? null);
            $this->db->bind(':p_email', $datos['email'] ?? null);
            $this->db->bind(':p_genero', $datos['genero'] ?? null);
            $this->db->bind(':p_fecha_nacimiento', $datos['fecha_nacimiento'] ?? null);
            $this->db->bind(':p_nueva_contrasena_hash', $nuevoHash);
            $this->db->bind(':p_avatar', $datos['avatar'] ?? null, PDO::PARAM_LOB);

            $resultado = $this->db->registro();

            if (!$resultado) {
                return (object)['exito' => false, 'mensaje' => 'La ejecución del SP de actualización falló.'];
            }
            
            return $resultado;

        } catch (PDOException $e) {
            return (object)[
                'exito' => false,
                'mensaje' => 'Error de base de datos (actualizar): ' . $e->getMessage()
            ];
        }
    }

    public function desactivarUsuario(int $id)
    {
        try {
            $this->db->query("CALL sp_desactivar_usuario(:id)");
            $this->db->bind(':id', $id);
            $resultado = $this->db->registro();
            
            if (!$resultado) {
                return (object)['exito' => false, 'mensaje' => 'No se pudo desactivar el usuario.'];
            }
            return $resultado;

        } catch (PDOException $e) {
            return (object)[
                'exito' => false, 
                'mensaje' => 'Error de base de datos (desactivar): ' . $e->getMessage()
            ];
        }
    }

}
?>