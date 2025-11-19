<?php

namespace App\Controllers\Validators;

class PublicacionValidator
{
    public function validarEdicion(array $datos, ?array $archivos): array
    {
        $errors = [];

        // TITULO
        if (empty(trim($datos['titulo'] ?? ''))) {
            $errors['titulo'] = 'El título es obligatorio.';
        } elseif (strlen(trim($datos['titulo'])) > 150) {
            $errors['titulo'] = 'El título no debe exceder los 150 caracteres.';
        }

        // DESCRIPCION
        if (empty(trim($datos['descripcion'] ?? ''))) {
            $errors['descripcion'] = 'La descripción es obligatoria.';
        } elseif (strlen(trim($datos['descripcion'])) > 1500) {
            $errors['descripcion'] = 'La descripción no debe exceder los 1,500 caracteres.';
        }

        // MUNDIAL
        if (empty($datos['mundial'] ?? '')) {
            $errors['mundial'] = 'Debes seleccionar un Mundial.';
        }

        // CATEGORIAS (array de ids)
        $categorias = $datos['categoria'] ?? [];
        if (empty($categorias) || !is_array($categorias)) {
            $errors['categoria'] = 'Debes seleccionar al menos una categoría.';
        }

        // MULTIMEDIA
        $archivosValidos = 0;
        $tiposPermitidos = ['image/jpeg', 'image/png', 'image/webp', 'video/mp4', 'video/quicktime', 'video/webm']; // Tipos comunes

        if (!$archivos || empty($archivos['name'])) {
            $errors['multimedia'] = 'Debes adjuntar al menos un archivo multimedia.';
        } else {
            $cantidad_archivos = count($archivos['name']);

            if ($cantidad_archivos < 1 || $cantidad_archivos > 3) {
                $errors['multimedia'] = 'Solo puedes adjuntar entre 1 y 3 archivos.';
            } else {
                for ($i = 0; $i < $cantidad_archivos; $i++) {

                    if ($archivos['error'][$i] === UPLOAD_ERR_OK) {
                        $archivosValidos++;

                        if (!in_array($archivos['type'][$i], $tiposPermitidos)) {
                            $errors['multimedia'] = 'Solo se permiten imágenes (JPG, PNG, WEBP) o videos (MP4, MOV, WEBM).';
                            break;
                        }
                    }

                    if ($archivosValidos === 0) {
                        $errors['multimedia'] = 'Error al subir los archivos. Asegúrate de que no son demasiado grandes.';
                    }
                }
            }
        }

        return $errors;
    }

}