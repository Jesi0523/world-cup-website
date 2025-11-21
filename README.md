# world-cup-website

Un sitio web dinámico construido con **PHP** en una arquitectura **MVC (Modelo-Vista-Controlador)**. Este proyecto sirve como una infografía interactiva sobre la historia de los mundiales de la FIFA, permitiendo a los usuarios registrarse, publicar contenido e interactuar con las publicaciones de otros.

## Instalación y Ejecución Local

Sigue estos pasos para configurar y ejecutar el proyecto en tu entorno local (XAMPP)

### Clonar el Repositorio

Abre tu terminal (o Git Bash) y clona el proyecto en la carpeta de documentos web de XAMPP (generalmente `htdocs`):

```
cd C:/xampp/htdocs/
git clone https://github.com/Jesi0523/world-cup-website.git
cd world-cup-website
```

## Configuración de Base de Datos (MySQL)

Este proyecto requiere una base de datos local llamada db_world_cup.

1. Crear la BD: Abre MySQL Workbench o tu gestor preferido. Crea una base de datos vacía llamada db_world_cup.

2. Importar Tablas y Datos: Import y ejecuta los archivos .sql en la base de datos db_world_cup en el siguiente orden:
    - TablasIndices.sql
    - Funciones.sql
    - Views.sql
    - Triggers.sql
    - El resto de archivos que empiecen con SPs_xx.sql

## Configurar la Conexión a PHP

Las credenciales de acceso a la base de datos y la clave de la API externa se manejan a través del archivo de entorno .env para mayor seguridad.

1. Crear el archivo .env: Crea un nuevo archivo llamado .env en la siguiente ruta:

```
app\core
```

2. Añadir Credenciales: Copia y pega la siguiente estructura en .env, reemplazando los valores por tus credenciales de MySQL local y tu clave de API:

```
# CONFIGURACIÓN DE BASE DE DATOS Y CREDENCIALES DE API FOOTBALL
DATABASE_PASSWORD =  # Tu contraseña de MySQL
API_FOOTBALL_KEY = # CREDENCIALES DE API FOOTBALL
```

## Ejecución del Proyecto

Una vez que Apache y MySQL estén activos, accede a la aplicación a través de tu navegador:

```

http://localhost/world-cup-website/

```

## Estructura del Proyecto

El proyecto sigue una arquitectura MVC estricta:

/app: Contiene toda la lógica del back-end (Controladores, Modelos, Vistas, Router, middlewares).

/public: Contiene todos los archivos de acceso público (CSS, JavaScript) y los assets del frontend.

index.php: Es el único punto de entrada a la aplicación (Front Controller), encargado de inicializar el Dispatcher y el Router.

## API Football (Para Servicios Externos)

Este proyecto se integra con la API Football para obtener información específica de mundiales.

URL: https://www.api-football.com/
