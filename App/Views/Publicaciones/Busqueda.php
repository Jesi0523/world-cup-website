<?php
$usuario_logueado_id = $_SESSION['usuario_id'] ?? 0;
?>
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
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lato&display=swap" rel="stylesheet" />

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
    <div class="overlay-sidebar" id="overlay-sidebar" role="presentation" aria-hidden="true"></div>

    <header class="header" id="header">
    </header>

    <aside class="sidebar">
    </aside>

    <main class="contenido">
      <section class="encabezado">
        <h1>Búsqueda</h1>
        <div class="input-contenedor">
          <input class="busqueda" id="busquedaInvitado" type="text" placeholder="Búsqueda" />
          <svg class="lupa" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#2D9951"
            stroke-linecap="round" stroke-linejoin="round" width="18" height="18" stroke-width="3">
            <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"></path>
            <path d="M21 21l-6 -6"></path>
          </svg>
        </div>
        <div class="filtros">
          <!-- Categoria -->
          <label for="categoria">Categoría:</label>
          <select name="categoria" id="categoria" <?php if (empty($categorias)): ?> disabled <?php endif; ?>>
            <?php if (!empty($categorias)): ?>
              <option value="Todos" selected>Todos</option>
              <?php foreach ($categorias as $categoria): ?>
                <option value="<?= htmlspecialchars($categoria->nombre) ?>">
                  <?= htmlspecialchars($categoria->nombre) ?>
                </option>
              <?php endforeach; ?>
            <?php else: ?>
              <option value="">Categorías no disponibles</option>
            <?php endif; ?>
          </select>

          <!-- Año -->
          <label for="anio">Año del Mundial:</label>
          <select name="anio" id="anio">
            <?php if (!empty($mundial)): ?>
              <option value="Todos" selected>Todos</option>
              <?php foreach ($mundial as $m): ?>
                <option value="<?= htmlspecialchars($m->anio) ?>">
                  <?= htmlspecialchars($m->anio) ?>
                </option>
              <?php endforeach; ?>
            <?php else: ?>
              <option value="">Error al cargar paises</option>
            <?php endif; ?>
          </select>

          <!-- Pais -->
          <label for="pais">País Sede:</label>
          <select name="pais" id="pais">
            <?php if (!empty($paises)): ?>
              <option value="Todos" selected>Todos</option>
              <?php foreach ($paises as $pais): ?>
                <option value="<?= htmlspecialchars($pais['nombre']) ?>">
                  <?= htmlspecialchars($pais['nombre']) ?>
                </option>
              <?php endforeach; ?>
            <?php else: ?>
              <option value="">Error al cargar paises</option>
            <?php endif; ?>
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
            <a id="actual-breadcrumb" href="<?php echo $config['app']['base_url']; ?>/busqueda">Búsqueda</a>
          </li>
        </ul>
        <div id="notificaciones-ui">
        </div>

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
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 6l-6 6l6 6" />
              </svg>
            </button>

            <span>1</span>

            <button class="btn-publicaciones btn-publicaciones-siguiente">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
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