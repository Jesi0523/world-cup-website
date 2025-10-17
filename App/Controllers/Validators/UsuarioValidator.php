<?php

namespace App\Controllers\Validators;

class UsuarioValidator
{
    /**
     * Valida los datos para el registro de un nuevo usuario.
     *
     * @param array $datos Los datos del formulario ($_POST).
     * @param array|null $archivo El archivo de la foto ($_FILES['foto']).
     * @return array Un array de errores. Vacío si no hay errores.
     */
    public function validarRegistro(array $datos, ?array $archivo): array    {
        $errors = [];

        // correo
        if (empty(trim($datos['correo']))) {
            $errors['correo'] = 'El correo es obligatorio.';
        } elseif (!filter_var($datos['correo'], FILTER_VALIDATE_EMAIL)) {
            $errors['correo'] = 'El formato del correo no es válido.';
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
        $archivoAvatar = $archivo ?? null;
        if (!$archivoAvatar || $archivoAvatar['error'] !== UPLOAD_ERR_OK) {
            $errors['foto'] = 'La foto de usuario es obligatoria.';
        } else {
               // validar tipo
               $tiposPermitidos = ['image/jpeg', 'image/png'];
               if (!in_array($archivoAvatar['type'], $tiposPermitidos)) {
                  $errors['foto'] = 'Solo se permiten imágenes en formato JPG o PNG.';
              }
        }
        
        return $errors;
    }

    /**
     * Valida los datos para el login
     * @param array $datos Los datos del formulario
     */
    public function validarLogin(array $datos): array
    {
        $errors = [];

        if (empty(trim($datos['correo'] ?? ''))) {
            $errors['correo'] = 'El correo es obligatorio.';
        } elseif (!filter_var($datos['correo'], FILTER_VALIDATE_EMAIL)) {
            $errors['correo'] = 'El formato del correo no es válido.';
        }

        if (empty($datos['contrasena'] ?? '')) {
            $errors['contrasena'] = 'La contraseña es obligatoria.';
        }

        return $errors;
    }
}


/* VALIDACIONES */

        /* // correo
        if (empty(trim($datos['correo']))) {
            $errors['correo'] = 'El correo es obligatorio.';
        } elseif (!filter_var($datos['correo'], FILTER_VALIDATE_EMAIL)) {
            $errors['correo'] = 'El formato del correo no es válido.';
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
        } */
        