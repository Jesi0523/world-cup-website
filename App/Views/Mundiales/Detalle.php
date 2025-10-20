<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>World Cup | Detalle Mundial</title>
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

    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/detalle.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/detalle.css" />

  </head>
  <body>
    <div class="contenedor">
      <div class="overlay-sidebar" id="overlay-sidebar" role="presentation" aria-hidden="true"></div>
      
      <header class="header" id="header">
       </header>

       <aside class="sidebar">
       </aside>

      <main class="contenido">
        <section class="encabezado">
          <h1>La pasión de los Mundiales en un solo lugar</h1>
          <p> Un espacio para los fanáticos del fútbol: encuentra datos, revive partidos y comparte tus publicaciones sobre el mayor espectáculo del fútbol.</p>
        </section>
        <section class="contenido-principal">
          <ul class="breadcrumb">
            <li>
              <a href="<?php echo $config['app']['base_url']; ?>/">Inicio</a>
            </li>
            <li>
              <!-- Es el simboolo de > -->
              <p>></p>
            </li>
            <li>
              <a id="actual-breadcrumb" href="<?php echo $config['app']['base_url']; ?>/detalle"
                >Detalle</a>
            </li>
        </ul>

          <div class="contenedor-mundiales" id="contenedorMundiales">

            <div class="mundiales" id="mundiales">
              
            </div>

          </div>
        
        </section>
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
    <script src="<?php echo $config['app']['public_url']; ?>/js/detalle.js"></script>
  </body>
</html>
