<?php
namespace App\Controllers\Views;
use App\Controllers\Controller;
use App\Services\ApiFootballService;
use Exception;

/**
 * Class PublicacionController
 * se encarga de manejar toda la logica relacionada con la visualizacion de las publicaciones
 */
class PublicacionController extends Controller
{
    private $publicacionModel;
    private $apiService;
    private $usuarioModel;

    private $mundialModel;
    private $categoriaModel;
    public function __construct(array $config)
    {
        parent::__construct($config);
        $this->publicacionModel = $this->modelo('Publicacion');
        $this->usuarioModel = $this->modelo('Usuario');
        $this->mundialModel = $this->modelo('Mundial');
        $this->categoriaModel = $this->modelo('Categoria');
        $this->apiService = new ApiFootballService($this->config['api']);
    }

    /**
     * accion (creo q asi se llaman, de q, los metodos en los controladores) para la pagina de busqueda
     */

    public function busqueda()
    {
        $msg_error = null;

        // CATEGORIAS
        $resultado_categorias = $this->categoriaModel->obtenerCategorias();

        if (!$resultado_categorias->exito) {
            $msg_error = 'Error al obtener las categorias: ' . $resultado_categorias->mensaje;
        }

        // RESULTADO DE PAISES
        $paises_para_view = [];
        $paises_para_view = $this->apiService->obtenerPaisesParaDropdown();

        if ($paises_para_view === null) {
            $msg_error = 'Error al cargar la lista de países. Por favor, intenta más tarde.';
        }


        // MUNDIAL
        $resultado_mundial = $this->mundialModel->obtenerMundial('todos_simple', null, null, null);

        if (!$resultado_categorias->exito) {
            $msg_error = 'Error al obtener las categorias: ' . $resultado_categorias->mensaje;
        }


        $datos_para_vista = [
            'categorias' => json_decode($resultado_categorias->datos),
            'paises' => $paises_para_view,
            'mundial' => json_decode($resultado_mundial->datos),
            'mensaje' => $msg_error
        ];

        $this->vista('Publicaciones/Busqueda', $datos_para_vista);
    }

    /**
     * accion para la pagina de publicaciones
     */

    public function publicaciones($id)
    {
        $mundial_id = (int) substr($id, 3);

        $resultado_categorias = $this->categoriaModel->obtenerCategorias();
        $resultado_mundial = $this->mundialModel->obtenerMundial('id_minimo', $mundial_id, null, null);

        if (!$resultado_categorias->exito) {
            die('Error al obtener las categorias: ' . $resultado_categorias->mensaje);
        }

        $datos_mundial = json_decode($resultado_mundial->datos);

        $datos_para_vista = [
            'categorias' => json_decode($resultado_categorias->datos),
            'mundial_id' => $mundial_id,
            'mundial_titulo' => $datos_mundial->titulo,
        ];

        $this->vista('Publicaciones/Publicaciones', $datos_para_vista);
    }

    /**
     * accion para la pagina de detalle de la publi
     */
    public function publicacion($id)
    {
        $publicacion_id = (int) substr($id, 3);
        if (isset($_SESSION['usuario_id'])) {
            $usuario_logueado_id = $_SESSION['usuario_id'];

            if ($usuario_logueado_id) {
                $resultado_avatar = $this->usuarioModel->obtenerAvatarPorId($usuario_logueado_id);
                if (!$resultado_avatar->exito) {
                    die('Error al obtener la publicacion: ' . $resultado_avatar->mensaje);
                }
            }
            $datos_avatar = json_decode($resultado_avatar->datos, true);
            $avatarBase64 = $datos_avatar['avatar'] ?? $datos_avatar['avatar_base64'] ?? null;
            if ($avatarBase64) {
                $mime = $this->determinarMimeDesdeBase64($avatarBase64);
            }

        } else {
            $resultado_avatar = null;
            $usuario_logueado_id = null;
            $mime = null;
            $avatarBase64 = null;
        }

        $resultado_avatarPubli = $this->publicacionModel->obtenerPublicaciones('id-simple', null, $publicacion_id, null, null, null, null, 1, null);

        if (!$resultado_avatarPubli->exito) {
            die('Error al obtener el avatar del usuario.' . $resultado_avatarPubli->mensaje);
        }
        $datos_avatarPubli = json_decode($resultado_avatarPubli->datos, true);
        $avatarPubliBase64 = $datos_avatarPubli['usuario_avatar'] ?? $datos_avatarPubli['usuario_avatar_base64'] ?? null;


        if ($avatarPubliBase64) {
            $mimePubli = $this->determinarMimeDesdeBase64($avatarPubliBase64);
        }

        $this->vista('Publicaciones/Publicacion', ['publicacion' => $publicacion_id, 'avatar' => $avatarBase64, 'avatar_mime' => $mime, 'avatar_publicacion' => $avatarPubliBase64, 'avatar_publicacion_mime' => $mimePubli, 'usuario_logueado_id' => $usuario_logueado_id]);
    }

