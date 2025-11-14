<?php

namespace App\Core;
use App\Middlewares\AuthMiddleware;
use App\Middlewares\RoleMiddleware;
use App\Middlewares\InvitadoMiddleware;
use App\Middlewares\MethodMiddleware;

// importa la clase ReflectionMethod una herramienta
// analiza el codigo de un metodo como los parametros que espera. creo q esta deprecado, pero ps asi venia en el tutorial JDKASJDAs
use ReflectionMethod;

/**
 * Class Dispatcher
 * su trabajo es recibir una ruta, encontrar el controlador y la accion correspondientes y ejecuta el metodo correcto, pasandole los parametros de la URL
 */
class Dispatcher
{

    /**
     * @var Router la instancia del router que contiene todas las rutas
     * @var array el array de configuracion de la aplicacion
     */
    private $router;
    private $config;

    /**
     * recibe y guarda el router y la configuracion para usarlos despues
     */
    public function __construct(Router $router, array $config)
    {
        $this->router = $router;
        $this->config = $config;
    }

    /**
     * metodo principal que maneja la peticion entrante
     * @param string $path la ruta limpia que el usuario solicito (ej. 'login' o 'usuario/perfil/123')
     */
    public function handle(string $path)
    {
        // configura la cookie de sesión persistente 
        $lifetime = 60 * 60 * 24 * 30; // 30 días en segundos
        session_set_cookie_params([
            'lifetime' => $lifetime,
            'path' => '/',
            'secure' => true,
            'httponly' => true,
            'samesite' => 'Strict'
        ]);

        if (session_status() === PHP_SESSION_NONE) {
            session_start();
        }

        // le pide al router que encuentre una coincidencia para la ruta
        $params = $this->router->match($path);

        if ($params === false) {
            exit("No route matched");
        }

        if (isset($params['method'])) {
            (new MethodMiddleware())->handle($params['method']);
        }

        if (isset($params['middleware'])) {

            switch ($params['middleware']) {
                case 'auth':
                    (new AuthMiddleware($this->config))->handle();
                    break;

                case 'admin':
                    (new AuthMiddleware($this->config))->handle();
                    (new RoleMiddleware($this->config))->handle('Admin');
                    break;

                case 'guest':
                    (new InvitadoMiddleware($this->config))->handle();
                    break;
            }
        }

        // obtiene los nombres del controlador y de la accion a ejecutar
        $action = $this->getActionName($params);
        $controller = $this->getControllerName($params);

        // crea una nueva instancia del controlador y le inyecta la configuracion
        $controller_object = new $controller($this->config);

        // obtiene los argumentos que la accion necesita (ej. el 'id' de la URL)
        $args = $this->getActionArguments($controller, $action, $params);

        // ejecuta la accion en el controlador pasandole los argumentos
        $controller_object->$action(...$args);
    }

    /**
     * obtiene los argumentos correctos para una accion usando Reflection
     * permite pasar parametros por nombre sin importar el orden
     * @param string $controller el nombre de la clase del controlador
     * @param string $action el nombre del metodo
     * @param array $params los parametros extraidos de la URL
     * @return array un array con los argumentos para la accion
     */
    private function getActionArguments(string $controller, string $action, array $params): array
    {
        $args = [];

        // permite inspeccionar un metodo para ver que parametros espera
        $method = new ReflectionMethod($controller, $action);

        foreach ($method->getParameters() as $parameter) { // getParameters le pide la lista de todos los parametros que el metodo espera

            $name = $parameter->getName(); // obtiene el nombre del parametro

            // si el nombre del parametro del metodo existe en los parametros de la ruta lo añade
            if (array_key_exists($name, $params)) {
                $args[$name] = $params[$name];
            }
        }

        return $args;
    }

    /**
     * convierte el nombre del controlador de la ruta (ej. usuario-perfil) a un nombre de clase valido con su namespace (ej. App\Controllers\UsuarioPerfil)
     * @param array $params Los parametros de la ruta
     * @return string El nombre completo de la clase del controlador
     */

    private function getControllerName(array $params): string
    {
        $controller = $params["controller"]; // usuario-perfil

        // convierte usuario-perfil a UsuarioPerfil
        $controller = str_replace("-", "", ucwords(strtolower($controller), "-"));

        // namespace base de los controladores
        $namespace = "App\Controllers";

        // si la ruta define un sub-namespace (ej. para un API) se lo añade
        if (array_key_exists("namespace", $params)) {

            $namespace .= "\\" . $params["namespace"];

        }

        // devuelve el nombre completo: ej. App\Controllers\UsuarioController
        return $namespace . "\\" . $controller;
    }

    /**
     * convierte el nombre de la accion de la ruta (ej. mostrar-perfil) a un nombre de metodo valido (ej. mostrarPerfil)
     * @param array $params Los parametros de la ruta
     * @return string El nombre del metodo (accion)
     */
    private function getActionName(array $params): string
    {
        $action = $params["action"]; // ej. mostrar-perfil

        // convierte mostrar-perfil a mostrarPerfil
        $action = lcfirst(str_replace("-", "", ucwords(strtolower($action), "-")));

        return $action;
    }
}