<?php
$router = new \App\Core\Router;

$router->addRoute('/', ['controller' => 'Views\MundialController', 'action' => 'index']);
$router->addRoute('/detalle', ['controller' => 'Views\MundialController', 'action' => 'detalle']);
$router->addRoute('/login', ['controller' => 'Views\UsuarioController', 'action' => 'login', 'middleware' => 'guest']);
$router->addRoute('/detalles', ['controller' => 'Views\MundialController', 'action' => 'detalle']);
$router->addRoute('/signup', ['controller' => 'Views\UsuarioController', 'action' => 'signup', 'middleware' => 'guest']);
$router->addRoute('/busqueda', ['controller' => 'Views\PublicacionController', 'action' => 'busqueda']);
$router->addRoute('/publicaciones', ['controller' => 'Views\PublicacionController', 'action' => 'publicaciones']); // lista de publacuines dependiendo del nundial
$router->addRoute('/publicacion', ['controller' => 'Views\PublicacionController', 'action' => 'publicacion']); //es el detalle de una publi
$router->addRoute('/categorias', ['controller' => 'Views\AdminController', 'action' => 'categorias', 'middleware' => 'admin']);
$router->addRoute('/crear', ['controller' => 'Views\UsuarioController', 'action' => 'crear', 'middleware' => 'auth']);
$router->addRoute('/perfil', ['controller' => 'Views\UsuarioController', 'action' => 'perfil', 'middleware' => 'auth']);
$router->addRoute('/cuenta', ['controller' => 'Views\UsuarioController', 'action' => 'cuenta', 'middleware' => 'auth']);
$router->addRoute('/mundiales', ['controller' => 'Views\AdminController', 'action' => 'mundiales', 'middleware' => 'admin']);
$router->addRoute('/solicitudes', ['controller' => 'Views\AdminController', 'action' => 'solicitudes', 'middleware' => 'admin']);

// rutas para la API
$router->addRoute('/api/paises/obtener-todos', ['controller' => 'Api\PaisController', 'action' => 'obtenerTodos', ' method' => 'GET']);
$router->addRoute('/api/usuario/registrar-nuevo', ['controller' => 'Api\UsuarioController', 'action' => 'registrarNuevo', 'middleware' => 'guest', 'method' => 'POST']);
$router->addRoute('/api/usuario/login', ['controller' => 'Api\UsuarioController', 'action' => 'login', 'middleware' => 'guest', 'method' => 'POST']);
$router->addRoute('/api/usuario/logout', ['controller' => 'Api\UsuarioController', 'action' => 'logout', 'middleware' => 'auth', 'method'=> 'POST']);
$router->addRoute('/api/usuario/avatar', ['controller' => 'Api\UsuarioController', 'action' => 'obtenerAvatar', 'middleware' => 'auth', 'method'=> 'GET']);
$router->addRoute('/api/usuario/actualizarPerfil', ['controller' => 'Api\UsuarioController', 'action' => 'actualizarPerfil', 'middleware' => 'auth']);
$router->addRoute('/api/usuario/eliminarCuenta', ['controller' => 'Api\UsuarioController', 'action' => 'eliminarCuenta', 'middleware' => 'auth' , 'method'=> 'PATCH']);
$router->addRoute('/api/session/status', ['controller' => 'Api\SessionController', 'action' => 'status', 'method'=> 'GET']);



/* PARA DEPURAR, NO USAR*/
$router->addRoute('/forzar-logout', [
    'controller' => 'Api\UsuarioController',
    'action'     => 'forzarLogout' 
]);

return $router;