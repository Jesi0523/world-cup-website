<?php
namespace App\Core;

use PDO;
use PDOException;

/**
 * Clase Database 
 * se conecta a la BD y proporciona metodos
 * seguro y organizado query -> bind -> execute/fetch.
 */
class Database
{
    private $dbh;  // manejador de la base de datos (PDO)
    private $stmt; // el objeto de la consulta preparada 
    private $error;

    public function __construct($config)
    {
        // construir el DSN
        $dsn = "mysql:host={$config['host']};port={$config['port']};dbname={$config['dbname']};charset={$config['charset']}";

        // configurar opciones para PDO
        $opciones = [
            PDO::ATTR_PERSISTENT => true,                 //  conexiones persistentes
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,  // excepciones en errores
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_OBJ, // devolver resultados como objetos
        ];

        // crear la instancia de PDO
        try {
            //$this->dbh = new PDO($dsn, $config['username'], $config['password'], $opciones);
            $this->dbh = new PDO($dsn, $config['username'], $config['password'], $opciones);
        } catch (PDOException $e) {
            $this->error = $e->getMessage();

            // cambiar a log desupues
            die('Error de conexion a la base de datos: ' . $this->error);
        }
    }

    /**
     * preparar la consulta SQL para su ejecucion.
     */
    public function query($sql): void
    {
        $this->stmt = $this->dbh->prepare($sql);
    }

    /**
     * vincula los valores a la consulta preparada
     * usar PDO::PARAM_LOB para blobs 
     */
    public function bind($param, $value, $type = null)
    {
        if (is_null($type)) {
            switch (true) {
                case is_int($value):
                    $type = PDO::PARAM_INT;
                    break;
                case is_bool($value):
                    $type = PDO::PARAM_BOOL;
                    break;
                case is_null($value):
                    $type = PDO::PARAM_NULL;
                    break;
                default:
                    $type = PDO::PARAM_STR;
            }
        }
        $this->stmt->bindValue($param, $value, $type);
    }

    /**
     * ejecuta la consulta preparada.
     */
    public function execute()
    {
        try {
            return $this->stmt->execute();
        } catch (PDOException $e) {
            // guarda el error y devuelve false
            $this->error = $e->getMessage();
            return false;
        }
    }

    /**
     * ejecuta y devuelve los registros del resultado.
     * @return array Un array de objetos.
     */
    public function registros()
    {
        // execute ya tiene try/catch pero fetchAll puede fallar si execute devolvió false
        try {
            if ($this->execute()) {
                return $this->stmt->fetchAll();
            }
            return []; // array vacío si execute falló

        } catch (PDOException $e) {
            $this->error = $e->getMessage();
            return [];
        }
    }

    /**
     * ejecuta y devuelve un solo registro del resultado.
     * * @return object|false Un objeto si se encuentra la fila, o false si no hay resultados o hubo un error.
     */
    public function registro(): object|false
    {
        try {
            if ($this->execute()) {
                return $this->stmt->fetch();
            }
            return false; // false si execute falló

        } catch (PDOException $e) {
            $this->error = $e->getMessage();
            return false;
        }
    }

    /**
     * PERMITE AL MODELO OBTENER EL ULTIMO ERROR
     */
    // TODO: REFACTOR DE LOS TRYCATCH EN MODELOS
    public function getError()
    {
        return $this->error;
    }

    /**
     * devuelve el numero de filas afectadas por la ultima operacion.
     * @return int
     */
    public function rowCount()
    {
        return $this->stmt->rowCount();
    }

    public function closeCursor()
    {
        if ($this->stmt) {
            $this->stmt->closeCursor();
        }
    }

}
?>