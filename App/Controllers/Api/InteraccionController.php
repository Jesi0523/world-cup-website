<?php

namespace App\Controllers\Api;

use PDO;
use PDOException;

class InteraccionController extends Controller
{
    private $interaccionModel;
    private $publicacionModel;

    public function __construct(array $config)
    {
        parent::__construct($config);
        $this->publicacionModel = $this->modelo('Publicacion');
        $this->interaccionModel = $this->modelo('Interaccion');
    }

    /**
     * Summary of registrarReaccion
     * @param int $id
     * es el metodo que alterna los likes de una publicacion
     */
    public function registrarReaccion($id) // es el id de la publicacion
    {
        try {
            
            $usuario = $_SESSION['usuario_id'] ?? null;

            // verificar los ids pasados por la ruta
            if((int) $id <= 0 || (int) $usuario <= 0){
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'ID de publicación inválido en la ruta.'
                ]);
            }

            $resultado = $this->interaccionModel->togglePublicacionReaccion($id, $usuario);

            if ($resultado && $resultado->exito) {
                return $this->responderJson(200, [
                    'exito' => true,
                    'mensaje' => $resultado->mensaje
                ]);
            } else {
                return $this->responderJson(500, [
                    'exito' => false,
                    'mensaje' => $resultado->mensaje ?? 'Error desconocido al alternar la reacción de la publicación.'
                ]);
            }
        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error crítico en el controlador: ' . $e->getMessage()
            ]);
        }
    }

    public function obtenerUsuariosConLikes($id)
    {
        try {
            // Validacion básica
            if ($id === NULL) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'ID de publicación inválido o faltante.'
                ]);
            }

            $resultado = $this->interaccionModel->obtenerUsuariosConLikes($id);

            if (!$resultado->exito) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'Los parámetros no son validos' . $resultado->mensaje
                ]);
            }

            $datos = json_decode($resultado->datos, true);

            $publicaciones = is_array($datos) ? $datos : (is_object($datos) ? (array) $datos : []);

            foreach ($publicaciones as $key => $publicacion) {

                if (isset($publicacion['avatar_base64'])) {

                    $mime = $this->determinarMimeDesdeBase64($publicacion['avatar_base64']);

                    $publicaciones[$key]['avatar_mime'] = $mime;
                }
            }

            return $this->responderJson(200, ['exito' => true, 'datos' => $publicaciones]);
        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error crítico en el controlador: ' . $e->getMessage()
            ]);
        }
    }

    public function obtenerUsuariosConComentarios($id)
    {
        try {
            // Validacion básica
            if ($id === NULL) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'ID de publicación inválido o faltante.'
                ]);
            }

            $resultado = $this->interaccionModel->obtenerUsuariosConComentarios($id);

            if (!$resultado->exito) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'Los parámetros no son validos' . $resultado->mensaje
                ]);
            }

            $datos = json_decode($resultado->datos, true);

            $publicaciones = is_array($datos) ? $datos : (is_object($datos) ? (array) $datos : []);

            foreach ($publicaciones as $key => $publicacion) {

                if (isset($publicacion['avatar_base64'])) {

                    $mime = $this->determinarMimeDesdeBase64($publicacion['avatar_base64']);

                    $publicaciones[$key]['avatar_mime'] = $mime;
                }
            }

            return $this->responderJson(200, ['exito' => true, 'datos' => $publicaciones]);
        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error crítico en el controlador: ' . $e->getMessage()
            ]);
        }
    }

    public function crearComentario($id)
    {
        $json = file_get_contents('php://input');
        $data = json_decode($json, true);

        try {
            $publicacion_id = (int) $id;
            $usuario_id = (int) ($_SESSION['usuario_id']); // ID del usuario logueado
            $descripcion = trim($data['descripcion'] ?? '');

            $padre_id = (int) ($data['padre_id'] ?? 0);
            $padre_id = ($padre_id === 0) ? NULL : $padre_id;


            if ($publicacion_id <= 0 || $descripcion === '') {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'ID de publicación y descripción del comentario son requeridos.'
                ]);
            }

            if (strlen($descripcion) > 1500) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'La descripción del comentario no debe exceder los 1500 caracteres.'
                ]);
            }

            $resultado = $this->interaccionModel->crearComentario(
                $publicacion_id,
                $usuario_id,
                $padre_id,
                $descripcion
            );

            if ($resultado && $resultado->exito) {
                return $this->responderJson(201, [
                    'exito' => true,
                    'mensaje' => $resultado->mensaje,
                    'id' => $resultado->id
                ]);
            } else {
                return $this->responderJson(500, [
                    'exito' => false,
                    'mensaje' => $resultado->mensaje ?? 'Error desconocido al crear el comentario.'
                ]);
            }
        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error de conexión con la base de datos: ' . $e->getMessage()
            ]);
        }
    }

    public function obtenerComentarios($id)
    {
        try {
            if ($id <= 0 || $id === NULL) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'ID de publicación inválido o faltante.'
                ]);
            }

            $resultado = $this->interaccionModel->obtenerComentariosDePublicacion($id);

            if (!$resultado || !$resultado->exito) {
                return $this->responderJson(404, [
                    'exito' => false,
                    'mensaje' => $resultado->mensaje ?? "No se encontraron comentarios para esta publicación."
                ]);
            }

            $datos = json_decode($resultado->datos, true);
            $comentarios = is_array($datos) ? $datos : (is_object($datos) ? (array) $datos : []);

            foreach ($comentarios as $key => $comentario) {

                if (isset($comentario['usuario_avatar'])) {

                    $mime = $this->determinarMimeDesdeBase64($comentario['usuario_avatar']);

                    $comentarios[$key]['avatar_mime'] = $mime;
                }
            }

            return $this->responderJson(200, [
                'exito' => true,
                'mensaje' => $resultado->mensaje,
                'datos' => $comentarios
            ]);
        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error crítico en el controlador: ' . $e->getMessage()
            ]);
        }
    }

    public function eliminarComentario($id)
    {
        try {

            if ($id <= 0) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'ID de comentario inválido o faltante.'
                ]);
            }

            $usuario_rol = $_SESSION['usuario_rol'] ?? 'Invitado';

            $resultado = $this->interaccionModel->eliminarComentario($id, $usuario_rol);

            if (!$resultado || !$resultado->exito) {
                return $this->responderJson(404, [
                    'exito' => false,
                    'mensaje' => $resultado->mensaje ?? "No se encontraron comentarios para esta publicación."
                ]);
            }

            return $this->responderJson(200, [
                'exito' => true,
                'mensaje' => $resultado->mensaje
            ]);
        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error crítico en el controlador: ' . $e->getMessage()
            ]);
        }
    }

    public function registrarVisualizacion($id)
    {
        try {
            // Validación del ID obtenido de la ruta
            if ((int) $id <= 0) {
                return $this->responderJson(400, [
                    'exito' => false,
                    'mensaje' => 'ID de publicación inválido en la ruta.'
                ]);
            }

            $resultado = $this->interaccionModel->registrarVisualizacion(
                (int) $id
            );

            if (!$resultado || !$resultado->exito) {
                return $this->responderJson(404, [
                    'exito' => false,
                    'mensaje' => $resultado->mensaje ?? "No se encontró la publicación."
                ]);
            }

            // 200 OK con mensaje de éxito 
            return $this->responderJson(200, [
                'exito' => true,
                'mensaje' => $resultado->mensaje
            ]);
        } catch (PDOException $e) {
            return $this->responderJson(500, [
                'exito' => false,
                'mensaje' => 'Error en el controlador: ' . $e->getMessage()
            ]);
        }
    }
}
