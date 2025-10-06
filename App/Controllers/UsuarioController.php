<?php
namespace App\Controllers;
// Se importa el Modelo, que sí está en otro namespace
use App\Models\Usuario;
class UsuarioController extends Controller 
{
    private $usuarioModel;
    public function __construct()
    {
        $this->usuarioModel = $this->modelo('Usuario');
    }
    public function login()
    {
        $this->vista('Usuario/Login');
    }

    public function signup()
    {        
        $this->vista('Usuario/Signup');
    }
    public function crear()
    {        
        $this->vista('Usuario/Crear');
    }
    public function cuenta()
    {        
        $this->vista('Usuario/Cuenta');
    }
    public function perfil()
    {        
        $this->vista('Usuario/Perfil');
    }

    // ... otros métodos ...
}
?>