<?php

// Se encarga de encontrar todas tus clases.
spl_autoload_register(function ($class_name) {
    $path = str_replace('\\', '/', $class_name) . '.php';
    $file = __DIR__ . '/' . $path;
    if (file_exists($file)) {
        require_once $file;
    } else {
        echo "Autoloader intentó cargar: $file (No encontrado)<br>";
    }
});

$path = $_GET['url'] ?? '/';
require 'routes.php';

$dispatcher = new App\Core\Dispatcher($router);
$dispatcher->handle($path);

