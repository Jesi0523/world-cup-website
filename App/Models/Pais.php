<?php
namespace App\Models;
USE PDOException;
USE PDO;
Class Pais extends Model{
    private $paisModel;

    /**
     * DE LA VERSION 1 - BASE DE DATOS CON SEEDING
     * @return object
     */
    public function obtenerPaises(){
        $this->db->query("Call sp_obtener_paises()");
        return $this->db->registro();
    }


    /* V2 */
    public function obtenerCrearPais($codigo, $nombre_pais){
        try {
            $this->db->query("Call sp_obtener_crear_pais(:nombre_pais, :codigo)");
            $this->db->bind(':nombre_pais', $nombre_pais, PDO::PARAM_STR);
            $this->db->bind(':codigo', $codigo, PDO::PARAM_STR);

            $resultado = $this->db->registro();
            $this->db->closeCursor();
            
            if (!$resultado) {
                return (object)['exito' => false, 'mensaje' => 'No se pudo obtener el país.'];
            }
            
            return $resultado; 

        } catch(PDOException $e) {
            return (object)[
                'exito' => false, 
                'mensaje' => 'Error de base de datos obtenerCrearPais: ' . $e->getMessage()
            ];
        }
       
    }

    public function obtenerCrearCiudad($id_pais, $nombre_ciudad){
        try{
            $this->db->query("CALL sp_obtener_crear_ciudad(:id_pais, :nombre_ciudad)");
            $this->db->bind(':id_pais', $id_pais);
            $this->db->bind(':nombre_ciudad', $nombre_ciudad);
            
            $resutlado = $this->db->registro();
            $this->db->closeCursor();

            if(!$resutlado){
                return (object) ['exito' => false, 'mensaje' => 'No se pudo obtener la cidudad'];
            }

            return $resutlado;

        } 
        catch(PDOException $e){
            return (object) [
                'exito' => false,
                'mensaje' => 'Error de base de datos SP obtenerCrearCiudad: '. $e->getMessage()
            ];
        }
    }

    public function obtenerCrearEstadio($id_api_externa, $ciudad_id, $nombre_estadio){
        try{
            $this->db->query("CALL sp_obtener_crear_estadio(:id_api_externa, :ciudad_id, :nombre_estadio)");
            $this->db->bind(':id_api_externa', $id_api_externa);
            $this->db->bind(':ciudad_id', $ciudad_id);
            $this->db->bind(':nombre_estadio', $nombre_estadio);

            $resultado = $this->db->registro();
            $this->db->closeCursor();

            if(!$resultado){
                return(object)[
                    'exito' => false,
                    'mensaje' => 'No se pudo obtener el estadio'
                ];
            }

            return $resultado;

        } catch(PDOException $e){
            return(object)[
                'exito' => false,
                'mensaje' => 'Error en la base de datos SP obtenerCrearEstadio'.$e->getMessage()
            ];
        }
    }

}

?>