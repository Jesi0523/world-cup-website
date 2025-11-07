<?php
namespace App\Models;
use PDO;
use PDOException;

/**
 * Class mundial
 * modelo para la tabla mundial
 * hereda la conexion a la base de datos desde la clase Model
 * contendra todos los metodos para interactuar con la tabla de mundailes
 * obtener, registrar, actualizar, etc
 */

class Mundial extends Model
{
    public function crearMundial($data, $portada, $logo){
        try {
            $this->db->query('CALL sp_crear_mundial(
                :campeon_id, :subcampeon_id, :tercer_lugar_id, :cuarto_lugar_id,
                :titulo, :anio, :descripcion, :lider_goleo,
                :marcador_campeon, :marcador_subcampeon,
                :logo, :logo_mime_type, 
                :portada, :portada_mime_type,
                :mascota, :cantante, :tiempo_extra, 
                :penales_campeon, :penales_subcampeon,
                :muerte_subita
            )');

            $this->db->bind(':campeon_id', $data['campeon_id']);
            $this->db->bind(':subcampeon_id', $data['subcampeon_id']);
            $this->db->bind(':tercer_lugar_id', $data['tercer_lugar_id']);
            $this->db->bind(':cuarto_lugar_id', $data['cuarto_lugar_id']);
            $this->db->bind(':titulo', $data['titulo']);
            $this->db->bind(':anio', $data['anio']);
            $this->db->bind(':descripcion', $data['descripcion']);
            $this->db->bind(':lider_goleo', $data['lider_goleo']);
            $this->db->bind(':marcador_campeon', $data['marcador_campeon']);
            $this->db->bind(':marcador_subcampeon', $data['marcador_subcampeon']);
            $this->db->bind(':mascota', $data['mascota']);
            $this->db->bind(':cantante', $data['cantante']);
            $this->db->bind(':tiempo_extra', $data['tiempo_extra']);
            $this->db->bind(':penales_campeon', $data['penales_campeon']);
            $this->db->bind(':penales_subcampeon', $data['penales_subcampeon']);
            $this->db->bind(':muerte_subita', $data['muerte_subita']);

            $this->db->bind(':logo', $logo, PDO::PARAM_LOB); 
            $this->db->bind(':logo_mime_type', $data['logo_mime_type'], PDO::PARAM_STR);
            $this->db->bind(':portada', $portada, PDO::PARAM_LOB);
            $this->db->bind(':portada_mime_type', $data['portada_mime_type'], PDO::PARAM_STR);

            $resultado = $this->db->registro();
            $this->db->closeCursor();
            
            if (!$resultado) {
                return (object)['exito' => false, 'mensaje' => 'La ejecución del SP de instert de mundial falló.'];
            }
            
            return $resultado;
            
        } catch(PDOException $e){
            return(object)[
                'exito' => false,
                'mensaje' => 'Error en la base de datpos SP crearMundial'.$e->getMessage()
                
            ];
        }
    }

    public function vincularMundialEstadio($mundial_id, $estadio_id){
        $this->db->query('CALL sp_vincular_mundial_estadio(:mundial_id, :estadio_id)');
        $this->db->bind(':mundial_id', $mundial_id);
        $this->db->bind(':estadio_id', $estadio_id);
        $resultado = $this->db->registro();

        if (!$resultado->exito) {
            return (object)['exito' => false, 'mensaje' => 'La ejecución del SP de vinculacion entre mundial y estadio falló.'];
        }

        $this->db->closeCursor();
        return $resultado;
    }

    public function obtenerMundial($vista, $id, $ordenar_por, $filtrar_por){
        try{
            $this->db->query('CALL sp_obtener_mundiales(:vista, :id, :ordenar_por, :p_filtro_pais)');
            $this->db->bind(':vista', $vista);
            $this->db->bind(':id', $id);
            $this->db->bind(':ordenar_por', $ordenar_por);
            $this->db->bind(':p_filtro_pais', $filtrar_por);

            $resultado = $this->db->registro();
            $this->db->closeCursor();

            if (!$resultado) {
                return (object)['exito' => false, 'mensaje' => 'La ejecución del SP de obtener de mundial falló.'];
            }
            
            return $resultado;
            
        } catch(PDOException $e){
            return(object)[
                'exito' => false,
                'mensaje' => 'Error en la base de datos SP traerMundial'.$e->getMessage()
            ];
        }
    }

