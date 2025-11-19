<?php
namespace App\Controllers\Api;

/**
 * Class CategoriaController
 * API de categorias
 */

class CategoriaController extends Controller
{

    private $modelCategoria;

    public function __construct(array $config)
    {
        parent::__construct($config);
        $this->modelCategoria = $this->modelo('Categoria');
    }

    /**
     * Summary of obtenerCategorias
     * @return void
     */
    public function obtenerCategorias()
    {
        $resultado = $this->modelCategoria->obtenerCategorias();

        if ($resultado && $resultado->exito) {
            $data = json_decode($resultado->datos);
            $this->responderJson(200, [ // 200 = OK
                'exito' => true,
                'datos' => $data
            ]);
        } else {
            $this->responderJson(500, [ // 500 = Internal Server Error
                'exito' => false,
                'mensaje' => $resultado->mensaje
            ]);
        }
    }

    public function crearCategoria()
    {
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);

        if ($data === null || !isset($data['nombre'])) {
            return $this->responderJson(400, [ // 400 = Bad Request
                'exito' => false,
                'mensaje' => 'Datos incompletos o JSON inválido.'
            ]);
        }

        $resultado = $this->modelCategoria->crearCategoria($data['nombre']);

        if ($resultado && $resultado->exito) {
            return $this->responderJson(201, [ // 201 = Created
                'exito' => true,
                'mensaje' => $resultado->mensaje
            ]);
        }

        if (strpos($resultado->mensaje, 'Ya existe') !== false) {
            return $this->responderJson(409, [ // 409 = Conflict
                'exito' => false,
                'mensaje' => $resultado->mensaje
            ]);
        }

        return $this->responderJson(500, [ // 500 = Internal Server Error
            'exito' => false,
            'mensaje' => $resultado->mensaje
        ]);
    }

    public function renombrarCategoria()
    {
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);

        if ($data === null || !isset($data['nombre']) || !isset($data['categoria_id'])) {
            return $this->responderJson(400, [ // 400 = Bad Request
                'exito' => false,
                'mensaje' => 'Datos incompletos o JSON invalido'
            ]);
        }

        $resultado = $this->modelCategoria->renombrarCategoria($data['categoria_id'], $data['nombre']);
        if ($resultado && $resultado->exito) {
            return $this->responderJson(200, [ // 200 = OK
                'exito' => true,
                'mensaje' => $resultado->mensaje
            ]);
        }

        if (strpos($resultado->mensaje, 'Ya existe') !== false) {
            return $this->responderJson(409, [ // 409 = Conflict
                'exito' => false,
                'mensaje' => $resultado->mensaje
            ]);
        }

        return $this->responderJson(500, [ // 500 = Internal Server Error
            'exito' => false,
            'mensaje' => $resultado->mensaje
        ]);
    }

    public function desactivarCategoria()
    {
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);

        if ($data === null || !isset($data['categoria_id'])) {
            return $this->responderJson(400, [ // 400 = Bad Request
                'exito' => false,
                'mensaje' => 'Datos incompletos o JSON invalido'
            ]);
        }

        $resultado = $this->modelCategoria->desactivarCategoria($data['categoria_id']);

        if ($resultado && $resultado->exito) {
            return $this->responderJson(200, [ // 200 = OK
                'exito' => true,
                'mensaje' => $resultado->mensaje
            ]);
        }

        if (strpos($resultado->mensaje, 'No se logró desactivar la categoria') !== false) {
            return $this->responderJson(500, [ // 500 = Internal Server Error
                'exito' => false,
                'mensaje' => $resultado->mensaje
            ]);
        }

        return $this->responderJson(409, [ // 409 = Conflict
            'exito' => false,
            'mensaje' => $resultado->mensaje
        ]);

    }

}