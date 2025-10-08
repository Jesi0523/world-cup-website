<?php
$router = new \App\Core\Router;

$router->addRoute('/', ['controller' => 'MundialController', 'action' => 'index']);
$router->addRoute('/login', ['controller' => 'UsuarioController', 'action' => 'login']);
$router->addRoute('/signup', ['controller' => 'UsuarioController', 'action' => 'signup']);
$router->addRoute('/busqueda', ['controller' => 'PublicacionController', 'action' => 'busqueda']);
$router->addRoute('/publicaciones', ['controller' => 'PublicacionController', 'action' => 'publicaciones']);
$router->addRoute('/publicacion', ['controller' => 'PublicacionController', 'action' => 'publicacion']);
$router->addRoute('/categorias', ['controller' => 'AdminController', 'action' => 'categorias']);
$router->addRoute('/crear', ['controller' => 'UsuarioController', 'action' => 'crear']);
$router->addRoute('/perfil', ['controller' => 'UsuarioController', 'action' => 'perfil']);
$router->addRoute('/cuenta', ['controller' => 'UsuarioController', 'action' => 'cuenta']);
$router->addRoute('/mundiales', ['controller' => 'AdminController', 'action' => 'mundiales']);
$router->addRoute('/solicitudes', ['controller' => 'AdminController', 'action' => 'solicitudes']);
$router->addRoute("/{controller}/{action}");

// rutas para la API
$router->addRoute('/api/paises/obtener-todos', ['controller' => 'Api\PaisController', 'action' => 'obtenerTodos']);
$router->addRoute('/api/usuario/registrar-nuevo', ['controller' => 'Api\UsuarioController', 'action' => 'registrarNuevo']);

return $router;