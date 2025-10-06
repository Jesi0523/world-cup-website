<?php
namespace App\Controllers;

class PublicacionController extends Controller 
{
    private $publicacionModel;
    public function __construct()
    {
        $this->publicacionModel = $this->modelo('Publicacion');
    }
    public function busqueda()
    {
        $this->vista('Publicaciones/Busqueda');
    }
    public function publicaciones()
    {
        $this->vista('Publicaciones/Publicaciones');
    }
    public function publicacion()
    {
        $this->vista('Publicaciones/Publicacion');
    }
}
?>