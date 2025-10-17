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
        try {
            // se le pide al modelo q obtenga los paises
            $resultado = $this->paisModel->obtenerPaises();

            // se comprueba si el modelo devolvio una respuesta valida
            if (!$resultado || empty($resultado)) {
                $this->responderJson(500, [
                    'success' => false,
                    'mensaje' => 'error: no se recibio una respuesta valida de la base de datos',
                    'datos'   => null
                ]);
            }
            $row = $resultado[0];
            
            // pq la base de datos devuelve un string json en el campo datos
            if (is_string($row->datos)) {
                $row->datos = json_decode($row->datos);
                // se comprueba si hubo un error durante la conversion del json
                if (json_last_error() !== JSON_ERROR_NONE) {
                    // si hubo un error, se lanza una excepcion para que la capture el catch
                    throw new \Exception('error al decodificar los datos json de la base de datos');
                }
            }
            if ($row->exito) {
                $this->responderJson(200, [
                    'exito' => true,
                    'mensaje' => $row->mensaje,
                    'datos'   => $row->datos
                ]);
            } else {
                $this->responderJson(500, [
                    'exito' => false,
                    'mensaje' => $row->mensaje,
                    'datos'   => null
                ]);
            }
        } catch (\Throwable $e) {
            $this->responderJson(500, [
                'exito'     => false,
                'mensaje'     => 'ocurrio un error inesperado en el servidor',
                'error_debug' => $e->getMessage(),
                'datos'       => null
            ]);
        }
    }
}

?>