    /**
     * accion para la pagina de crear publicacion
     */
    public function crear()
    {
        $datos_para_vista = [
            'paises' => [],
            'mundiales' => [],
            'categorias' => [],
            'mensaje' => null
        ];

        try {

            // PARA PAISES
            $paises = $this->apiService->obtenerPaisesParaDropdown();

            if ($paises === null) {
                $datos_para_vista['mensaje'] = 'Error al cargar la lista de países.';
            } else {
                $datos_para_vista['paises'] = $paises;
            }

            // PARA MUNDIALES
            $resultado_mundiales = $this->mundialModel->obtenerMundial('todos_minimo', null, null, null);

            if (!$resultado_mundiales || !$resultado_mundiales->exito) {
                $datos_para_vista['mensaje'] = $resultado_mundiales->mensaje ?? 'Error cargando la lista de mundiales';
            } else {

                $datos_objeto = json_decode($resultado_mundiales->datos);

                if ($datos_objeto && count(get_object_vars($datos_objeto)) > 0) {
                    $lista_mundiales = [];
                    foreach ($datos_objeto as $mundial) {
                        $lista_mundiales[] = [
                            'mundial_id' => $mundial->mundial_id,
                            'titulo' => $mundial->titulo
                        ];
                    }
                    $datos_para_vista['mundiales'] = $lista_mundiales;
                }
            }

            // PARA CATEGORIAS
            $resultado_categorias = $this->categoriaModel->obtenerCategorias();

            if (!$resultado_categorias || !$resultado_categorias->exito) {
                $datos_para_vista['mensaje'] = $resultado_categorias->mensaje ?? 'Error cargando la lista de categorias';
            } else {
                $datos_categorias = json_decode($resultado_categorias->datos);
                if ($datos_categorias && count($datos_categorias) > 0) {
                    $lista_categorias = [];
                    foreach ($datos_categorias as $categoria) {
                        $lista_categorias[] = [
                            'categoria_id' => $categoria->categoria_id,
                            'nombre' => $categoria->nombre
                        ];
                    }
                    $datos_para_vista['categorias'] = $lista_categorias;
                }
            }

        } catch (Exception $e) {
            $datos_para_vista['mensaje'] = 'Error crítico al cargar la página: ' . $e->getMessage();
        }

        $this->vista('Publicaciones/crear', $datos_para_vista);
    }

    public function editar($id)
    {
        $publicacion_id = (int) substr($id, 3);
        $datos_para_vista = [
            'paises' => [],
            'mundiales' => [],
            'categorias' => [],
            'publicacion' => [],
            'id' => $publicacion_id,
            'mensaje' => null
        ];

        try {

            // PARA PAISES
            $paises = $this->apiService->obtenerPaisesParaDropdown();

            if ($paises === null) {
                $datos_para_vista['mensaje'] = 'Error al cargar la lista de países.';
            } else {
                $datos_para_vista['paises'] = $paises;
            }

            // PARA MUNDIALES
            $resultado_mundiales = $this->mundialModel->obtenerMundial('todos_minimo', null, null, null);

            if (!$resultado_mundiales || !$resultado_mundiales->exito) {
                $datos_para_vista['mensaje'] = $resultado_mundiales->mensaje ?? 'Error cargando la lista de mundiales';
            } else {

                $datos_objeto = json_decode($resultado_mundiales->datos);

                if ($datos_objeto && count(get_object_vars($datos_objeto)) > 0) {
                    $lista_mundiales = [];
                    foreach ($datos_objeto as $mundial) {
                        $lista_mundiales[] = [
                            'mundial_id' => $mundial->mundial_id,
                            'titulo' => $mundial->titulo
                        ];
                    }
                    $datos_para_vista['mundiales'] = $lista_mundiales;
                }
            }

            // PARA CATEGORIAS
            $resultado_categorias = $this->categoriaModel->obtenerCategorias();

            if (!$resultado_categorias || !$resultado_categorias->exito) {
                $datos_para_vista['mensaje'] = $resultado_categorias->mensaje ?? 'Error cargando la lista de categorias';
            } else {
                $datos_categorias = json_decode($resultado_categorias->datos);
                if ($datos_categorias && count($datos_categorias) > 0) {
                    $lista_categorias = [];
                    foreach ($datos_categorias as $categoria) {
                        $lista_categorias[] = [
                            'categoria_id' => $categoria->categoria_id,
                            'nombre' => $categoria->nombre
                        ];
                    }
                    $datos_para_vista['categorias'] = $lista_categorias;
                }
            }

            // PARA DATOS DE LA PUBLICACION A EDITAR
            $resultado_publicacion = $this->publicacionModel->obtenerPublicaciones('id', null, $publicacion_id, null, null, null, null, 1, null);
            if (!$resultado_publicacion || !$resultado_publicacion->exito) {
                $datos_para_vista['mensaje'] = $resultado_publicacion->mensaje ?? 'Error cargando la lista de categorias';
            } else {
                $datos_publicacion = json_decode($resultado_publicacion->datos, true);
                $datos_para_vista['publicacion'] = $datos_publicacion;
                if (isset($datos_publicacion['categorias']) && is_array($datos_publicacion['categorias'])) {
                    $datos_para_vista['publicacion']['categorias_guardadas_nombres'] = $datos_publicacion['categorias'];
                } else {
                    $datos_para_vista['publicacion']['categorias_guardadas_nombres'] = [];
                }
            }


        } catch (Exception $e) {
            $datos_para_vista['mensaje'] = 'Error crítico al cargar la página: ' . $e->getMessage();
        }

        $this->vista('Publicaciones/crear', $datos_para_vista);
    }
}
?>