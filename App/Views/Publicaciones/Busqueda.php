<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>World Cup | Búsqueda</title>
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

    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/busqueda.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/busqueda.css" />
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
        <section class="encabezado">
          <h1>Búsqueda</h1>
          <div class="input-contenedor">
            <input
              class="busqueda"
              id="busquedaInvitado"
              type="text"
              placeholder="Búsqueda"
            />
            <svg
              class="lupa"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#2D9951"
              stroke-linecap="round"
              stroke-linejoin="round"
              width="18"
              height="18"
              stroke-width="3"
            >
              <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"></path>
              <path d="M21 21l-6 -6"></path>
            </svg>
          </div>
          <div class="filtros">
            <!-- Categoria -->
            <label for="categoria">Categoría:</label>
            <select name="categoria" id="categoria">
              <option value="jugadas">Jugadas</option>
              <option value="entrevistas">Entrevistas</option>
              <option value="partidos">Partidos</option>
              <option value="estadisticas">Estadísticas</option>
              <option value="asistentes">Asistentes</option>
              <option value="incidentes">Incidentes</option>
              <option value="polemicas">Polémicas</option>
              <option value="sedes">Sedes</option>
              <option value="cultura">Cultura</option>
            </select>

            <!-- Año -->
            <label for="anio">Año del Mundial:</label>
            <select name="anio" id="anio">
              <option value="todos">Todos</option>
              <option value="1930">1930</option>
              <option value="1934">1934</option>
              <option value="1938">1938</option>
              <option value="1950">1950</option>
              <option value="1954">1954</option>
              <option value="1958">1958</option>
              <option value="1962">1962</option>
              <option value="1966">1966</option>
              <option value="1970">1970</option>
              <option value="1974">1974</option>
              <option value="1978">1978</option>
              <option value="1982">1982</option>
              <option value="1986">1986</option>
              <option value="1990">1990</option>
              <option value="1994">1994</option>
              <option value="1998">1998</option>
              <option value="2002">2002</option>
              <option value="2006">2006</option>
              <option value="2010">2010</option>
              <option value="2014">2014</option>
              <option value="2018">2018</option>
              <option value="2022">2022</option>
              <option value="2026">2026</option>
            </select>

            <!-- Pais -->
            <label for="pais">País Sede:</label>
            <select name="pais" id="pais">
              <option value="todos">Todos</option>
              <option value="mexico">México</option>
              <option value="qatar">Qatar</option>
            </select>

            <!-- Usuario -->
            <label for="usuario">¿Buscar por usuario?</label>
            <select name="usuario" id="usuario">
              <option value="no">No</option>
              <option value="si">Si</option>
            </select>

          </div>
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
              <a id="actual-breadcrumb" href="<?php echo $config['app']['base_url']; ?>/busqueda"
                >Búsqueda</a
              >
            </li>
          </ul>

          <div class="contenedor-publicaciones" id="contenedorPublicaciones">

            <div class="publicaciones" id="publicaciones">
              
              <!-- <div class="publicacion">
                <span class="id-publicacion">id</span>
                <img
                  src="/img/png/fondo-horizontal-copa.png"
                  alt="imagen-publicacion-2026"
                />
                <div class="texto-publicacion">
                  <h1>Mundial 2026</h1>
                  <div class="info">
                    <div class="datos-usuario">
                      <div class="foto-usuario">
                        <img src="/world-cup-website/Public/img/png/invitado.png" alt="foto-usuario" />
                      </div>
                      <span class="usuario">user1</span>
                    </div>
                    <p>14/08/2025</p>
                  </div>
                </div>
                <div class="publicacion-botones">
                  <a class="btn-ver-publicacion" href="./publicacion.html">
                    <p>Ver</p>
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
                      <path d="M5 12l14 0" />
                      <path d="M15 16l4 -4" />
                      <path d="M15 8l4 4" />
                    </svg>
                  </a>
                  <div class="btn-comentarios-publicacion">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z"
                        fill="gray"
                      />
                      <circle cx="8" cy="11" r="1" fill="#fff" stroke="none" />
                      <circle cx="12" cy="11" r="1" fill="#fff" stroke="none" />
                      <circle cx="16" cy="11" r="1" fill="#fff" stroke="none" />
                    </svg>
                    <span class="numero-comentarios-publicacion">28</span>
                  </div>
                  <div class="btn-likes-publicacion">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      stroke="#fff"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"
                      />
                    </svg>
                    <span class="numero-likes-publicacion">850</span>
                  </div>
                  <div class="btn-vistas-publicacion">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      stroke="#fff"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"
                        fill="gray"
                      />
                      <path
                        d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"
                        fill="gray"
                      />
                    </svg>
                    <span class="numero-vistas-publicacion">800</span>
                  </div>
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
    <script src="<?php echo $config['app']['public_url']; ?>/js/busqueda.js"></script>
  </body>
</html>
