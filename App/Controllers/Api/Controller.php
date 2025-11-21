<?php
namespace App\Controllers\Api;
use App\Controllers\Controller as ControllerPrincipal;

class Controller extends ControllerPrincipal {

    protected $config;
    public function __construct(array $config){
        parent::__construct($config);
        header('Content-Type: application/json'); // Establece el encabezado para todas las respuestas JSON
    }

    /**
     * Envía una respuesta JSON estandarizada.
     *
     * @param int   $codigoHttp codigo de estado HTTP (200, 400, 404)
     * @param array $payload    los datos a enviar en el cuerpo JSON
     */
    protected function responderJson(int $codigoHttp, array $payload)
    {
        header('Content-Type: application/json'); // Establece el encabezado para todas las respuestas JSON
        http_response_code($codigoHttp);
        echo json_encode($payload);
        exit(); 
    }

}

?>