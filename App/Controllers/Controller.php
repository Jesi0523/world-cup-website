<?php
// en app/controllers/Controller.php

// AHORA PERTENECE AL MISMO NAMESPACE QUE LOS OTROS CONTROLADORES
namespace App\Controllers;

class Controller {

    public function vista($vista, $datos = []) {
        // 1. Construimos una ruta absoluta desde la ubicación de ESTE archivo.
        extract($datos);
        
        $rutaVista = dirname(__DIR__) . '/views/' . $vista . '.php';

        if (file_exists($rutaVista)) {
            require_once $rutaVista;
        } else {
            die('Error: La vista no existe en la ruta: ' . $rutaVista);
        }
    }
    public function modelo($modelo) {
        $rutaModelo = dirname(__DIR__) . '/models/' . $modelo . '.php'; 

        if (file_exists($rutaModelo)) {
            require_once $rutaModelo;
            $nombreClaseModelo = 'App\\Models\\' . $modelo;
            return new $nombreClaseModelo();
        } else {
            die("Error: El archivo del modelo no existe en la ruta: " . $rutaModelo);
        }
    }

}
?>