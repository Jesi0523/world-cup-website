<?php

namespace App\Middlewares;

class MethodMiddleware {
    
    /**
     * Verifica que el metodo de la petición HTTP coincida con el permitido
     * @param string $method El metodo permitido ('GET', 'POST', 'PATCH')
     */
    public function handle($method) {
        if ($_SERVER['REQUEST_METHOD'] !== $method) {
            http_response_code(405); // Method Not Allowed
            header('Content-Type: application/json'); // Establece el encabezado para la respuesta JSON
            echo json_encode([
                'exito' => false,
                'mensaje' => 'Método no permitido. Se esperaba ' . $method . ' pero se recibió ' . $_SERVER['REQUEST_METHOD'] . '.'
            ]);
            exit();
        }
    }
}