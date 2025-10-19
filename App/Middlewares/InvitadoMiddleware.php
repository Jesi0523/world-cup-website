<?php
namespace App\Middlewares;
class InvitadoMiddleware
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
        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        if (isset($_SESSION['usuario_id'])) {
             $baseUrl = $this->config['app']['base_url'];
            header('Location: ' . $baseUrl . '/');
        }
    }
}   