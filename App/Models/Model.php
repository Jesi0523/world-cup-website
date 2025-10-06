<?php

namespace App\Models;

use App\Core\Database;
use PDO;

/**
 * Esta es la clase Modelo Base.
 * Se encarga de la conexión a la base de datos para que todos los
 * modelos que hereden de ella tengan acceso.
 */
class Model {
    
    /**
     * @var Database La instancia de la conexión a la base de datos.
     * Es 'protected' para que las clases hijas puedan acceder a ella.
     */
    protected $db;

    public function __construct()
    {
        $config = require __DIR__ . '/../core/config.php';
        
        // Asumiendo que tu clase Database está en el namespace App\Core
        $this->db = new \App\Core\Database($config['db']['connection1']);
    }
}
