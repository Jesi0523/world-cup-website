<?php
namespace App\Controllers\Views;
use App\Controllers\Controller;

/**
 * Class MundialController
 * se encarga de manejar toda la logica relacionada con la visualizacion de los mundiales, como la pagina de inicio.
 */

class MundialController extends Controller 
{
    //propiedad para guardar la instancia del modelo de Mundial
    private $mundialModel;

    /**
     * @param array $config array de configuracion que se le pasa desde el Dispatcher
     */
    public function __construct(array $config) {
        parent::__construct($config);
        $this->mundialModel = $this->modelo('Mundial');
    }

     /**
     * accion (creo q asi se llaman, de q, los metodos en los controladores) para la pagina de inicio.
     * index se encarga de mostrar la vista principal de los mundiales
     */
    public function index()
    {

        $this->vista('Mundiales/Index');
    }
}
?>