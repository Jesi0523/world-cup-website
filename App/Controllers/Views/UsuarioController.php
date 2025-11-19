<?php
namespace App\Controllers\Views;
use App\Controllers\Controller;
use App\Services\ApiFootballService;

/**
 * Class UsuarioController
 * se encarga de manejar toda la logica relacionada con la visualizacion de los usuarios
 */



class UsuarioController extends Controller
{
    private $usuarioModel;
    private $paisModel;
    private $apiService;


    public function __construct(array $config)
    {
        parent::__construct($config);
        $this->usuarioModel = $this->modelo('Usuario');
        $this->paisModel = $this->modelo('Pais');
        $this->apiService = new ApiFootballService($this->config['api']);
    }


    /**
     * accion para la pagina de login
     */

    public function login()
    {
        $this->vista('Usuario/Login');
    }

    /**
     * accion para la pagina de signup
     */
    public function signup()
    {
        $paises_para_view = [];
        $msg_error = null;

        $paises_para_view = $this->apiService->obtenerPaisesParaDropdown();

        if ($paises_para_view === null) {
            $paises_para_view = [];
            $msg_error = 'Error al cargar la lista de países. Por favor, intenta más tarde.';
        }

        $this->vista('Usuario/Signup', [
            'paises' => $paises_para_view,
            'error_api' => $msg_error
        ]);
    }

    /**
     * accion para la pagina de cuenta
     */
    public function cuenta()
    {
        $resultado_sp = $this->usuarioModel->obtenerPerfilPorId($_SESSION['usuario_id'], 'completo');

        $paises_para_view = [];
        $msg_error = null;

        $paises_para_view = $this->apiService->obtenerPaisesParaDropdown();

        if ($paises_para_view === null) {
            $paises_para_view = [];
            $msg_error = 'Error al cargar la lista de países. Por favor, intenta más tarde.';
        }

        $datos_avatar = json_decode($resultado_sp->datos, true);
        $avatarBase64 = $datos_avatar['avatar'] ?? $datos_avatar['avatar_base64'] ?? null;
        if ($avatarBase64) {
            $mime = $this->determinarMimeDesdeBase64($avatarBase64);
        }



        if ($resultado_sp && $resultado_sp->exito) {
            $datos_usuario = json_decode(json: $resultado_sp->datos);
            $this->vista('Usuario/Cuenta', ['usuario' => $datos_usuario, 'paises' => $paises_para_view, 'error_api' => $msg_error, 'avatar' => $avatarBase64, 'avatarMime' => $mime ?? null]);
            return;
        } else {
            header('Location: ' . $this->config['app']['base_url'] . '/');
            exit();
        }
    }

    /**
     * accion para la pagina de perfil
     */
    public function perfil()
    {
        $resultado_sp = $this->usuarioModel->obtenerPerfilPorId($_SESSION['usuario_id'], 'simple');
        $resultado_sp_avatar = $this->usuarioModel->obtenerAvatarPorId($_SESSION['usuario_id']);

        if ($resultado_sp && $resultado_sp->exito && $resultado_sp_avatar && $resultado_sp_avatar->exito) {
            $datos_avatar = json_decode($resultado_sp_avatar->datos, true);
            $avatarBase64 = $datos_avatar['avatar'] ?? $datos_avatar['avatar_base64'] ?? null;

            if ($avatarBase64) {
                $mime = $this->determinarMimeDesdeBase64($avatarBase64);
            }

            $datos_usuario = json_decode($resultado_sp->datos);
            $this->vista('Usuario/Perfil', ['usuario' => $datos_usuario, 'avatar' => $avatarBase64, 'avatarMime' => $mime ?? null]);
            return;
        } else {
            header('Location: ' . $this->config['app']['base_url'] . '/');
            exit();
        }
    }

}
?>