<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>World Cup | Admin Solicitudes</title>
    <!-- Logo -->
    <link rel="icon" href="<?php echo $config['app']['public_url']; ?>/img/png/trofeo.png" />

    <!-- Preload -->
    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/normalize.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/normalize.css" />

    <!-- Fuente de letra -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lato&display=swap"
      rel="stylesheet"
    />

    <!-- Estilos -->
    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/header.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/header.css" />

    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/footer.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/footer.css" />

    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/solicitudes.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/solicitudes.css" />
  </head>
  <body>
    <div class="contenedor">
      <div
        class="overlay-sidebar"
        id="overlay-sidebar"
        role="presentation"
        aria-hidden="true"
      ></div>
            
      <header class="header" id="header">
       </header>

       <aside class="sidebar">
       </aside>

      <main class="contenido">
        <h1>Administración de Publicaciones</h1>
        <section class="contenido-principal">
          <p>
            En este apartado encontrarás todas las publicaciones creadas por los
            usuarios. Como administrador, tu función es revisar cada una,
            aprobarlas o rechazarlas según corresponda. Solo las publicaciones
            aprobadas serán visibles al público, garantizando así calidad y
            confiabilidad en la información compartida.
          </p>
          <ul class="breadcrumb">
            <li>
              <a href="<?php echo $config['app']['base_url']; ?>/">Inicio</a>
            </li>
            <li>
              <!-- Es el simboolo de > -->
              <p>></p>
            </li>
            <li>
              <a id="actual-breadcrumb" href="<?php echo $config['app']['base_url']; ?>/solicitudes">Solicitudes</a>
            </li>
          </ul>
          <h2>Lista de publicaciones</h2>
          <div class="contenedor-publicaciones" id="contenedorPublicaciones">

            <div class="publicaciones" id="publicaciones">
              
              <!-- <div class="publicacion">
                <span class="id-publicacion">id</span>
                <img
                  src="/img/png/fondo-horizontal-copa.png"
                  alt="imagen-mundial-2026"
                />
                <div class="datos-publicacion">
                  <h1>Título de la publicación</h1>
                  <p>Mundial</p>
                  <p>Categoría</p>
                  <p>Selección</p>
                  <p>Fecha de la publicación</p>
                  <div class="datos-usuario">
                    <div class="foto-usuario">
                      <img src="/world-cup-website/Public/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario">user1</span>
                  </div>
                  <p>
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Error voluptas, fugiat fuga nesciunt aspernatur,
                    necessitatibus quasi ratione recusandae, tempora unde ex
                    pariatur eum fugit accusantium deleniti suscipit dolorem
                    aliquam quisquam.
                  </p>
                </div>
                <div class="botones-publicaciones">
                  <button class="btn-rechazar-publicacion">
                    <p>Rechazar</p>
                  </button>
                  <button class="btn-aprobar-publicacion">
                    <p>Aprobar</p>
                  </button>
                </div>
              </div> -->

            </div>
            
            <div class="paginacion">
              <button class="btn-publicaciones btn-publicaciones-anterior">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M15 6l-6 6l6 6" />
              </svg>
            </button>

              <span>1</span>

              <button class="btn-publicaciones btn-publicaciones-siguiente">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M9 6l6 6l-6 6" />
                </svg>
              </button>
            </div>

          </div>

          <div id="overlay" class="overlay"></div>

          <div id="mensajeAprobar" class="mensaje-aprobar">
            <button class="cerrar-mensaje">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                width="24"
                height="24"
                stroke-width="3"
              >
                <path d="M18 6l-12 12"></path>
                <path d="M6 6l12 12"></path>
              </svg>
            </button>
            <h2>
              ¿Estás seguro de que deseas aceptar la publicación?
            </h2>
            <p>Esta acción no se puede deshacer</p>
            <div class="botones-mensaje-aprobar">
              <button>Cancelar</button>
              <button>Aceptar</button>
            </div>
          </div>

          <div id="mensajeRechazar" class="mensaje-rechazar">
            <button class="cerrar-mensaje">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                width="24"
                height="24"
                stroke-width="3"
              >
                <path d="M18 6l-12 12"></path>
                <path d="M6 6l12 12"></path>
              </svg>
            </button>
            <h2>
              ¿Estás seguro de que deseas rechazar la publicación?
            </h2>
            <p>Esta acción no se puede deshacer</p>
            <div class="botones-mensaje-rechazar">
              <button>Cancelar</button>
              <button>Rechazar</button>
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
    <script src="<?php echo $config['app']['public_url']; ?>/js/solicitudes.js"></script>
  </body>
</html>
