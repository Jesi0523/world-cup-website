<?php

namespace App\Models;

use App\Core\Database;
use PDO;

/**
 * es la clase Modelo Base
 * se encarga de la conexion a la base de datos para que todos los modelos que hereden de ella tengan acceso
 */
class Model {
    
    /**
     * @var Database La instancia de la conexion a la base de datos
     * es protected para que las clases hijas puedan acceder a ella
     */
    protected $db;
    protected $api;

    public function __construct()
    {
        // carga el archivo de configuracion para obtener las credenciales de la BD
        $config = require __DIR__ . '/../core/config.php'; 

        // crea una nueva instancia de la clase Database 
        $this->db = new \App\Core\Database($config['db']['connection1']);
        $this->api = $config['api'];
    }
}