    public function actualizarMundial(array $data){
        try{
        
            $this->db->query('CALL sp_actualizar_mundial(
                :mundial_id,         
                :campeon_id, :subcampeon_id, :tercer_lugar_id, :cuarto_lugar_id,
                :titulo, :anio, :descripcion, :lider_goleo,
                :marcador_campeon, :marcador_subcampeon,
                :logo, :portada, 
                :logo_mime_type, :portada_mime_type,
                :mascota, :cantante, :tiempo_extra, 
                :penales_campeon, :penales_subcampeon,
                :muerte_subita
            )');

            $this->db->bind(':mundial_id', $data['mundial_id']); 
            
            $this->db->bind(':campeon_id', $data['campeon_id'] ?? null);
            $this->db->bind(':subcampeon_id', $data['subcampeon_id'] ?? null);
            $this->db->bind(':tercer_lugar_id', $data['tercer_lugar_id'] ?? null);
            $this->db->bind(':cuarto_lugar_id', $data['cuarto_lugar_id'] ?? null);
            $this->db->bind(':titulo', $data['titulo'] ?? null);
            $this->db->bind(':anio', $data['anio'] ?? null);
            $this->db->bind(':descripcion', $data['descripcion'] ?? null);
            $this->db->bind(':lider_goleo', $data['lider_goleo'] ?? null);
            $this->db->bind(':marcador_campeon', $data['marcador_campeon'] ?? null);
            $this->db->bind(':marcador_subcampeon', $data['marcador_subcampeon'] ?? null);
            
            $this->db->bind(':mascota', $data['mascota'] ?? null);
            $this->db->bind(':cantante', $data['cantante'] ?? null);
            $this->db->bind(':tiempo_extra', $data['tiempo_extra'] ?? null);
            $this->db->bind(':penales_campeon', $data['penales_campeon'] ?? null, PDO::PARAM_STR);
            $this->db->bind(':penales_subcampeon', $data['penales_subcampeon'] ?? null, PDO::PARAM_STR);
            $this->db->bind(':muerte_subita', $data['muerte_subita'] ?? null);

            $this->db->bind(':logo', $data['logo'] ?? null, PDO::PARAM_LOB); 
            $this->db->bind(':logo_mime_type', $data['logo_mime_type'] ?? null, PDO::PARAM_STR);
            $this->db->bind(':portada', $data['portada'] ?? null, PDO::PARAM_LOB);
            $this->db->bind(':portada_mime_type', $data['portada_mime_type'] ?? null, PDO::PARAM_STR);
            
            $resultado = $this->db->registro();
            $this->db->closeCursor();
            
            if (!$resultado) {
                return (object)['exito' => false, 'mensaje' => 'La ejecución del SP de actualizar mundial falló.'];
            }
            
            return $resultado;

        } catch(PDOException $e){
            return (object)[
                'exito' => false,
                'mensaje' => 'Error en el SP de actualizar mundial'.$e->getMessage()
            ];
        }
    }

    public function desvincularTodosEstadios($mundial_id)
    {
        try {
            $this->db->query('CALL sp_desvincular_estadios(:mundial_id)');
            $this->db->bind(':mundial_id', $mundial_id);
            $this->db->execute();
            $this->db->closeCursor();
            return (object)['exito' => true];
        } catch(PDOException $e){
            return (object)[
                'exito' => false,
                'mensaje' => 'Error al desvincular estadios: ' . $e->getMessage()
            ];
        }
    }

    public function obtenerCategorias(){
        try{
           $this->db->query("CALL sp_obtener_categorias()");
           $resultado = $this->db->execute();
           $this->db->closeCursor();
            
            if(!$resultado){
                return (object)['exito' => false, 'mensaje' => 'La ejecución del SP de obtener categorias falló.'];
            }

            return $resultado;

        } catch(PDOException $e){
            return(object)[
                'exito' => false,
                'mensaje' => 'Error en el SP de obtener categorias: '.$e->getMessage()
            ];
        }
    }


}
?>