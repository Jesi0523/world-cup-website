<?php
$router = new \App\Core\Router;

$router->addRoute('/', ['controller' => 'Views\MundialController', 'action' => 'index']);
$router->addRoute('/login', ['controller' => 'Views\UsuarioController', 'action' => 'login']);
$router->addRoute('/signup', ['controller' => 'Views\UsuarioController', 'action' => 'signup']);
$router->addRoute('/busqueda', ['controller' => 'Views\PublicacionController', 'action' => 'busqueda']);
$router->addRoute('/publicaciones', ['controller' => 'Views\PublicacionController', 'action' => 'publicaciones']);
$router->addRoute('/publicacion', ['controller' => 'Views\PublicacionController', 'action' => 'publicacion']);
$router->addRoute('/categorias', ['controller' => 'Views\AdminController', 'action' => 'categorias']);
$router->addRoute('/crear', ['controller' => 'Views\UsuarioController', 'action' => 'crear']);
$router->addRoute('/perfil', ['controller' => 'Views\UsuarioController', 'action' => 'perfil']);
$router->addRoute('/cuenta', ['controller' => 'Views\UsuarioController', 'action' => 'cuenta']);
$router->addRoute('/mundiales', ['controller' => 'Views\AdminController', 'action' => 'mundiales']);
$router->addRoute('/solicitudes', ['controller' => 'Views\AdminController', 'action' => 'solicitudes']);

// rutas para la API
$router->addRoute('/api/paises/obtener-todos', ['controller' => 'Api\PaisController', 'action' => 'obtenerTodos']);
$router->addRoute('/api/usuario/registrar-nuevo', ['controller' => 'Api\UsuarioController', 'action' => 'registrarNuevo']);

return $router;