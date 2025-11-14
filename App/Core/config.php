<?php

/**
 * este archivo se encarga de la configuracion principal de la aplicacion
 * conexion a la base de datos y la definicion de las URLs base
 */

$env = parse_ini_file(filename: '.env');
$db_password = $env["DATABASE_PASSWORD"];
$apiFootballKey = $env["API_FOOTBALL_KEY"];
// determina si la conexion es HTTPS o HTTP
$protocolo = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? "https://" : "http://";

//nombre del host (localhost o www.////.com)
$host = $_SERVER['HTTP_HOST'];
$db_puerto = '3306';

// define la URL base del proyecto dependiendo del entorno
if ($host === 'localhost') {
    // Si estamos en XAMPP, la URL base incluye la carpeta del proyecto
    $baseUrl = $protocolo . $host . '/world-cup-website';
    //$db_puerto = '3307';
    //$host = '127.0.0.1';
} else {
    // si estamos en un servidor de produccion la URL base es simplemente el dominio (no lo he probado en un servidor real, pero deberia funcionar (o no))
    $baseUrl = $protocolo . $host;
}

// devuelve un array asociativo(de q con nombres) con toda la configuracion
return [
    /**
     * configuracion de la BD
     * aqui se definen los parámetros para conectarse a MySQL, aqui le cambias tu usuario y contraseña, 2050205 2050328
     */
    'db' => [
        'connection1' => [
            'host' => $host,
            'port' => $db_puerto,
            'dbname' => 'db_world_cup',
            'username' => 'root',
            'password' => $db_password,
            'charset' => 'utf8mb4',
        ]
    ],

    /**
     * configuracion de la aplicacion
     * contiene las URLs base que se usaran en las vistas y el codigo
     */
    'app' => [
        'base_url' => $baseUrl,
        'public_url' => $baseUrl . '/public'
    ],

    'api' => [
        'base_url' => 'https://v3.football.api-sports.io/',
        'headers' => [
            'x-apisports-key' => $apiFootballKey
        ]

    ],
];