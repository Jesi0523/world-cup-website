<?php
namespace App\Controllers\Views;
use App\Controllers\Controller;
use App\Services\ApiFootballService;
/**
 * Class AdminController
 * se encarga de manejar toda la logica relacionada con el administrador
 */

class AdminController extends Controller 
{
    private $categoriaModel;
    private $mundialModel;
    private $apiService;

    /**
     * configuracion inicial y cargar los modelos que se usaran (creo q al menos esos, pero igual era una prueba lol)
     * @param array $config el array de configuracion que se le pasa desde el Dispatcher
     */

    public function __construct(array $config) {
        parent::__construct($config);
        $this->categoriaModel = $this->modelo('Categoria');
        $this->mundialModel = $this->modelo('Mundial');
        $this->apiService = new ApiFootballService($this->config['api']);
    }

    /**
     * categorias se encarga de mostrar la vista principal de las categorias
     */   
    public function categorias()
    {
        $this->vista('Admin/Categorias');;
    }

    /**
     * mundiales se encarga de mostrar la vista para la gestion de los mundiales
     */   
    public function mundiales()
    {
        $paises_para_view = []; 
        $msg_error = null;

        $paises_para_view = $this->apiService->obtenerPaisesParaDropdown();

        if ($paises_para_view === null) {
            $paises_para_view = [];
            $msg_error = 'Error al cargar la lista de países. Por favor, intenta más tarde.';
        }

        $this->vista('Admin/Mundiales', ['paises' => $paises_para_view, 'error_api' => $msg_error]);
    }

    /**
     * solicitudes se encarga de mostrar la vista principal de las solicitudes
     */   
    public function solicitudes()
    {
        $this->vista('Admin/Solicitudes');
    }


}
?>