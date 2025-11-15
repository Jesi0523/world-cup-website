<?php
namespace App\Controllers\Views;
use App\Controllers\Controller;
use App\Services\ApiFootballService;
/**
 * Class MundialController
 * se encarga de manejar toda la logica relacionada con la visualizacion de los mundiales, como la pagina de inicio.
 */

class MundialController extends Controller
{
    //propiedad para guardar la instancia del modelo de Mundial
    private $mundialModel;
    private $apiService;


    /**
     * @param array $config array de configuracion que se le pasa desde el Dispatcher
     */
    public function __construct(array $config)
    {
        parent::__construct($config);
        $this->mundialModel = $this->modelo('Mundial');
        $this->apiService = new ApiFootballService($this->config['api']);
    }

    /**
     * index se encarga de mostrar la vista principal de los mundiales
     */
    public function index()
    {
        $paises_para_view = [];
        $msg_error = null;

        $paises_para_view = $this->apiService->obtenerPaisesParaDropdown();

        if ($paises_para_view === null) {
            $paises_para_view = [];
            $msg_error = 'Error al cargar la lista de países. Por favor, intenta más tarde.';
        }

        return $this->vista('Mundiales/Index', ['paises' => $paises_para_view, 'error_api' => $msg_error]);
    }

    /**
     * accion para la pagina de Detalle
     */
    public function detalle($id)
    {
        $id_sacado = (int) substr($id, 3); // quitar "id=" del inicio, int es para transformar a int lol
        $resultado_sp = $this->mundialModel->obtenerMundial('id', $id_sacado, null, null);

        if (!$resultado_sp->exito) {
            die('Error al obtener los detalles del mundial: ' . $resultado_sp->mensaje . '' . $id);
        }

        $datos_para_vista = [
            'mundial' => json_decode($resultado_sp->datos)
        ];

        $this->vista('Mundiales/Detalle', $datos_para_vista);
    }
}
?>