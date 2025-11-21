<?php
$router = new \App\Core\Router;

/* VISTAS PUBLICAS */
/* LANDING */
$router->addRoute('/', [
    'controller' => 'Views\MundialController', 
    'action' => 'index'
]);

/* detalle del mundial */
$router->addRoute('/mundial/{id}', [
    'controller' => 'Views\MundialController', 
    'action' => 'detalle'
]);

/* login */
$router->addRoute('/login', [
    'controller' => 'Views\UsuarioController', 
    'action' => 'login', 
    'middleware' => 'guest'
]);

/* signup */
$router->addRoute('/signup', [
    'controller' => 'Views\UsuarioController', 
    'action' => 'signup', 
    'middleware' => 'guest'
]);

/*  PUBLICACIONES  */
/* Busqueda de publicaciones */
$router->addRoute('/busqueda', [
    'controller' => 'Views\PublicacionController', 
    'action' => 'busqueda'
]);

/* Publicaciones por mundial */
$router->addRoute('/mundial/{id}/publicaciones', [
    'controller' => 'Views\PublicacionController', 
    'action' => 'publicaciones'
]); // lista de publacuines dependiendo del nundial

/* Publicacion detalle */
$router->addRoute('/publicacion/{id}', [
    'controller' => 'Views\PublicacionController', 
    'action' => 'publicacion'
]); 

/* crear publicacion */
$router->addRoute('/crear', [
    'controller' => 'Views\PublicacionController', 
    'action' => 'crear', 
    'middleware' => 'auth'
]);

/* editar publicacion */
$router->addRoute('/publicacion/{id}/editar', [
    'controller' => 'Views\PublicacionController', 
    'action' => 'editar', 
    'middleware' => 'auth'
]);

/* ver perfil */
$router->addRoute('/perfil', [
    'controller' => 'Views\UsuarioController', 
    'action' => 'perfil', 
    'middleware' => 'auth'
]);

/* ver datos de la cuenta */
$router->addRoute('/cuenta', [
    'controller' => 'Views\UsuarioController', 
    'action' => 'cuenta', 
    'middleware' => 'auth'
]);

/* pagina categorias */
$router->addRoute('/categorias', [
    'controller' => 'Views\AdminController', 
    'action' => 'categorias', 
    'middleware' => 'admin'
]);

/* pagina administracion de mundiales */
$router->addRoute('/mundiales', [
    'controller' => 'Views\AdminController', 
    'action' => 'mundiales', 
    'middleware' => 'admin'
]);

/* pagina administracion de solicitudes */
$router->addRoute('/solicitudes', [
    'controller' => 'Views\AdminController', 
    'action' => 'solicitudes', 
    'middleware' => 'admin'
]);

// rutas para la API
//$router->addRoute('/api/paises/obtener-todos', ['controller' => 'Api\PaisController', 'action' => 'obtenerTodos', ' method' => 'GET']);

/* USUARIOS */
/* Nuevo usuario */
$router->addRoute('/api/usuario', [
    'controller' => 'Api\UsuarioController', 
    'action' => 'registrarNuevo', 
    'method' => 'POST'
]);

/* Iniciar sesion */
$router->addRoute('/api/usuario/login', [
    'controller' => 'Api\UsuarioController', 
    'action' => 'login', 
    'method' => 'POST', 
    'middleware' => 'guest'
]);

/* Cerrar sesion */
$router->addRoute('/api/usuario/logout', [
    'controller' => 'Api\UsuarioController', 
    'action' => 'logout', 
    'method' => 'POST', 
    'middleware' => 'auth'
]);

/* Obtener Avatar */
$router->addRoute('/api/usuario/avatar', [
    'controller' => 'Api\UsuarioController', 
    'action' => 'obtenerAvatar', 
    'method' => 'GET', 
    'middleware' => 'auth'
]);

/* Actualizar Perfil - IMG */
$router->addRoute('/api/usuario/perfil', [
    'controller' => 'Api\UsuarioController', 
    'action' => 'actualizarPerfil',
    'method' => 'POST', 
    'middleware' => 'auth'
]);

/* Actualizar Perfil - SIN IMG */
$router->addRoute('/api/usuario/perfil', [
    'controller' => 'Api\UsuarioController', 
    'action' => 'actualizarPerfil', 
    'method' => 'PATCH', 
    'middleware' => 'auth'
]);

/* Desactivar Cuenta */
$router->addRoute('/api/usuario/cuenta', [
    'controller' => 'Api\UsuarioController', 
    'action' => 'eliminarCuenta', 
    'middleware' => 'auth', 
    'method' => 'DELETE'
]);

/* No me acuerdo para q era lol, creo q era para el local storage o por ahi */
$router->addRoute('/api/session/status', [
    'controller' => 'Api\SessionController', 
    'action' => 'status', 
    'method' => 'GET'
]);

/* PAISES */
/* Obtener ciudaddes */
$router->addRoute('/api/mundial/ciudades', [
    'controller' => 'Api\MundialController', 
    'action' => 'obtenerCiudades', 
    'method' => 'GET', 
    'middleware' => 'auth'
]);

/* Obtener estadios */
$router->addRoute('/api/mundial/estadios', [
    'controller' => 'Api\MundialController', 
    'action' => 'obtenerEstadios', 
    'method' => 'GET', 
    'middleware' => 'auth'
]);


