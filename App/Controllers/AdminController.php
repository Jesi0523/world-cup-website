<?php
namespace App\Controllers;

class AdminController extends Controller 
{
    private $categoriaModel;
    private $mundialModel;
    public function __construct()
    {
        $this->categoriaModel = $this->modelo('Categoria');
        $this->mundialModel = $this->modelo('Mundial');
    }
    public function categorias()
    {
        $this->vista('Admin/Categorias');
    }
    public function mundiales()
    {
        $this->vista('Admin/Mundiales');
    }
    public function solicitudes()
    {
        $this->vista('Admin/Solicitudes');
    }


}
?>