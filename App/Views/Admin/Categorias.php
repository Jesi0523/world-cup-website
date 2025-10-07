<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>World Cup | Admin Categorías</title>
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

    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/categorias.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/categorias.css" />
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
        <h1>Administración de Categorías</h1>
        <section class="contenido-principal">
          <p>
            Desde aquí puedes crear, editar o eliminar las categorías que
            estarán disponibles en cada Mundial. Estas categorías permiten
            organizar las publicaciones de los usuarios. Mantén el listado
            actualizado para asegurar consistencia en toda la plataforma.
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
              <a id="actual-breadcrumb" href="<?php echo $config['app']['base_url']; ?>/categorias">Categorías</a>
            </li>
          </ul>
          <h2>Lista de categorías</h2>
          <div class="crear-categoria">
            <label for="nueva-categoria">Crea una categoría:</label>
            <input type="text" name="nueva-categoria" id="categoria" />
            <button class="btn-crear-categoria">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="currentColor"
                stroke="currentColor"
                stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0" />
                <path d="M9 12h6" />
                <path d="M12 9v6" />
              </svg>
            </button>
          </div>
          <div class="error-input-categoria">
            <p class="error" id="error-categoria">Debe llenar este campo</p>
          </div>
          <div class="contenedor-categorias" id="contenedorCategorias">

            <div class="categorias" id="categorias">

              <div class="categoria">
                <span class="id-categoria"></span>
                <input type="text" value="Categoría" disabled />
                <button class="btn-editar-categoria">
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
                    <path
                      d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"
                    />
                    <path
                      d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"
                    />
                    <path d="M16 5l3 3" />
                  </svg>
                </button>
                <button class="btn-eliminar-categoria">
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
                    <path d="M4 7l16 0" />
                    <path d="M10 11l0 6" />
                    <path d="M14 11l0 6" />
                    <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                    <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                  </svg>
                </button>

                <button class="btn-cancelar-cambio">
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
                    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    <path d="M10 10l4 4m0 -4l-4 4" />
                  </svg>
                </button>
                <button class="btn-confirmar-cambio">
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
                    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    <path d="M9 12l2 2l4 -4" />
                  </svg>

                </button>
              </div>

            </div>

            <div class="paginacion">
                <button class="btn-categorias btn-categorias-anterior">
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
  
                <button class="btn-categorias btn-categorias-siguiente">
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
        </section>

        <div id="overlay" class="overlay"></div>

        <div id="mensajeEditar" class="mensaje-editar">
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
          <h2>¿Estás seguro de que deseas editar la categoría "<span>Categoría</span>"?</h2>
          <p>Esta acción no se puede deshacer</p>
          <div class="botones-mensaje-editar">
            <button>Cancelar</button>
            <button>Editar</button>
          </div>
        </div>

        <div id="mensajeEliminar" class="mensaje-eliminar">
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
          <h2>¿Estás seguro de que deseas eliminar la categoría "<span>Categoría</span>"?</h2>
          <p>Esta acción no se puede deshacer</p>
          <div class="botones-mensaje-eliminar">
            <button>Cancelar</button>
            <button>Eliminar</button>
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
    <script src="<?php echo $config['app']['public_url']; ?>/js/categorias.js"></script>
  </body>
</html>
