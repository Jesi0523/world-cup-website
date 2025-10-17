<?php
define('ROOT_PATH', __DIR__);


$_SERVER['HTTP_HOST'] = 'localhost';
$_SERVER['REQUEST_URI'] = '/';

$config = require ROOT_PATH . '/App/Core/config.php';
require_once ROOT_PATH . '/App/Core/Database.php';

$apiKey = '44180c80b8c210b00a8cbc01b647ad51'; 

$db = new App\Core\Database($config['db']['connection1']);


function llenarPaisesDesdeApi($db, $apiKey) {
    echo "Iniciando el proceso de seeding...\n";

    try {
        $db->query("SELECT COUNT(*) as total FROM pais");
        $resultado = $db->registro(); 
        
        if ($resultado && $resultado->total > 0) {
            echo "La tabla 'pais' ya tiene datos. Proceso cancelado.\n";
            return;
        }

        // LLAMADA AL API
        $curl = curl_init();
        curl_setopt_array($curl, [
            CURLOPT_URL => "https://v3.football.api-sports.io/countries",
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_HTTPHEADER => [
                "x-rapidapi-host: v3.football.api-sports.io",
                "x-rapidapi-key: " . $apiKey
            ],
        ]);
        $response = curl_exec($curl);
        curl_close($curl);
        
        // PROCESAR JSON
        $data = json_decode($response, true);
        if (empty($data['response'])) {
            die("No se recibieron países del API. Revisa tu API Key o los créditos disponibles.\n");
        }

        $sql = "INSERT INTO pais (nombre, codigo, bandera_url) VALUES (:nombre, :codigo, :bandera_url)";
        $contador = 0;

        foreach ($data['response'] as $pais) {
            if (!empty($pais['name']) && !empty($pais['code'])) {
                try {
                    $db->query($sql);
                    $db->bind(':nombre', $pais['name']);
                    $db->bind(':codigo', $pais['code']);
                    $db->bind(':bandera_url', $pais['flag']);
                    $db->execute();
                    
                    $contador++;
                    echo "Insertado: " . $pais['name'] . "\n";
                } catch (PDOException $e) {
                    if ($e->getCode() == '23000') { 
                        echo "Omitiendo duplicado (ya existe): " . $pais['name'] . "\n";
                    } else {
                        echo "Error al insertar " . $pais['name'] . ": " . $e->getMessage() . "\n";
                    }
                }
            }
        }
        
        echo "¡Proceso completado! Se insertaron " . $contador . " países.\n";

    } catch (PDOException $e) {
        die("Error de base de datos: " . $e->getMessage() . "\n");
    }
}

// Ejecutamos la función
llenarPaisesDesdeApi($db, $apiKey);

?>