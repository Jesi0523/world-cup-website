<?php

require 'app/core/Database.php';
require 'app/core/config.php';

use Core\Database;

$apiKey = '44180c80b8c210b00a8cbc01b647ad51'; 

$config = require './app/core/config.php';
$db = new Database($config['db']['connection1']);


function llenarPaisesDesdeApi($db, $apiKey) {
    echo "Iniciando el proceso de seeding...\n";

    $stmt = $db->query("SELECT COUNT(*) FROM pais");
    if ($stmt->fetchColumn() > 0) {
        echo "La tabla 'pais' ya tiene datos. Proceso cancelado.\n";
        return;
    }

    //LLAMADA AL API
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
        die("No se recibieron países del API. Revisa tu API Key.");
    }

    // INSERTAR EN LA BASE DE DATOS
    $sql = "INSERT INTO pais (nombre, codigo, bandera_url) VALUES (:nombre, :codigo, :bandera_url)";

    $contador = 0;
    foreach ($data['response'] as $pais) {
        if ($pais['name'] && $pais['code']) {
            try {
                $db->query($sql, [
                    ':nombre' => $pais['name'],
                    ':codigo' => $pais['code'],
                    ':bandera_url' => $pais['flag']
                ]);
                $contador++;
                echo "Insertado: " . $pais['name'] . "\n";
            } catch (PDOException $e) {
                if ($e->getCode() == '23000') {
                    echo "Omitiendo duplicado (ya existe): " . $pais['name'] . "\n";
                } else {
                    throw $e;
                }
            }
        }
    }
    
    echo "¡Proceso completado! Se insertaron " . $contador . " países.\n";
}


llenarPaisesDesdeApi($db, $apiKey);

?>