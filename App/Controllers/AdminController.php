<?php
namespace App\Controllers;

/**
 * Class AdminController
 * se encarga de manejar toda la logica relacionada con el administrador
 */

class AdminController extends Controller 
{
    private $categoriaModel;
    private $mundialModel;

    /**
     * configuracion inicial y cargar los modelos que se usaran (creo q al menos esos, pero igual era una prueba lol)
     * @param array $config el array de configuracion que se le pasa desde el Dispatcher
     */

    // NOTA: dentro de las acciones se obtendran los ddatos reales del modelo
    // $mundiales = $this->mundialModel->obtenerTodos(); de q asi se haria, pero con categorias y los otros modelos
    // se le pasaria los datos que la vista necesita para mostrar
    // $this->vista('Mundiales/Index', ['mundiales' => $mundiales]); algo asi

    public function __construct(array $config) {
        parent::__construct($config);
        $this->categoriaModel = $this->modelo('Categoria');
        $this->mundialModel = $this->modelo('Mundial');
    }

    /**
     * accion (creo q asi se llaman, de q, los metodos en los controladores) para la pagina de gestion de categorias.
     * categorias se encarga de mostrar la vista principal de las categorias
     */   
    public function categorias()
    {
        $this->vista('Admin/Categorias');
    }

    /**
     * accion (creo q asi se llaman, de q, los metodos en los controladores) para la pagina de gestion de mundiales.
     * mundiales se encarga de mostrar la vista para la gestion de los mundiales
     */   
    public function mundiales()
    {
        $this->vista('Admin/Mundiales');
    }

    /**
     * accion (creo q asi se llaman, de q, los metodos en los controladores) para la pagina de gestion de solicitudes.
     * solicitudes se encarga de mostrar la vista principal de las solicitudes
     */   
    public function solicitudes()
    {
        $this->vista('Admin/Solicitudes');
    }


}
?>