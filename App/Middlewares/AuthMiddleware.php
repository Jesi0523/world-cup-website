<?php
namespace App\Middlewares;
class AuthMiddleware
{
    /**
     * guarda la configuracion de la aplicacion, las rutas base etc
     */
    private $config;

    public function __construct(array $config)
    {
        $this->config = $config;
    }

    /**
     * Si la verificación falla redirige al usuario
     * Si la verificación pasa no hace nada
     */
    public function handle()
    {
        // TODO: ARCHIVOS EXTRA - VER COOKIES
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        if (!isset($_SESSION['usuario_id'])) {
            $esRutaApi = isset($_GET['url']) && strpos($_GET['url'], 'api/') === 0;

            if ($esRutaApi) {
                http_response_code(403); // 403 Forbidden
                echo json_encode([
                    'exito' => false,
                    'mensaje' => 'Acceso no autorizado. Debes iniciar sesión.'
                ]);
            } else {
                $baseUrl = $this->config['app']['base_url'];
                header('Location: ' . $baseUrl . '/login');
            }
            exit();
        }
    }
}