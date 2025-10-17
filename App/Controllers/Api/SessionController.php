<?php
namespace App\Controllers\Api;

/*
* Para la navegacion, verificar si el usuario esta logueado o no
*
*/
class SessionController extends Controller
{
    public function __construct(array $config)
    {
        parent::__construct($config);
    }
    public function status()
    {
        if (isset($_SESSION['usuario_id'])) {
            $payload = [
                'success' => true,
                'data'    => [
                    'logueado' => true,
                    'usuario'  => [
                        'id'     => $_SESSION['usuario_id'],
                        'nombre' => $_SESSION['usuario_nombre'],
                        'rol'    => $_SESSION['usuario_rol']
                    ]
                ]
            ];
            
            $this->responderJson(200, $payload);
        } else {
           $payload = [
                'success' => true,
                'data'    => [
                    'logueado' => false
                ]
            ];
            
            $this->responderJson(200, $payload);
        }
    }
}