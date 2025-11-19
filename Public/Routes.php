<?php
$router = new \App\Core\Router;

$router->addRoute('/', ['controller' => 'Views\MundialController', 'action' => 'index']);
$router->addRoute('/detalle/{id}', ['controller' => 'Views\MundialController', 'action' => 'detalle']);
$router->addRoute('/login', ['controller' => 'Views\UsuarioController', 'action' => 'login', 'middleware' => 'guest']);
$router->addRoute('/signup', ['controller' => 'Views\UsuarioController', 'action' => 'signup', 'middleware' => 'guest']);
$router->addRoute('/busqueda', ['controller' => 'Views\PublicacionController', 'action' => 'busqueda']);
$router->addRoute('/publicaciones/{id}', ['controller' => 'Views\PublicacionController', 'action' => 'publicaciones']); // lista de publacuines dependiendo del nundial
$router->addRoute('/publicacion/{id}', ['controller' => 'Views\PublicacionController', 'action' => 'publicacion']); //es el detalle de una publi
$router->addRoute('/categorias', ['controller' => 'Views\AdminController', 'action' => 'categorias', 'middleware' => 'admin']);
$router->addRoute('/crear', ['controller' => 'Views\PublicacionController', 'action' => 'crear', 'middleware' => 'auth']);
$router->addRoute('/editar-publicacion/{id}', ['controller' => 'Views\PublicacionController', 'action' => 'editar', 'middleware' => 'auth']);
$router->addRoute('/perfil', ['controller' => 'Views\UsuarioController', 'action' => 'perfil', 'middleware' => 'auth']);
$router->addRoute('/cuenta', ['controller' => 'Views\UsuarioController', 'action' => 'cuenta', 'middleware' => 'auth']);
$router->addRoute('/mundiales', ['controller' => 'Views\AdminController', 'action' => 'mundiales', 'middleware' => 'admin']);
$router->addRoute('/solicitudes', ['controller' => 'Views\AdminController', 'action' => 'solicitudes', 'middleware' => 'admin']);

// rutas para la API
//$router->addRoute('/api/paises/obtener-todos', ['controller' => 'Api\PaisController', 'action' => 'obtenerTodos', ' method' => 'GET']);

$router->addRoute('/api/usuario/registrar-nuevo', ['controller' => 'Api\UsuarioController', 'action' => 'registrarNuevo', 'middleware' => 'guest', 'method' => 'POST']);
$router->addRoute('/api/usuario/login', ['controller' => 'Api\UsuarioController', 'action' => 'login', 'middleware' => 'guest', 'method' => 'POST']);
$router->addRoute('/api/usuario/logout', ['controller' => 'Api\UsuarioController', 'action' => 'logout', 'middleware' => 'auth', 'method' => 'POST']);
$router->addRoute('/api/usuario/avatar', ['controller' => 'Api\UsuarioController', 'action' => 'obtenerAvatar', 'method' => 'GET', 'middleware' => 'auth']);
$router->addRoute('/api/usuario/actualizarPerfil', ['controller' => 'Api\UsuarioController', 'action' => 'actualizarPerfil', 'middleware' => 'auth']);
$router->addRoute('/api/usuario/eliminarCuenta', ['controller' => 'Api\UsuarioController', 'action' => 'eliminarCuenta', 'middleware' => 'auth', 'method' => 'PATCH']);

$router->addRoute('/api/session/status', ['controller' => 'Api\SessionController', 'action' => 'status', 'method' => 'GET']);

$router->addRoute('/api/mundial/obtener-ciudades', ['controller' => 'Api\MundialController', 'action' => 'obtenerCiudades', 'method' => 'GET', 'middleware' => 'auth']);
$router->addRoute('/api/mundial/obtener-estadios', ['controller' => 'Api\MundialController', 'action' => 'obtenerEstadios', 'method' => 'GET', 'middleware' => 'auth']);