/* MUNDIALES */
/* Crear mundial */
$router->addRoute('/api/mundial', [
    'controller' => 'Api\MundialController', 
    'action' => 'crearMundial', 
    'method' => 'POST', 
    'middleware' => 'admin'
]);

/* Actualizar mundial - IMG */
$router->addRoute('/api/mundial/{id}', [
    'controller' => 'Api\MundialController', 
    'action' => 'actualizarMundial', 
    'method' =>'POST' ,
    'middleware' => 'admin'
]);

/* Actualizar mundial - SIN IMG */
$router->addRoute('/api/mundial/{id}', [
    'controller' => 'Api\MundialController', 
    'action' => 'actualizarMundial', 
    'method' =>'PATCH' ,
    'middleware' => 'admin'
]);

/* Obtener mundiales */
$router->addRoute('/api/mundial', [
    'controller' => 'Api\MundialController', 
    'action' => 'obtenerMundial', 
    'method' => 'GET'
]);


/* CATEGORIAS */
/* traer categorias */
$router->addRoute('/api/categoria', [
    'controller' => 'Api\CategoriaController', 
    'action' => 'obtenerCategorias', 
    'method' => 'GET'
]);

/* crear categoria */
$router->addRoute('/api/categoria', [
    'controller' => 'Api\CategoriaController', 
    'action' => 'crearCategoria', 
    'method' => 'POST', 
    'middleware' => 'admin'
]);

/* renombrar categoria */
$router->addRoute('/api/categoria/{id}', [
    'controller' => 'Api\CategoriaController', 
    'action' => 'renombrarCategoria', 
    'method' => 'PATCH', 
    'middleware' => 'admin'
]);

/* descativar categoria */
$router->addRoute('/api/categoria/{id}', [
    'controller' => 'Api\CategoriaController', 
    'action' => 'desactivarCategoria', 
    'method' => 'DELETE', 
    'middleware' => 'admin'
]);


/* PUBLICACIONES */
/* crear publicacion */
$router->addRoute('/api/publicacion', [
    'controller' => 'Api\PublicacionController', 
    'action' => 'crearPublicacion', 
    'method' => 'POST', 
    'middleware' => 'auth'
]);

/* traer publicaciones */
$router->addRoute('/api/publicacion', [
    'controller' => 'Api\PublicacionController', 
    'action' => 'obtenerPublicaciones', 
    'method' => 'GET'
]);

/* buscar publicaciones */
$router->addRoute('/api/publicacion/busqueda', [
    'controller' => 'Api\PublicacionController', 
    'action' => 'buscarPublicaciones', 
    'method' => 'GET'
]);

/* rechazar publicacion */
$router->addRoute('/api/publicacion/{id}/rechazar', [
    'controller' => 'Api\PublicacionController', 
    'action' => 'rechazarPublicaciones', 
    'method' => 'POST', 
    'middleware' => 'admin'
]);

/* aprobar publicacion */
$router->addRoute('/api/publicacion/{id}/aprobar', [
    'controller' => 'Api\PublicacionController', 
    'action' => 'aprobarPublicaciones', 
    'method' => 'POST', 
    'middleware' => 'admin'
]);

/* actualizar publicacion CON IMG*/
$router->addRoute('/api/publicacion/{id}', [
    'controller' => 'Api\PublicacionController', 
    'action' => 'actualizarPublicacion', 
    'method' => 'POST', 
    'middleware' => 'auth'
]);


/* INTERACCIONES */
/* Like */
$router->addRoute('/api/publicacion/{id}/reaccion', [
    'controller' => 'Api\InteraccionController', 
    'action' => 'registrarReaccion', 
    'method' => 'POST', 
    'middleware' => 'auth'
]);

/* Ver quienes dieron Like */
$router->addRoute('/api/publicacion/{id}/likes', [
    'controller' => 'Api\InteraccionController', 
    'action' => 'obtenerUsuariosConLikes', 
    'method' => 'GET', 
    'middleware' => 'auth'
]);

/* Ver quienes comentaron */
$router->addRoute('/api/publicacion/{id}/comentadores', [
    'controller' => 'Api\InteraccionController', 
    'action' => 'obtenerUsuariosConComentarios', 
    'method' => 'GET', 
    'middleware' => 'auth'
]);

/* crear comentario */
$router->addRoute('/api/publicacion/{id}/comentario', [
    'controller' => 'Api\InteraccionController', 
    'action' => 'crearComentario', 
    'method' => 'POST', 
    'middleware' => 'auth'
]);

/* ver comentarios */
$router->addRoute('/api/publicacion/{id}/comentarios', [
    'controller' => 'Api\InteraccionController', 
    'action' => 'obtenerComentarios', 
    'method' => 'GET'
]);

/* desactivar comentarios */
$router->addRoute('/api/publicacion/{id}/comentario', [
    'controller' => 'Api\InteraccionController', 
    'action' => 'eliminarComentario', 
    'method' => 'DELETE', 
    'middleware' => 'admin'
]);

/* contar visualizaciones */
$router->addRoute('/api/publicacion/{id}/visualizacion', [
    'controller' => 'Api\InteraccionController', 
    'action' => 'registrarVisualizacion', 
    'method' => 'POST'
]);

/* PARA DEPURAR, NO USAR*/
$router->addRoute('/forzar-logout', [
    'controller' => 'Api\UsuarioController',
    'action' => 'forzarLogout'
]);

return $router;