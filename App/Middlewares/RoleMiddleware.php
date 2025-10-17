<?php
namespace App\Middlewares;

class RoleMiddleware
{
    private $config;

    public function __construct(array $config)
    {
        $this->config = $config;
    }

    /**
     * Verifica el rol del usuario.
     * @param string $rolRequerido El rol que se necesita 
     */
    public function handle(string $rolRequerido)
    {
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }
        if (!isset($_SESSION['usuario_rol']) || $_SESSION['usuario_rol'] !== $rolRequerido) {

            $esRutaApi = strpos($_GET['url'] ?? '', 'api/') === 0;

            if ($esRutaApi) {
                http_response_code(403); 
                echo json_encode([
                    'success' => false,
                    'mensaje' => 'Acceso denegado. No tienes los permisos necesarios.'
                ]);
            } else {
                $baseUrl = $this->config['app']['base_url'];
                header('Location: ' . $baseUrl . '/');
            }
            exit(); 
        }
    }
}