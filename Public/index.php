<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

define('ROOT_PATH', dirname(__DIR__));
// Se encarga de encontrar LAS CLASES
spl_autoload_register(function ($class_name) {
    $path = str_replace('\\', '/', $class_name) . '.php';
    
    $file = ROOT_PATH . '/' . $path;
    if (file_exists($file)) {
        require_once $file;
    } else {
        echo "Autoloader intentó cargar: $file (No encontrado)<br>";
    }
});

$config = require_once(ROOT_PATH . '/App/Core/Config.php');
$path = $_GET['url'] ?? '/';
$router = new App\Core\Router;
require ROOT_PATH . '/Public/Routes.php';

$dispatcher = new App\Core\Dispatcher($router, $config);
$dispatcher->handle($path);