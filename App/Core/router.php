<?php

namespace App\Core;

/**
 * Se encarga de registrar las rutas y de encontrar la coincidencia
 */

/**
 * Esta madre usa REGEX q son expresiones regulares, asi se llaman
 * Son como reglas, de q, para buscar patrones en textos
 */

class Router
{
    /**
     * array para almacenar todas las rutas registradas.
     */
    private $routes = [];

    /**
     * Añade una nueva ruta
     * @param string $path la plantilla de la ruta ej. /usuario/{id}
     * @param array $params los parametros de esa ruta (controlador, accion, etc.).
     */
    public function addRoute(string $path, array $params = [])
    {
        $this->routes[] = [
            'path' => $path,
            'params' => $params
        ];
    }

    /**
     * busca en las rutas una coincidencia para la URL actual
     * @param string $path la URL limpia solicitada por el usuario  usuario/123
     * @return array|bool devuelve los parametros de la ruta si encuentra una coincidencia
     */

    /**
     * EJEMPLO REGEX
     * has de cuenta q tenemos esta ruta en el routes.php
     * $router->addRoute('/publicacion/{id}', [
            'controller' => 'PublicacionController', 
            'action' => 'detalle'
        ]);
     *  De q al usuario le sale asi http://localhost/world-cup-website/publicacion/123
     *  El disptacher ejecuta $params = $this->router->match('publicacion/123');
     *  Aqui la funcion match en el foreach deq recorre las rutas hasta que encuentra la ruta q coincide con la URL del usuario
     *  la ruta se divide en segmentos de q son ['publicacion', '{id}']
     *  entra en el getpatternfromroutepath y procesa cada segmento
     *  el primer segmento es texto normal, asi q se deja igual
     *  el segundo segmento es un parametro simple, y la funcion lo traduce a (?<id>[^/]*)
     *  devuelve la expresion regex completa ~^publicacion/(?<id>[^/]*)~iu
     *  esa madre significa -> Busca un texto que empiece con publicacion/, luego captura todo lo que venga ([^/]*) y llamalo id (?<id>)
     *  ya en la funcion match hace la comparacion preg_match('~^publicacion/(?<id>[^/]*)~iu', 'publicacion/123', $matches)
     *  como coincide, $matches queda asi -> [0 => 'publicacion/123', 'id' => '123', 1 => '123']
     *  en el if de preg_match, en esta parte  array_filter($matches, "is_string", ARRAY_FILTER_USE_KEY); 
        filtra el array $matches y se queda solo con las claves que son texto. queda un array limpio con los parametros dinamicos: ['id' => '123']
     *  esta linea array_merge($matches, $route["params"]);
        fusiona los parametros dinamicos con los parametros estaticos de la ruta
        ['id' => '123'] de la URL
        ['controller' => 'PublicacionController', 'action' => 'detalle'] de la definicion de la ruta
        esto es lo q queda
        [
            'id' => '123',
            'controller' => 'PublicacionController',
            'action' => 'detalle'
        ];  

     * match() devuelve ese array completo al Dispatcher
     */
    public function match(string $path): array|bool
    {
        $method = $_SERVER['REQUEST_METHOD'];
        // decodifica la URL por si contiene caracteres especiales
        $path = urldecode($path);
        
        // quita las barras / del inicio y del final
        $path = trim($path, "/");
        
        // recorre cada una de las rutas
        foreach ($this->routes as $route) {
            
            // convierte la plantilla de la ruta /usuario/{id} en una expresion regular
            $pattern = $this->getPatternFromRoutePath($route["path"]);

            // compara la expresion regular con la URL actual
            if (preg_match($pattern, $path, $matches)) {
                $route_method = $route["params"]["method"] ?? "GET";

                if ($method !== $route_method) {
                    continue;
                }

                // filtra el array de coincidencias para quedarse solo con los parametros con nombre (como id)
                $matches = array_filter($matches, "is_string", ARRAY_FILTER_USE_KEY);

                // une los parametros de la URL (ej. ['id' => '123']) con los parametros estaticos de la ruta (ej. ['controller' => 'Usuario'])
                $params = array_merge($matches, $route["params"]);

                return $params;  // devuelve los parametros combinados
            }
        }

        return false;
    }

    /**
     * convierte una plantilla de ruta en una expresion regular (regex)
     * @param string $route_path la plantilla de la ruta (ej. /usuario/{id:[0-9]+})
     * @return string la expresion regular lista para ser usada en preg_match()
     */

    private function getPatternFromRoutePath(string $route_path): string
    {
        $route_path = trim($route_path, "/");

        $segments = explode("/", $route_path); // divide la ruta en segmentos  (ej.  'usuario/{id:[0-9]+}' -> ['usuario', '{id:[0-9]+}'])

        // procesa cada segmento para convertirlo en una parte de la regex
        $segments = array_map(function(string $segment): string {

            // parametro simple (ej. {id})
            // lo convierte en una regex que captura cualquier caracter hasta la siguiente barra
            if (preg_match("#^\{([a-z][a-z0-9]*)\}$#", $segment, $matches)) {

                return "(?<" . $matches[1] . ">[^/]*)";

            }

            // Parametro con restriccion (ej. {id:[0-9]+})
            // lo convierte en una regex que captura solo el patron especificado
            if (preg_match("#^\{([a-z][a-z0-9]*):(.+)\}$#", $segment, $matches)) {

                return "(?<" . $matches[1] . ">" . $matches[2] . ")";

            }

            // si no es un parametro, lo deja como texto normal.
            return $segment;

        }, $segments);

        // une todos los segmentos de nuevo con / y lo envuelve para que sea una regex completa
        return "#^" . implode("/", $segments) . "$#iu";
    }

    public function abort($code = 404)
    {
        http_response_code($code);
        echo "Error $code: Pagina no encontrada.";
        exit();
    }

}
