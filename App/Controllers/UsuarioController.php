<?php
namespace App\Controllers;

/**
 * Class UsuarioController
 * se encarga de manejar toda la logica relacionada con la visualizacion de los usuarios
 */

class UsuarioController extends Controller 
{
    private $usuarioModel;
    public function __construct(array $config) {
        parent::__construct($config);
        $this->usuarioModel = $this->modelo('Usuario');
    }

    /**
     * accion para la pagina de login
     */

    // NOTA: dentro de las acciones se obtendran los ddatos reales del modelo
    // $publicaciones = $this->publicacionModel->obtenerTodos();
    // se le pasaria los datos que la vista necesita para mostrar
    // $this->vista('Publicaciones/Index', ['publicaciones' => $publicaciones]); algo asi

    public function login()
    {
        $this->vista('Usuario/Login');
    }

    /**
     * accion para la pagina de signup
     */
    public function signup()
    {        
        $this->vista('Usuario/Signup');
    }

    /**
     * accion para la pagina de crear usuario
     */
    public function crear()
    {        
        $this->vista('Usuario/Crear');
    }

    /**
     * accion para la pagina de cuenta
     */
    public function cuenta()
    {        
        $this->vista('Usuario/Cuenta');
    }

     /**
     * accion para la pagina de perfil
     */
    public function perfil()
    {        
        $this->vista('Usuario/Perfil');
    }

}
?>