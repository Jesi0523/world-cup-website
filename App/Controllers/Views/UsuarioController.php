<?php
namespace App\Controllers\Views;
use App\Controllers\Controller;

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
        $resultado_sp = $this->usuarioModel->obtenerPerfilPorId($_SESSION['usuario_id'], 'completo'); 

        if ($resultado_sp && $resultado_sp->exito) {
            $datos_usuario = json_decode(json: $resultado_sp->datos);
            $this->vista('Usuario/Cuenta', ['usuario' => $datos_usuario]);
            return;
        } else {
            header('Location: ' . $this->config['app']['base_url'] . '/');
            exit();
        }
    }

     /**
     * accion para la pagina de perfil
     */
    public function perfil()
    {    
        $resultado_sp = $this->usuarioModel->obtenerPerfilPorId($_SESSION['usuario_id'], 'simple'); 

        if ($resultado_sp && $resultado_sp->exito) {
            $datos_usuario = json_decode($resultado_sp->datos);
            $this->vista('Usuario/Perfil', ['usuario' => $datos_usuario]);
            return;
        } else {
            header('Location: ' . $this->config['app']['base_url'] . '/');
            exit();
        }
    }

}
?>