<?php
namespace App\Controllers\Api;
use App\Controllers\Validators\PublicacionValidator;

use PDO;
use PDOException;

/**
 * Class PublicacionController
 * API de publicaciones
 */

class PublicacionController extends Controller
{
    private $publicacionModel;
    private $paisModel;
    private $validator;

    public function __construct(array $config)
    {
        parent::__construct($config);
        $this->publicacionModel = $this->modelo('Publicacion');
        $this->paisModel = $this->modelo('Pais');
        $this->validator = new PublicacionValidator();

    }

    public function crearPublicacion()
    {
        try {

            $valor_seleccion = $_POST['seleccion'] ?? null;
            $seleccion_id = null;

            if ($valor_seleccion) {
                $seleccion_id = $this->obtenerPaisId($valor_seleccion, $this->paisModel);
            }

            $data = [
                'usuario_id' => $_SESSION['usuario_id'],
                'mundial_id' => $_POST['mundial'] ?? null,
                'seleccion_id' => $seleccion_id ?? null,
                'titulo' => $_POST['titulo'] ?? null,
                'descripcion' => $_POST['descripcion'] ?? null,
                'categorias' => $_POST['categoria'] ?? []
            ];

            if (empty($data['titulo']) || empty($data['mundial_id']) || empty($data['categorias'])) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'Datos incompletos. Título, Mundial y Categorías son requeridos.'
                ]);
            }


            $multimedia_para_sp = [];
            if (isset($_FILES['multimedia']) && !empty($_FILES['multimedia']['name'][0])) {

                $archivos = $_FILES['multimedia'];
                $cantidad_archivos = count($archivos['name']);

                if ($cantidad_archivos < 1 || $cantidad_archivos > 3) {
                    return $this->responderJson(400, [
                        'exito' => false,
                        'mensaje' => 'Se requiere un mínimo de 1 y un máximo de 3 archivos multimedia.'
                    ]);
                }

                for ($i = 0; $i < $cantidad_archivos; $i++) {

                    if ($archivos['error'][$i] === UPLOAD_ERR_OK) {

                        $tmp_name = $archivos['tmp_name'][$i];
                        $mime_type = $archivos['type'][$i];

                        $blob_data = file_get_contents($tmp_name);
                        $blob_base64 = base64_encode($blob_data);

                        $tipo = 'Imagen';
                        if (strpos($mime_type, 'video/') === 0) {
                            $tipo = 'Video';
                        }

                        $multimedia_para_sp[] = [
                            'tipo_contenido' => $tipo,
                            'blob' => $blob_base64,
                            'mime' => $mime_type
                        ];
                    }
                }

            } else {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'Se requiere al menos 1 archivo multimedia.'
                ]);
            }


            $resultado = $this->publicacionModel->crearPublicacion($data, $multimedia_para_sp);

            if ($resultado && $resultado->exito) {
                return $this->responderJson(201, [
                    'exito' => true,
                    'mensaje' => $resultado->mensaje,
                    'id' => $resultado->id
                ]);
            } else {
                return $this->responderJson(500, [
                    'exito' => false,
                    'mensaje' => $resultado->mensaje ?? 'Error desconocido al crear la publicación.'
                ]);
            }

        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error crítico en el controlador: ' . $e->getMessage()
            ]);
        }
    }

    public function obtenerPublicaciones()
    {
        try {
            $vista = $_GET['vista'] ?? 'todos';
            $mundial_id = (int) ($_GET['mundial_id'] ?? 0);
            $usuario_id = $_GET['usuario_id'] ?? 0;
            $ordenar_por = $_GET['ordenar_por'] ?? 'cronologia';
            $publicacion_id = (int) ($_GET['publicacion_id'] ?? 0);
            $usuario_id_like = (int) ($_GET['usuario_id_like'] ?? 0);
            $limit = (int) ($_GET['limit'] ?? 10);
            $offset = (int) ($_GET['offset'] ?? 0);

            // // Capturar categorías
            $categorias = $_GET['categorias'] ?? [];
            $categorias_json = null;

            // Si todos NO está en el array y el array NO está vacío, filtramos
            if (!in_array('todos', $categorias) && !empty($categorias)) {
                $categorias_json = json_encode($categorias);
            }

            $resultado = $this->publicacionModel->obtenerPublicaciones(
                $vista,
                $mundial_id,
                $publicacion_id,
                $usuario_id,
                $ordenar_por,
                $categorias_json,
                $usuario_id_like,
                $limit,
                $offset
            );

            if ($resultado && $resultado->exito) {
                $datos = json_decode($resultado->datos, true);

                $publicaciones = is_array($datos) ? $datos : (is_object($datos) ? (array) $datos : []);

                foreach ($publicaciones as $key => $publicacion) {

                    if (isset($publicacion['usuario_avatar'])) {

                        $mime = $this->determinarMimeDesdeBase64($publicacion['usuario_avatar']);

                        $publicaciones[$key]['avatar_mime'] = $mime;
                    }
                }

                // Volvemos a codificar el array modificado para devolverlo al JS
                return $this->responderJson(200, ['exito' => true, 'datos' => $publicaciones]);
            }

            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => $resultado->mensaje
            ]);

        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error crítico en el controlador: ' . $e->getMessage()
            ]);
        }
    }

    public function rechazarPublicaciones()
    {
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);
        try {
            $publicacion_id = (int) ($data['publicacion_id'] ?? 0);

            if ($publicacion_id <= 0) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'ID de publicación inválido.'
                ]);
            }

            $resultado = $this->publicacionModel->rechazarPublicacion($publicacion_id);

            if ($resultado && $resultado->exito) {
                return $this->responderJson(200, [
                    'exito' => true,
                    'mensaje' => $resultado->mensaje
                ]);
            } else {
                return $this->responderJson(500, [
                    'exito' => false,
                    'mensaje' => $resultado->mensaje ?? 'Error desconocido al rechazar la publicación.'
                ]);
            }

        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error crítico en el controlador: ' . $e->getMessage()
            ]);
        }
    }

    public function aprobarPublicaciones()
    {
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);
        try {
            $publicacion_id = (int) ($data['publicacion_id'] ?? 0);

            if ($publicacion_id <= 0) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'ID de publicación inválido.'
                ]);
            }

            $resultado = $this->publicacionModel->aprobarPublicacion($publicacion_id);

            if ($resultado && $resultado->exito) {
                return $this->responderJson(200, [
                    'exito' => true,
                    'mensaje' => $resultado->mensaje
                ]);
            } else {
                return $this->responderJson(500, [
                    'exito' => false,
                    'mensaje' => $resultado->mensaje ?? 'Error desconocido al rechazar la publicación.'
                ]);
            }

        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error crítico en el controlador: ' . $e->getMessage()
            ]);
        }
    }

    public function buscarPublicaciones()
    {
        try {
            $texto = $_GET['texto'] ?? NULL;
            $categoria = $_GET['categoria'] ?? NULL;
            $anio = $_GET['anio'] ?? NULL;
            $sede = $_GET['sede'] ?? NULL;
            $usuario = $_GET['usuario'] ?? FALSE;
            $ordenar_por = $_GET['ordenar_por'] ?? 'cronologia';
            $usuario_id_like = $_GET['usuario_id_like'] ?? 0;
            $limit = (int) ($_GET['limit'] ?? 10);
            $offset = (int) ($_GET['offset'] ?? 0);

            $resultado = $this->publicacionModel->buscarPublicacion($texto, $categoria, $anio, $sede, $usuario, $ordenar_por, $usuario_id_like, $limit, $offset);

            if (!$resultado->exito) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'Los parámetros no son validos' . $resultado->mensaje
                ]);
            }

            $datos = json_decode($resultado->datos, true);

            $publicaciones = is_array($datos) ? $datos : (is_object($datos) ? (array) $datos : []);

            foreach ($publicaciones as $key => $publicacion) {

                if (isset($publicacion['usuario_avatar'])) {

                    $mime = $this->determinarMimeDesdeBase64($publicacion['usuario_avatar']);

                    $publicaciones[$key]['avatar_mime'] = $mime;
                }
            }

            // Volvemos a codificar el array modificado para devolverlo al JS
            return $this->responderJson(200, ['exito' => true, 'datos' => $publicaciones]);


        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error crítico en el controlador: ' . $e->getMessage()
            ]);
        }
    }

    public function actualizarPublicacion()
    {
        try {
            $usuario_id_logueado = $_SESSION['usuario_id'];

            $errores = $this->validator->validarEdicion($_POST, $_FILES['multimedia'] ?? null);
            if (!empty($errores)) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => reset($errores)
                ]);
            }

            $publicacion_id = (int) ($_POST['publicacion_id'] ?? 0);
            $valor_seleccion = $_POST['seleccion'] ?? null;
            $seleccion_id = null;

            if ($valor_seleccion) {
                $seleccion_id = $this->obtenerPaisId($valor_seleccion, $this->paisModel);
            }

            $data = [
                'publicacion_id' => $publicacion_id,
                'usuario_id' => $usuario_id_logueado,
                'mundial_id' => (int) ($_POST['mundial'] ?? 0),
                'seleccion_id' => $seleccion_id,
                'titulo' => $_POST['titulo'] ?? null,
                'descripcion' => $_POST['descripcion'] ?? null,
                'categorias' => $_POST['categoria'] ?? []
            ];

            $multimedia_para_sp = [];
            $archivos = $_FILES['multimedia'];
            $cantidad_archivos = count($archivos['name']);

            for ($i = 0; $i < $cantidad_archivos; $i++) {
                if ($archivos['error'][$i] === UPLOAD_ERR_OK) {
                    $tmp_name = $archivos['tmp_name'][$i];
                    $mime_type = $archivos['type'][$i];

                    $blob_data = file_get_contents($tmp_name);
                    $blob_base64 = base64_encode($blob_data);

                    $tipo = (strpos($mime_type, 'video/') === 0) ? 'Video' : 'Imagen';

                    $multimedia_para_sp[] = [
                        'tipo_contenido' => $tipo,
                        'blob' => $blob_base64,
                        'mime' => $mime_type
                    ];
                }
            }

            $resultado = $this->publicacionModel->actualizarPublicacion($data, $multimedia_para_sp);

            if ($resultado && $resultado->exito) {
                return $this->responderJson(200, [
                    'exito' => true,
                    'mensaje' => $resultado->mensaje,
                    'id' => $publicacion_id
                ]);
            } else {
                return $this->responderJson(500, [
                    'exito' => false,
                    'mensaje' => $resultado->mensaje ?? 'Error desconocido al actualizar la publicación.'
                ]);
            }

        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error en el SP de actualizar publicacion: ' . $e->getMessage()
            ]);
        }
    }


}
