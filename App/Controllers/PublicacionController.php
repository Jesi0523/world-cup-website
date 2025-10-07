<?php
namespace App\Controllers;

/**
 * Class PublicacionController
 * se encarga de manejar toda la logica relacionada con la visualizacion de las publicaciones
 */
class PublicacionController extends Controller 
{
    private $publicacionModel;
    public function __construct(array $config) {
        parent::__construct($config);
        $this->publicacionModel = $this->modelo('Publicacion');
    }

    /**
     * accion (creo q asi se llaman, de q, los metodos en los controladores) para la pagina de busqueda
     */

    // NOTA: dentro de las acciones se obtendran los ddatos reales del modelo
    // $publicaciones = $this->publicacionModel->obtenerTodos();
    // se le pasaria los datos que la vista necesita para mostrar
    // $this->vista('Publicaciones/Index', ['publicaciones' => $publicaciones]); algo asi

    public function busqueda()
    {
        $this->vista('Publicaciones/Busqueda');
    }

    /**
     * accion (creo q asi se llaman, de q, los metodos en los controladores) para la pagina de publicaciones
     */

    public function publicaciones()
    {
        $this->vista('Publicaciones/Publicaciones');
    }

    /**
     * accion (creo q asi se llaman, de q, los metodos en los controladores) para la pagina de detalle de la publi
     */
    public function publicacion()
    {
        $this->vista('Publicaciones/Publicacion');
    }
}
?>