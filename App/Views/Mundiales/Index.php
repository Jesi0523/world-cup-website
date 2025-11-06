<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>World Cup</title>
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

    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/style.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/style.css" />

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
          <div class="contenedor-filtros">
            <h1>Mundiales para descubrir</h1>
            <div class="filtros">
              <!-- Pais -->
               <div class="contenedor-pais">
                 <label for="pais">País:</label>
                 <select name="pais" id="pais">
                   <?php if (!empty($paises)):?>
                    <option value="" disabled selected>Selecciona un país</option>
                    <option value="" >Ninguno</option>

                    <?php foreach ($paises as $pais): ?>
                      <?php 
                        $valor_api_compuesto = htmlspecialchars($pais['codigo']) . '|' . htmlspecialchars($pais['nombre']);  
                        $valor_usuario_compuesto = htmlspecialchars($usuario->codigo_pais_nacimiento) . '|' . htmlspecialchars($usuario->nombre_pais_nacimiento);
                        $es_seleccionado = ($valor_api_compuesto === $valor_usuario_compuesto);
                      ?>
                      <option value="<?= $valor_api_compuesto ?>" <?= $es_seleccionado ? 'selected' : '' ?>>
                          <?= htmlspecialchars($pais['nombre']) ?>
                      </option>
                    <?php endforeach; ?>
                    
                  <?php endif; ?>
                 </select>
               </div>

              <!-- Orden -->
               <div class="contenedor-orden">
                 <label for="orden">Ordenar por:</label>
                <select name="orden" id="orden">
                  <option value="cronologia">Cronología</option>
                  <option value="likes">Likes</option>
                  <option value="comentarios">Comentarios</option>
                </select>
               </div>

              <!-- Botones orden -->
               <div class="contenedor-btn-orden">
                 <!-- <button class="btn-orden btn-orden-anterior">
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
                     <path d="M6 15l6 -6l6 6" />
                   </svg>
                 </button>
                 <button class="btn-orden btn-orden-siguiente">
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
                     <path d="M6 9l6 6l6 -6" />
                   </svg>
                 </button> -->
               </div>
            </div>
          </div>

          <div class="contenedor-mundiales" id="contenedorMundiales">

            <div class="mundiales" id="mundiales">
              
              <!-- <div class="mundial">
                <p class="id-mundial"></p>
                <img src="/img/png/fondo-horizontal-copa.png" alt="imagen-mundial-2026">
                <div class="texto-mundial">
                  <h1>Mundial 2026</h1>
                  <p>Año</p>
                  <p>Sedes</p>
                  <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error voluptas, fugiat fuga nesciunt aspernatur, necessitatibus quasi ratione recusandae, tempora unde ex pariatur eum fugit accusantium deleniti suscipit dolorem aliquam quisquam.</p>
                  <div class="paises-mundial">
                    <div class="pais-mundial">México</div>
                    <div class="pais-mundial">Estados Unidos</div>
                  </div>
                </div>
                <div class="mundial-botones">
                  <a class="btn-ver-mundial" href="./publicaciones.html">
                    <p>Visitar</p>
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
                  <div class="btn-comentarios-mundial">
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
                    <circle
                      cx="8"
                      cy="11"
                      r="1"
                      fill="#fff"
                      stroke="none"
                    />
                    <circle
                      cx="12"
                      cy="11"
                      r="1"
                      fill="#fff"
                      stroke="none"
                    />
                    <circle
                      cx="16"
                      cy="11"
                      r="1"
                      fill="#fff"
                      stroke="none"
                    />
                  </svg>
                    <span class="numero-guardar-mundial">28</span>
                  </div>
                  <div class="btn-likes-mundial">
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
                      <path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" />
                    </svg>
                    <span class="numero-likes-mundial">850</span>
                  </div>
                </div>
              </div> -->

            </div>

            <div class="paginacion">
              <button class="btn-mundiales btn-mundiales-anterior">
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
              
              <button class="btn-mundiales btn-mundiales-siguiente">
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

            <!-- <button class="btn-cargar-publicaciones">Cargar más publicaciones</button> -->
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
    <script src="<?php echo $config['app']['public_url']; ?>/js/script.js"></script>
  </body>
</html>
