<?php

namespace App\Controllers;

/**
 * clase padre de todos los controladores para tener acceso a funciones comunes como cargar vistas, modelos y asi
 */
class Controller
{

    /**
     * guarda la configuracion de la aplicacion, las rutas base etc
     * protected para que las clases hijas puedan acceder a ella
     */
    protected $config;
    protected $api;

    /**
     * recibe la configuracion desde el Dispatcher y la guarda.
     * 
     * @param array $config array de configuracion cargado desde index.php.
     */

    public function __construct(array $config)
    {
        $this->config = $config;
        $this->api = $config['api'];
    }

    /**
     * Carga un archivo de vista y le pasa datos
     * 
     * @param string $vista La ruta a la vista dentro de la carpeta 'app/views/' (ej. 'Usuario/Login')
     * @param array $datos Los datos que se pasaran a la vista. parametro opcional. como para de q, lista de usuario, etc
     */
    public function vista($vista, $datos = [])
    {
        // Pasa la configuracion a todas las vistas automaticamente para que puedan usar las URLs base
        $datos['config'] = $this->config;

        // extract() convierte las claves de un array en variables
        // si $datos es ['usuarios' => ...], dentro de la vista existira una variable $usuarios. es para poder acceder a los datos desde la vista con nombres definidos. en vez de una variable sin nombre descriptivo
        extract($datos);

        // construye la ruta absoluta y segura al archivo de la vista.
        $rutaVista = ROOT_PATH . '/app/views/' . $vista . '.php';   // ROOT_PATH es la constante que definimos en index.php, el index de public, no de mundiales

        // vrifica si el archivo de la vista realmente existe antes de cargarlo
        if (file_exists($rutaVista)) {
            require_once $rutaVista;
        } else {
            die('Error: La vista no existe en la ruta: ' . $rutaVista);
        }
    }

    /**
     * carga y crea una instancia de un modelo.
     * 
     * @param string $modelo el nombre del modelo
     * 
     * @return object una nueva instancia de la clase del modelo solicitado
     */
    public function modelo($modelo)
    {
        // Construye la ruta absoluta al archivo del modelo.
        $rutaModelo = ROOT_PATH . '/app/models/' . $modelo . '.php';

        if (file_exists($rutaModelo)) {
            require_once $rutaModelo;

            // construye el nombre completo de la clase con su namespace
            $nombreClaseModelo = 'App\\Models\\' . $modelo;

            // crea y devuelve un nuevo objeto de esa clase de modelo
            return new $nombreClaseModelo();
        } else {
            die("Error: El archivo del modelo no existe en la ruta: " . $rutaModelo);
        }
    }

    /**
     * Summary of obtenerPaisId
     * @param mixed $valorCompuesto
     * @param mixed $paisModel
     * 
     * Divide el valor compuesto para traer el pais o crearlo si no existe
     */
    protected function obtenerPaisId($valorCompuesto, $paisModel)
    {
        $partes = explode("|", $valorCompuesto);
        $id_pais = $partes[0];
        $nombre_pais = $partes[1];

        // Llama al modelo para obtener el ID del país
        $resultado = $paisModel->obtenerCrearPais($id_pais, $nombre_pais);
        if ($resultado && $resultado->exito) {
            return json_decode($resultado->datos)->pais_id;
        }

        return null;
    }

    /** 
     * Summary of obtenerCiudadId
     * Este metodo obtiene o crea una ciudad y devuelve su ID
     */

    protected function obtenerCiudadId($id_pais, $nombre_ciudad, $paisModel)
    {
        $resultado = $paisModel->obtenerCrearCiudad($id_pais, $nombre_ciudad);
        if ($resultado && $resultado->exito) {
            return json_decode($resultado->datos)->ciudad_id;
        }
        return null;
    }

    /** 
     * Summary of obtenerEstadioId
     * Este metodo obtiene o crea un estadio y devuelve su ID
     */
    protected function obtenerEstadioId($id_api_externa, $ciudad_id, $nombre_estadio, $paisModel)
    {
        $resultado = $paisModel->obtenerCrearEstadio($id_api_externa, $ciudad_id, $nombre_estadio);
        if ($resultado && $resultado->exito) {
            return json_decode($resultado->datos)->estadio_id;
        }

        return null;
    }

    /**
     * Summary of determinarMimeDesdeBase64
     * Este metodo intenta determinar el tipo MIME de una imagen codificada en base64  
     * Se usa la extension fileinfo de PHP y si no funciona, usa firmas binarias para JPEG y PNG
     */

    function determinarMimeDesdeBase64($base64_string)
    {
        // base64_decode decodifica el string base64 a datos binarios
        $data = base64_decode($base64_string);

        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mime_type = finfo_buffer($finfo, $data);
        finfo_close($finfo);

        // application/octet-stream es el valor por defecto si no se puede determinar el tipo MIME
        if ($mime_type === 'application/octet-stream' || $mime_type === false) {

            if (strpos($data, "\xFF\xD8\xFF") === 0)
                return 'image/jpeg';
            if (strpos($data, "\x89\x50\x4E\x47\x0D\x0A\x1A\x0A") === 0)
                return 'image/png';
            return 'image/jpeg';
        }

        return $mime_type;
    }
}
?>