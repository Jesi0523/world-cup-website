<?php

namespace App\Controllers\Api;
use App\Services\ApiFootballService;
use Exception;
/**
 * Class MundialController
 * API de mundiales
 */

class MundialController extends Controller
{
    private $paisModel;
    private $mundialModel;
    private $apiService;


     public function __construct(array $config){
        parent::__construct($config);
        $this->paisModel = $this->modelo('Pais');
        $this->mundialModel = $this->modelo('Mundial');
        $this->apiService = new ApiFootballService($this->config['api']);
    }   

    public function obtenerCiudades()
    {
        // obtener los json del js
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);

        $nombresPaises = $data['paises'] ?? [];

        if (empty($nombresPaises)) {
            $this->responderJson(200, ['success' => true, 'datos' => []]);
            return;
        }

        $ciudades = $this->apiService->obtenerCiudadesPorPaises($nombresPaises);

        if ($ciudades !== null) {
            $this->responderJson(200, ['success' => true, 'datos' => $ciudades]);
        } else {
            $this->responderJson(500, ['success' => false, 'mensaje' => 'No se pudieron obtener las sedes']);
        }
    }

    public function obtenerEstadios()
    {
        // obtener los json del js
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);

        $nombresCiudades = $data['ciudades'] ?? [];
        if (empty($nombresCiudades)) {
            $this->responderJson(200, ['success' => true, 'datos' => []]);
            return;
        }

        $estadios = $this->apiService->obtenerEstadiosPorCiudades($nombresCiudades);

        if ($estadios !== null) {
            $this->responderJson(200, ['success' => true, 'datos' => $estadios]);
        } else {
            $this->responderJson(500, ['success' => false, 'mensaje' => 'No se pudieron obtener los estadios']);
        }
    }
    
    public function crearMundial()
    {
        // CREAR VALIDATOR ** jaja se quedó sin validator

        // preparar archivos
        $logoData = file_get_contents($_FILES['logo']['tmp_name']);
        $portadaData = file_get_contents($_FILES['portada']['tmp_name']);

        $finfo_logo = finfo_open(FILEINFO_MIME_TYPE);
        $logoMime = finfo_file($finfo_logo, $_FILES['logo']['tmp_name']);
        finfo_close($finfo_logo);

        $finfo_portada = finfo_open(FILEINFO_MIME_TYPE);
        $portadaMime = finfo_file($finfo_portada, $_FILES['portada']['tmp_name']);
        finfo_close($finfo_portada);

        // --- preparar estadios, ciudades y paises ---
        // paises
        $paisesData = $_POST['paises'];
        $paisCodigo = [];

        foreach ($paisesData as $paisValue) {
            $partesPais = explode('|', $paisValue);
            $codigo = $partesPais[0];
            $nombre = $partesPais[1];
            
            $paisCodigo[$nombre] = $codigo; // crea un mapa de q mexico => mx
        }

        // estadios

        $id_estadios = [];
        $estadiosData = $_POST['estadios'];

        foreach($estadiosData as $estadioValue){
            $partes = explode('|', $estadioValue); // id|nombre|ciudad|pais|codigo
            $id_api_externa_estadio = $partes[0];
            $nombre_estadio= $partes[1];
            $ciudad_nombre = $partes[2];
            $nombre_pais = $partes[3];
            $codigo_pais = $paisCodigo[$nombre_pais] ?? null;

            if ($codigo_pais === null) {
                $this->responderJson(400, [
                    'success' => false, 
                    'mensaje' => "Error de lógica: El país '$nombre_pais' del estadio no se encontró en la lista de países anfitriones."
                ]);
                return;
            }
            
            $valorCompuestoPais = $codigo_pais . '|' . $nombre_pais;

            // estas funciones crear o devuelven el id de lo que se les pida
            $id_pais = $this->obtenerPaisId($valorCompuestoPais, $this->paisModel);
            $id_ciudad = $this->obtenerCiudadId($id_pais, $ciudad_nombre, $this->paisModel);
            $id_estadio = $this->obtenerEstadioId($id_api_externa_estadio, $id_ciudad, $nombre_estadio, $this->paisModel);

            array_push($id_estadios, $id_estadio); // pensado para el mundial_estadio tabla
        }

        // preparar campeones
        $id_campeon = $this->obtenerPaisId($_POST['campeon'], $this->paisModel);
        $id_subcampeon = $this->obtenerPaisId($_POST['subcampeon'], $this->paisModel);
        $id_tercer_lugar = $this->obtenerPaisId($_POST['tercer_lugar'], $this->paisModel);
        $id_cuarto_lugar = $this->obtenerPaisId($_POST['cuarto_lugar'], $this->paisModel);

        // crear mundial
        $datos_para_sp = [
            'campeon_id' => $id_campeon,
            'subcampeon_id' => $id_subcampeon,
            'tercer_lugar_id' => $id_tercer_lugar,
            'cuarto_lugar_id' => $id_cuarto_lugar,
            'titulo' => $_POST['nombre'],
            'anio' => $_POST['anio'],
            'descripcion' => $_POST['descripcion'],
            'lider_goleo' => $_POST['lider_goleo'],
            'marcador_campeon' => $_POST['marcador_campeon'],
            'marcador_subcampeon' => $_POST['marcador_subcampeon'],
            'logo_mime_type' => $logoMime,
            'portada_mime_type' => $portadaMime,
            // campos ocionales
            'mascota' => empty($_POST['mascota']) ? null : $_POST['mascota'],
            'cantante' => empty($_POST['cantante']) ? null : $_POST['cantante'],
            'tiempo_extra' => empty($_POST['tiempo_extra']) ? null : $_POST['tiempo_extra'],
            'penales_campeon' => empty($_POST['penales_campeon']) ? null : $_POST['penales_campeon'],
            'penales_subcampeon' => empty($_POST['penales_subcampeon']) ? null : $_POST['penales_subcampeon'],
            'muerte_subita' => empty($_POST['muerte_subita']) ? null : $_POST['muerte_subita']
        ];

        $resultado = $this->mundialModel->crearMundial($datos_para_sp, $portadaData, $logoData);

        if ($resultado->exito) { // -- EXITO CREANDO EL MUNDIAL --

            $nuevo_mundial_id = $resultado->id;
            $vinculacion_exitosa = true; // flag para el exito de vinculacion
            $mensaje_error_vinculacion = ''; // para guardar el error

            foreach ($id_estadios as $estadio_id) {
                
                $resultado_vinculacion = $this->mundialModel->vincularMundialEstadio($nuevo_mundial_id, $estadio_id);
                
                if (!$resultado_vinculacion->exito) {
                    $vinculacion_exitosa = false;
                    $mensaje_error_vinculacion = $resultado_vinculacion->mensaje;
                    break; 
                }
            }

            if ($vinculacion_exitosa) {
                $this->responderJson(201, ['success' => true, 'mensaje' => $resultado->mensaje]);
            } else {
                $this->responderJson(500, ['success' => false, 'mensaje' => $mensaje_error_vinculacion]);
            }

        } else {

            if (strpos($resultado->mensaje, 'Ya existe un mundial registrado con ese año') !== false) {
                $this->responderJson(409, ['success' => false, 'errors' => ['anio' => $resultado->mensaje]]);
            }

            $this->responderJson(500, ['success' => false, 'mensaje' =>  $resultado->mensaje]);
        }

        $this->responderJson(200, ['success' => true, 'mensaje' => 'Mundial creado exitosamente']);
    }

    public function obtenerMundial(){
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);

        $tipoVista = $data['vista'] ?? null;
        $mundial_id = $data['mundial_id'] ?? null;
        $ordenar_por = $data['ordenar_por'] ?? null;
        $filtrar_por = $data['p_filtro_pais'] ?? null;
        
        // error si la vista es uno pero no hay id
        if ($tipoVista === 'id' && empty($mundial_id)) {
            $this->responderJson(400, ['success' => false, 'mensaje' => 'ID de mundial requerido para la vista "uno".']);
            return;
        }
        

        if ($tipoVista !== 'id' && $tipoVista !== 'todos_completo' && $tipoVista !== 'todos_simple') {
            $this->responderJson(400, ['success' => false, 'mensaje' => 'Tipo de vista no válido.']);
            return;
        }

        $resultado = $this->mundialModel->obtenerMundial($tipoVista, $mundial_id, $ordenar_por, $filtrar_por);

        if ($resultado && $resultado->exito) {
            $datosDecodificados = json_decode($resultado->datos);
            $this->responderJson(200, ['success' => true, 'datos' => $datosDecodificados]);
        } else {
            $this->responderJson(500, ['success' => false, 'mensaje' => $resultado->mensaje]);
        }
    }

    /**
     * Actualiza un mundial
     */
    public function actualizarMundial()
    {
        try {
            $metodo = $_SERVER['REQUEST_METHOD'];
            $datos_recibidos = [];
            $archivos = [];
            
            $data_para_sp = []; 

            if ($metodo === 'POST') {
                $datos_recibidos = $_POST;
                $archivos = $_FILES;
            } else if ($metodo === 'PATCH') {
                $json = file_get_contents('php://input');
                $datos_recibidos = json_decode($json, true);
            } else {
                throw new Exception("Método no permitido.");
            }

            $mundial_id = $datos_recibidos['mundial_id'] ?? null;
            if (empty($mundial_id)) {
                throw new Exception("El ID del mundial es requerido.");
            }
            $data_para_sp['mundial_id'] = $mundial_id;

            // sacar los ids
            if (isset($datos_recibidos['campeon'])) {
                $data_para_sp['campeon_id'] = $this->obtenerPaisId($datos_recibidos['campeon'], $this->paisModel);
            }
            if (isset($datos_recibidos['subcampeon'])) {
                $data_para_sp['subcampeon_id'] = $this->obtenerPaisId($datos_recibidos['subcampeon'], $this->paisModel);
            }
            if (isset($datos_recibidos['tercer_lugar'])) {
                $data_para_sp['tercer_lugar_id'] = $this->obtenerPaisId($datos_recibidos['tercer_lugar'], $this->paisModel);
            }
            if (isset($datos_recibidos['cuarto_lugar'])) {
                $data_para_sp['cuarto_lugar_id'] = $this->obtenerPaisId($datos_recibidos['cuarto_lugar'], $this->paisModel);
            }

            $camposSimples = ['nombre' => 'titulo', 'anio' => 'anio', 'descripcion' => 'descripcion', 'lider_goleo' => 'lider_goleo', 'marcador_campeon' => 'marcador_campeon', 'marcador_subcampeon' => 'marcador_subcampeon'];
            
            foreach ($camposSimples as $post_key => $sp_key) {
                if (isset($datos_recibidos[$post_key])) {
                    $data_para_sp[$sp_key] = $datos_recibidos[$post_key];
                }
            }

            // campos opcionales - convertir '' a null
            $camposOpcionalesTexto = ['mascota', 'cantante', 'tiempo_extra', 'muerte_subita', 'penales_campeon', 'penales_subcampeon'];
            foreach ($camposOpcionalesTexto as $key) {
                if (isset($datos_recibidos[$key])) {
                    $data_para_sp[$key] = $datos_recibidos[$key];
                }
            }

            /* $camposOpcionalesNumeros = ['penales_campeon', 'penales_subcampeon'];
            foreach ($camposOpcionalesNumeros as $key) {
                if (isset($datos_recibidos[$key])) {
                    $valor = $datos_recibidos[$key];
                    $data_para_sp[$key] = ($valor === "") ? null : $valor;
                }
            } */

            // procesar imagenes
            if ($metodo === 'POST') {
                if (isset($archivos['logo']) && $archivos['logo']['error'] === UPLOAD_ERR_OK) {
                    $data_para_sp['logo'] = file_get_contents($archivos['logo']['tmp_name']);
                    $finfo = finfo_open(FILEINFO_MIME_TYPE);
                    $data_para_sp['logo_mime_type'] = finfo_file($finfo, $archivos['logo']['tmp_name']);
                    finfo_close($finfo);
                }
                
                if (isset($archivos['portada']) && $archivos['portada']['error'] === UPLOAD_ERR_OK) {
                    $data_para_sp['portada'] = file_get_contents($archivos['portada']['tmp_name']);
                    $finfo = finfo_open(FILEINFO_MIME_TYPE);
                    $data_para_sp['portada_mime_type'] = finfo_file($finfo, $archivos['portada']['tmp_name']);
                    finfo_close($finfo);
                }
            }

            // Actualizar mundial
            $resultado = $this->mundialModel->actualizarMundial($data_para_sp);

            if (!$resultado->exito) {
                throw new Exception($resultado->mensaje);
            }

            $estadios_cambiaron = false;

            // actualizar estadios vinculados
            if (isset($datos_recibidos['estadios'])) {
                
                $id_estadios_para_vincular = [];
                $estadios_cambiaron = true;
                
                $paisCodigoLookup = [];
                if (isset($datos_recibidos['paises'])) {
                    foreach ($datos_recibidos['paises'] as $paisValue) {
                        $partesPais = explode('|', $paisValue);
                        $paisCodigoLookup[$partesPais[1]] = $partesPais[0]; // 'Mexico' => 'MX'
                    }
                }

                // crear o obtener estadios
                foreach ($datos_recibidos['estadios'] as $estadioValue) {
                    $partes = explode('|', $estadioValue); // id|nombre|ciudad|pais
                    
                    $id_api = $partes[0];
                    $nombre_estadio = $partes[1];
                    $ciudad = $partes[2];
                    $pais_nombre = $partes[3];
                    
                    $codigo_pais = $paisCodigoLookup[$pais_nombre] ?? null;
                    if ($codigo_pais === null) throw new Exception("Error de lógica: País '$pais_nombre' no encontrado.");
                    
                    $valorCompuestoPais = $codigo_pais . '|' . $pais_nombre;

                    $id_pais = $this->obtenerPaisId($valorCompuestoPais, $this->paisModel);
                    $id_ciudad = $this->obtenerCiudadId($id_pais, $ciudad, $this->paisModel);
                    $id_estadio = $this->obtenerEstadioId($id_api, $id_ciudad, $nombre_estadio, $this->paisModel);
                    
                    $id_estadios_para_vincular[] = $id_estadio;
                }

                // borrar todos los vínculos antiguos
                $this->mundialModel->desvincularTodosEstadios($mundial_id);

                // insertar todos los vínculos nuevos
                foreach ($id_estadios_para_vincular as $estadio_id) {
                    $this->mundialModel->vincularMundialEstadio($mundial_id, $estadio_id);
                }
            }

            $mensaje_final = $resultado->mensaje;

            if ($estadios_cambiaron && $resultado->mensaje === 'No se detectaron cambios en los datos.') {
                $mensaje_final = 'Estadios del mundial actualizados con éxito.';
            }

            $this->responderJson(200, ['success' => true, 'mensaje' => $mensaje_final]);

        } catch (Exception $e) {
            if (strpos($e->getMessage(), 'El año del mundial ya está en uso') !== false) {
                 $this->responderJson(409, ['success' => false, 'mensaje' => ['anio' => $e->getMessage()]]);
            } else {
                 $this->responderJson(500, ['success' => false, 'mensaje' => $e->getMessage()]);
            }
        }
    }

    public function obtenerCategrias(){
        $resultado = $this->mundialModel->obtenerCategorias(); 

        if($resultado && $resultado->exito){
            $data = json_decode($resultado->datos);
            $this->responderJson(200, ['success' => true, 'datos' => $data]);
        } else {
            $this->responderJson(200, ['success' => false, 'mensaje' => $resultado->mensaje]);
        }
    }
}