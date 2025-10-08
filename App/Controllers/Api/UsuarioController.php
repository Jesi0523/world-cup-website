<?php

namespace App\Controllers\Api;

Class UsuarioController extends Controller{
    private $usuarioModel;
    public function __construct(array $config){
        parent::__construct($config);
        $this->usuarioModel = $this->modelo('Usuario');
    }

    public function registrarNuevo(){
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
            http_response_code(405); // Method Not Allowed
            echo json_encode(['error' => 'Método no permitido.']);
            return;
        }
    
        $errors = [];
        $datos = $_POST;  
        $archivoAvatar = $_FILES['foto'] ?? null;

        /* VALIDACIONES */

        // correo
        if (empty(trim($datos['correo']))) {
            $errors['correo'] = 'El correo es obligatorio.';
        } elseif (!filter_var($datos['correo'], FILTER_VALIDATE_EMAIL)) {
            $errors['correo'] = 'El formato del correo no es válido.';
        } elseif ($this->usuarioModel->emailExiste($datos['correo'])) {
            $errors['correo'] = 'Este correo electrónico ya está registrado.';
        }

        // contraseña
        if (empty($datos['contrasena'])) {
            $errors['contrasena'] = 'La contraseña es obligatoria.';
        } else {
            if (strlen($datos['contrasena']) < 8) {
                $errors['contrasena'] = 'La contraseña debe tener al menos 8 caracteres.';
            }
            if (!preg_match('/[A-Z]/', $datos['contrasena'])) {
                $errors['contrasena'] = 'La contraseña debe contener al menos una mayúscula.';
            }
            if (!preg_match('/[a-z]/', $datos['contrasena'])) {
                $errors['contrasena'] = 'La contraseña debe contener al menos una minúscula.';
            }
            if (!preg_match('/[0-9]/', $datos['contrasena'])) {
                $errors['contrasena'] = 'La contraseña debe contener al menos un número.';
            }
            if (!preg_match('/[^a-zA-Z0-9]/', $datos['contrasena'])) {
                $errors['contrasena'] = 'La contraseña debe contener al menos un símbolo.';
            }
            if ($datos['contrasena'] !== $datos['confirmar-contrasena']) {
                $errors['confirmar-contrasena'] = 'Las contraseñas no coinciden.';
            }
        }

        // nombres y apellidos
        if (empty(trim($datos['nombre']))) {
            $errors['nombre'] = 'El nombre es obligatorio.';
        } elseif (!preg_match('/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/u', $datos['nombre'])) {
            $errors['nombre'] = 'El nombre solo puede contener letras y espacios.';
        }
        
        if (empty(trim($datos['apellido-paterno']))) {
            $errors['apellido-paterno'] = 'El apellido paterno es obligatorio.';
        } elseif (!preg_match('/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/u', $datos['apellido-paterno'])) {
            $errors['apellido-paterno'] = 'El apellido paterno solo puede contener letras y espacios.';
        }
        
        if (empty(trim($datos['apellido-materno']))) {
            $errors['apellido-materno'] = 'El apellido materno es obligatorio.';
        } elseif (!preg_match('/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/u', $datos['apellido-materno'])) {
            $errors['apellido-materno'] = 'El apellido materno solo puede contener letras y espacios.';
        }

        // fecha de nacimiento
        if(empty($datos['nacimiento'])){
            $errors['nacimiento'] = 'La fecha de nacimiento es obligatoria';
        } else {
            $fechaNacimiento = new \DateTime($datos['nacimiento']);
            $hoy = new \DateTime();
            $fechaMinima = clone $fechaNacimiento;
            $fechaMinima->modify('+12 years');

            if ($fechaNacimiento > $hoy) {
            $errors['nacimiento'] = 'La fecha de nacimiento no puede ser en el futuro.';
            } elseif ($hoy < $fechaMinima) {
                $errors['nacimiento'] = 'Debes tener al menos 12 años para registrarte.';
            }
        }

        //selects
        if (empty($datos['pais'])) $errors['pais'] = 'Debes seleccionar un país.';
        if (empty($datos['nacionalidad'])) $errors['nacionalidad'] = 'Debes seleccionar una nacionalidad.';
        if (empty($datos['genero'])) $errors['genero'] = 'Debes seleccionar un género.';

        // avatar
        $archivoAvatar = $_FILES['foto'] ?? null;
        if (!$archivoAvatar || $archivoAvatar['error'] !== UPLOAD_ERR_OK) {
            $errors['foto'] = 'La foto de usuario es obligatoria.';
        } else {
               // validar tipo
               $tiposPermitidos = ['image/jpeg', 'image/png'];
               if (!in_array($archivoAvatar['type'], $tiposPermitidos)) {
                  $errors['foto'] = 'Solo se permiten imágenes en formato JPG o PNG.';
              }
        }
        
        if (!empty($errors)) {
            http_response_code(400); // Bad Request
            echo json_encode(['success' => false, 'errors' => $errors]);
        } else {
            //blob
            $avatarData = file_get_contents($archivoAvatar['tmp_name']);
            $datos['contrasena'] = password_hash($datos['contrasena'], PASSWORD_DEFAULT);

            $resultado = $this->usuarioModel->registrarUsuario($datos, $avatarData);

            if ($resultado) {
                http_response_code(201); // Created
                echo json_encode(['success' => true, 'mensaje' => 'Usuario registrado con éxito']);
            } else {
                http_response_code(500); // Internal Server Error
                echo json_encode(['success' => false, 'mensaje' => 'Error al registrar el usuario']);
            }
        }

    }

}

?>