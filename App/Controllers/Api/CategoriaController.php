<?php
namespace App\Controllers\Api;

/**
 * Class CategoriaController
 * API de categorias
 */

class CategoriaController extends Controller{

    private $modelCategoria;

    public function __construct(array $config){
        parent::__construct($config);
        $this->modelCategoria = $this->modelo('Categoria');
    }

    public function obtenerCategorias(){
        $resultado = $this->modelCategoria->obtenerCategorias(); 

        if($resultado && $resultado->exito){
            $data = json_decode($resultado->datos);
            $this->responderJson(200, ['exito' => true, 'datos' => $data]);
        } else {
            $this->responderJson(200, ['exito' => false, 'mensaje' => $resultado->mensaje]);
        }
    }

}