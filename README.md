# world-cup-website

Un sitio web dinámico construido con PHP en una arquitectura MVC. Este proyecto sirve como una infografía interactiva sobre la historia de los mundiales de la FIFA, permitiendo a los usuarios registrarse, publicar contenido e interactuar con las publicaciones de otros.

## Instalación y Configuración

```
cd C:/xampp/htdocs/
git clone https://github.com/Jesi0523/world-cup-website.git
cd world-cup-website
```

## Crear la Base de Datos y Tablas

Importa el archivo db_world_cup.sql en tu gestor de base de datos.

## Configurar la Conexión

Abre el archivo app/core/config.php y checa de que tus credenciales de acceso a la base de datos sean correctas para tu entorno local.

### Poblar Datos de Paises

Este es un paso que se realiza una sola vez para llenar la tabla de países con los datos de un API externa.

-   Configurar API Key
-   Ejecutar el Script:
    -   php seed_paises.php


## Estructura del Proyecto

-   /app: Contiene toda la lógica del back-end (Controladores, Modelos, Vistas, Router, apis, etc.).
-   /public: Contiene todos los archivos de acceso público (CSS, JavaScript, imágenes).
-   index.php: Es el único punto de entrada a la aplicación (Front Controller).

## API Football

-   URL -> https://www.api-football.com/
-   Dashboard API -> https://dashboard.api-football.com/login/

### Restricciones

-   Solo 10 request por minuto
-   Solo 100 request por hora
