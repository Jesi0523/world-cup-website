<?php

namespace App\Controllers\Api;

/**
 * Class PaisApi
 * API de paises
 */

class PaisController extends Controller
{
    private $paisModel;
    public function __construct(array $config){
        parent::__construct($config);
        $this->paisModel = $this->modelo('Pais');
    }   

    public function obtenerTodos()
    {        
        $paises = $this->paisModel->obtenerPaises();
        
        if ($paises) {
            http_response_code(200); 
            echo json_encode($paises);
        } else {
            http_response_code(404); 
            echo json_encode(['mensaje' => 'No se encontraron países']);
        }
    }
}

?>