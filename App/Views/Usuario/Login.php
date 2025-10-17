<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>World Cup | Log In</title>
    <!-- Logo -->
    <link rel="icon" href="<?php echo $config['app']['public_url']; ?>/img/png/trofeo.png">

    <!-- Preload -->
    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/normalize.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/normalize.css" />

    <!-- Fuente de letra -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lato&display=swap" rel="stylesheet">

    <!-- Estilos -->
    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/header.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/header.css" />

    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/footer.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/footer.css" />

    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/login.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/login.css" />
  </head>
  <body>
    <div class="contenedor">
      <div class="overlay-sidebar" id="overlay-sidebar" role="presentation" aria-hidden="true"></div>
            
      <header class="header" id="header">
       </header>

       <aside class="sidebar">
       </aside>

      <main class="contenido">
        <div class="imagen">
            <!-- <img src="/img/png/fondo-vertical-copa.png" alt="mundial-2026"> -->
        </div>
        <div class="principal">
            <div class="contenedor-principal">
                <div class="logo-form">
                    <img src="<?php echo $config['app']['public_url']; ?>/img/png/FIFA_Logo.png" alt="logo-fifa">
                </div>
                <h1>¡Bienvenido de nuevo!</h1>
                <p>Accede para seguir escribiendo la historia de los mundiales.</p>
                <form id="formulario-login" action="#" method="post" enctype="multipart/form-data">
                    <div class="campo">
                        <label for="correo">Correo electrónico:</label>
                        <input name="correo" id="correo" type="text" placeholder="ejemplo@gmail.com">
                        <p class="error" id="error-correo">Debe llenar este campo</p>
                    </div>
                    <div class="campo">
                        <label for="contrasena">Contraseña:</label>
                        <div class="campo-contrasena" id="contenedor-contrasena">
                            <input name="contrasena" id="contrasena" type="password" placeholder="Escribe tu contraseña">
                            <button class="btn-ojo" id="ocultar-contrasena">
                                <svg class="ojo"  xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" width="24" height="24" stroke-width="1"> 
                                    <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"></path> 
                                    <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"></path> 
                                    <path d="M3 3l18 18"></path> 
                                </svg> 
                            </button>
                            <button class="btn-ojo" id="ver-contrasena">
                                <svg class="ojo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" width="24" height="24" stroke-width="1">
                                    <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"></path>
                                    <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"></path>
                                </svg>
                            </button>
                        </div>
                        <p class="error" id="error-contrasena">Debe llenar este campo</p>
                    </div>
                    <p class="error-cuenta">La cuenta que intenta ingresar no existe</p> 
                    <button class="btn-login" type="submit">Iniciar Sesión</button>
                    <div class="campo-registrar">
                        <p>¿No tienes una cuenta? <a href="<?php echo $config['app']['base_url']; ?>/signup">Regístrate</a></p>
                    </div>
                </form>
            </div>
        </div>
      </main>
    </div>
    <footer>
      <h2>Copyright © 2025 FIFA. Todos los derechos reservados.</h2>
    </footer>

    <script>
        const BASE_URL = "<?php echo $config['app']['base_url']; ?>";
        const BASE_PUBLIC_URL = "<?php echo $config['app']['public_url']; ?>";
    </script>
    <script src="<?php echo $config['app']['public_url']; ?>/js/navegacion.js" defer></script>
    <script src="<?php echo $config['app']['public_url']; ?>/js/sidebar.js"></script>
    <script src="<?php echo $config['app']['public_url']; ?>/js/login.js"></script>
  </body>
</html>
