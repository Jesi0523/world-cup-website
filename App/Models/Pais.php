<?php
namespace App\Models;

Class Pais extends Model{
    private $paisModel;

    public function obtenerPaises(){
        $this->db->query("Call sp_obtener_paises()");
        return $this->db->registros();
    }

}

?>