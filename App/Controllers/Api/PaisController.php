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
        if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
            http_response_code(405); // Method Not Allowed
            echo json_encode(['error' => 'Este endpoint solo acepta peticiones GET.']);
        return;
        }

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