$router->addRoute('/api/mundial/crear', ['controller' => 'Api\MundialController', 'action' => 'crearMundial', 'method' => 'POST', 'middleware' => 'admin']);
$router->addRoute('/api/mundial/actualizar', ['controller' => 'Api\MundialController', 'action' => 'actualizarMundial', 'middleware' => 'admin', 'method' => 'POST']);
$router->addRoute('/api/mundial/obtener', ['controller' => 'Api\MundialController', 'action' => 'obtenerMundial', 'method' => 'GET']);

$router->addRoute('/api/categoria/obtener-categorias', ['controller' => 'Api\CategoriaController', 'action' => 'obtenerCategorias', 'method' => 'GET']);
$router->addRoute('/api/categoria/crear', ['controller' => 'Api\CategoriaController', 'action' => 'crearCategoria', 'method' => 'POST', 'middleware' => 'admin']);
$router->addRoute('/api/categoria/renombrar-categoria', ['controller' => 'Api\CategoriaController', 'action' => 'renombrarCategoria', 'method' => 'POST', 'middleware' => 'admin']);
$router->addRoute('/api/categoria/desactivar-categoria', ['controller' => 'Api\CategoriaController', 'action' => 'desactivarCategoria', 'method' => 'POST', 'middleware' => 'admin']);

$router->addRoute('/api/publicacion/crear-publicacion', ['controller' => 'Api\PublicacionController', 'action' => 'crearPublicacion', 'method' => 'POST', 'middleware' => 'auth']);
$router->addRoute('/api/publicacion/obtener-publicacion', ['controller' => 'Api\PublicacionController', 'action' => 'obtenerPublicaciones', 'method' => 'GET']);
$router->addRoute('/api/publicacion/rechazar-publicacion', ['controller' => 'Api\PublicacionController', 'action' => 'rechazarPublicaciones', 'method' => 'POST', 'middleware' => 'admin']);
$router->addRoute('/api/publicacion/aprobar-publicacion', ['controller' => 'Api\PublicacionController', 'action' => 'aprobarPublicaciones', 'method' => 'POST', 'middleware' => 'admin']);
$router->addRoute('/api/publicacion/buscar-publicacion', ['controller' => 'Api\PublicacionController', 'action' => 'buscarPublicaciones', 'method' => 'GET']);
$router->addRoute('/api/publicacion/actualizar-publicacion', ['controller' => 'Api\PublicacionController', 'action' => 'actualizarPublicacion', 'method' => 'POST', 'middleware' => 'auth']);

$router->addRoute('/api/interaccion/toggle-reaccion', ['controller' => 'Api\InteraccionController', 'action' => 'togglePublicacionReaccion', 'method' => 'POST', 'middleware' => 'auth']);
$router->addRoute('/api/interaccion/obtener-usuarios-likes', ['controller' => 'Api\InteraccionController', 'action' => 'obtenerUsuariosConLikes', 'method' => 'GET', 'middleware' => 'auth']);
$router->addRoute('/api/interaccion/obtener-usuarios-comentarios', ['controller' => 'Api\InteraccionController', 'action' => 'obtenerUsuariosConComentarios', 'method' => 'GET', 'middleware' => 'auth']);
$router->addRoute('/api/interaccion/crear-comentario', ['controller' => 'Api\InteraccionController', 'action' => 'crearComentario', 'method' => 'POST', 'middleware' => 'auth']);
$router->addRoute('/api/interaccion/obtener-comentarios', ['controller' => 'Api\InteraccionController', 'action' => 'obtenerComentarios', 'method' => 'GET']);
$router->addRoute('/api/interaccion/eliminar-comentario', ['controller' => 'Api\InteraccionController', 'action' => 'eliminarComentario', 'method' => 'POST', 'middleware' => 'admin']);
$router->addRoute('/api/interaccion/registrar-visualizacion', ['controller' => 'Api\InteraccionController', 'action' => 'registrarVisualizacion', 'method' => 'POST']);

/* PARA DEPURAR, NO USAR*/
$router->addRoute('/forzar-logout', [
    'controller' => 'Api\UsuarioController',
    'action' => 'forzarLogout'
]);

return $router;