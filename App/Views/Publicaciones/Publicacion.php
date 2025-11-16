<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>World Cup | Publicacion</title>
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

    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/publicacion.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/publicacion.css" />
  </head>
  <body>
    <div class="contenedor">
      <div class="overlay-sidebar" id="overlay-sidebar" role="presentation" aria-hidden="true"></div>
            
      <header class="header" id="header">
       </header>

       <aside class="sidebar">
       </aside>

      <main class="contenido">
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
              <a href="<?php echo $config['app']['base_url']; ?>/publicaciones">Mundial 2026</a>
            </li>
            <li>
              <!-- Es el simboolo de > -->
              <p>></p>
            </li>
            <li>
              <a id="actual-breadcrumb" href="<?php echo $config['app']['base_url']; ?>/publicacion"
                >Publicación</a
              >
            </li>
          </ul>
          <div class="publicaciones">

            <div class="contenedor-publicacion">
              <p class="id-publicacion"></p>
              <div class="info">
                <div class="foto-usuario">
                  <img src="<?php echo $config['app']['public_url']; ?>/img/png/invitado.png" alt="foto-usuario" />
                </div>
                <span class="usuario">user1</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="#E1F7E7"
                  stroke="#E1F7E7"
                  stroke-width="1"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                </svg>
                <span class="fecha-publicacion">15/08/2025</span>
              </div>
              <div class="publicacion">
                <h1 class="titulo-publicacion">Argentina Campeón del mundo</h1>
                <p class="descripcion-publicacion">
                  Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et
                  massa mi. Aliquam in hendrerit urna. Pellentesque sit amet
                  sapien fringilla, mattis ligula consectetur, ultrices mauris.
                  Maecenas vitae mattis tellus. Nullam quis imperdiet augue.
                  Vestibulum auctor ornare leo, non suscipit magna interdum eu.
                  Curabitur pellentesque nibh nibh, at maximus ante fermentum
                  sit amet. Pellentesque commodo lacus at sodales sodales.
                  Quisque sagittis orci ut diam condimentum, vel euismod erat
                  placerat. In iaculis arcu eros, eget tempus orci facilisis id.
                  Praesent lorem orci, mattis non efficitur id, ultricies vel
                  nibh. Sed volutpat lacus vitae gravida viverra.
                </p>
                <div class="contenedor-multimedia">
                  <button class="btn-multimedia btn-multimedia-anterior">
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

                  <div class="multimedia-publicacion">
                    <img
                      src="<?php echo $config['app']['public_url']; ?>/img/png/fondo-horizontal-copa.png"
                      alt="multimedia-publicacion"
                    />
                  </div>

                  <button class="btn-multimedia btn-multimedia-siguiente">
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
              <div class="botones-publicacion">
                <button class="btn-like-publicacion">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="#171717"
                    stroke="currentColor"
                    stroke-width="1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"
                    />
                  </svg>
                  <span class="numero-likes-publicacion">850</span>
                </button>
                <button class="btn-comentarios-publicacion">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <!-- Relleno del svg -->
                    <path
                      d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z"
                      fill="#171717"
                    />
                    <!-- Tres puntos -->
                    <circle
                      cx="8"
                      cy="11"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                    <circle
                      cx="12"
                      cy="11"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                    <circle
                      cx="16"
                      cy="11"
                      r="1"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>
                  <span class="numero-comentarios-publicacion">850</span>
                </button>
              </div>
              <div class="comentarios-publicacion">

                <div class="contenedor-comentario">
                  <span class="id-comentario">id</span>
                  <div class="info-comentario">
                    <div class="foto-usuario-comentario">
                      <img src="<?php echo $config['app']['public_url']; ?>/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-comentario">user1</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="#E1F7E7"
                      stroke="#E1F7E7"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    </svg>
                    <span class="fecha-comentario">15/08/2025</span>
                  </div>
                  <div class="comentario">
                    <span class="texto-comentario"
                      >Lorem ipsum dolor sit amet consectetur adipiscing elit Ut
                      et massa mi. Aliquam in hendrerit urna. Pellentesque sit
                      amet sapien fringilla, mattis ligula consectetur, ultrices
                      mauris. Maecenas vitae mattis tellus. Nullam quis
                      imperdiet augue. Vestibulum auctor ornare leo, non
                      suscipit magna interdum eu.</span
                    >
                  </div>
                  <div class="botones-comentario">
                    <button class="btn-like-comentario">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="#171717"
                        stroke="currentColor"
                        stroke-width="1"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path
                          d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"
                        />
                      </svg>
                      <span class="numero-likes-publicacion">850</span>
                    </button>
                    <button class="btn-responder-comentario">Responder</button>
                    <button class="btn-eliminar-comentario">Eliminar</button>
                  </div>
                </div>


                <div class="contenedor-comentario">
                  <span class="id-comentario">id</span>
                  <div class="info-comentario">
                    <div class="foto-usuario-comentario">
                      <img src="<?php echo $config['app']['public_url']; ?>/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-comentario">user1</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="#E1F7E7"
                      stroke="#E1F7E7"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    </svg>
                    <span class="fecha-comentario">15/08/2025</span>
                  </div>
                  <div class="comentario">
                    <span class="texto-comentario"
                      >Lorem ipsum dolor sit amet consectetur adipiscing elit Ut
                      et massa mi. Aliquam in hendrerit urna. Pellentesque sit
                      amet sapien fringilla, mattis ligula consectetur, ultrices
                      mauris. Maecenas vitae mattis tellus. Nullam quis
                      imperdiet augue. Vestibulum auctor ornare leo, non
                      suscipit magna interdum eu.</span
                    >
                  </div>
                  <div class="botones-comentario">
                    <button class="btn-like-comentario">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="#171717"
                        stroke="currentColor"
                        stroke-width="1"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path
                          d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"
                        />
                      </svg>
                      <span class="numero-likes-publicacion">850</span>
                    </button>
                    <button class="btn-responder-comentario">Responder</button>
                    <button class="btn-eliminar-comentario">Eliminar</button>
                  </div>
                </div>
                <div class="contenedor-comentario">
                  <span class="id-comentario">id</span>
                  <div class="info-comentario">
                    <div class="foto-usuario-comentario">
                      <img src="<?php echo $config['app']['public_url']; ?>/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-comentario">user1</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="#E1F7E7"
                      stroke="#E1F7E7"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    </svg>
                    <span class="fecha-comentario">15/08/2025</span>
                  </div>
                  <div class="comentario">
                    <span class="texto-comentario"
                      >Lorem ipsum dolor sit amet consectetur adipiscing elit Ut
                      et massa mi. Aliquam in hendrerit urna. Pellentesque sit
                      amet sapien fringilla, mattis ligula consectetur, ultrices
                      mauris. Maecenas vitae mattis tellus. Nullam quis
                      imperdiet augue. Vestibulum auctor ornare leo, non
                      suscipit magna interdum eu.</span
                    >
                  </div>
                  <div class="botones-comentario">
                    <button class="btn-like-comentario">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="32"
                        height="32"
                        viewBox="0 0 24 24"
                        fill="#171717"
                        stroke="currentColor"
                        stroke-width="1"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path
                          d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"
                        />
                      </svg>
                      <span class="numero-likes-publicacion">850</span>
                    </button>
                    <button class="btn-responder-comentario">Responder</button>
                    <button class="btn-eliminar-comentario">Eliminar</button>
                  </div>
                </div>

              </div>
              <div class="contenedor-responder">
                  <div class="foto-usuario-responder">
                    <img src="<?php echo $config['app']['public_url']; ?>/img/png/invitado.png" alt="foto-usuario" />
                  </div>
                  <div class="contenedor-textarea">
                    <textarea placeholder="Añadir un comentario..."></textarea>
                    <button class="btn-enviar-mensaje">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="icon icon-tabler icon-tabler-circle-arrow-right"
                        width="44"
                        height="44"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="#202A23"
                        fill="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0 -18" />
                        <path d="M16 12l-4 -4" />
                        <path d="M16 12h-8" />
                        <path d="M12 16l4 -4" />
                      </svg>
                    </button>
                  </div>
              </div>
            </div>
            
          </div>
        </section>

        <div id="overlay" class="overlay"></div>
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
          <h2>¿Estás seguro de que deseas eliminar el comentario?</h2>
          <p>Esta acción no se puede deshacer</p>
          <div class="botones-mensaje-eliminar">
            <button>Cancelar</button>
            <button>Eliminar comentario</button>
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
    <script src="<?php echo $config['app']['public_url']; ?>/js/publicacion.js"></script>
  </body>
</html>
