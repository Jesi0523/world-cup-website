<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>World Cup | Crear publicación</title>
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

  <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/crear.css" as="style" />
  <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/crear.css" />
</head>

<body>
  <div class="contenedor">
    <div class="overlay-sidebar" id="overlay-sidebar" role="presentation" aria-hidden="true"></div>

    <header class="header" id="header"></header>

    <aside class="sidebar"></aside>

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
            <a id="actual-breadcrumb" href="<?php echo $config['app']['base_url']; ?>/crear">Crear publicación</a>
          </li>
        </ul>
        <h1>Crea una publicación</h1>
        <div id="notificaciones-ui">
        </div>
        <div class="contenido-secundario">

          <form action="#" method="post" enctype="multipart/form-data">
            <div class="campo">
              <label for="titulo">Título de la publicación:</label>
              <input name="titulo" id="titulo" type="text" placeholder="Escribe un título"
                value="<?= htmlspecialchars($publicacion['titulo'] ?? '') ?>" />
              <p class="error" id="error-titulo">Debe llenar este campo</p>
            </div>
            <div class="campos-desktop">
              <div class="campo">
                <label for="mundial">Mundial:</label>
                <select name="mundial" id="mundial" <?php
                if (empty($mundiales) || isset($mensaje))
                  echo 'disabled';
                ?>>
                  <?php
                  $mundial_guardado_id = $publicacion['mundial_id'] ?? null;
                  ?>

                  <?php if (isset($mensaje)): ?>
                    <option value="" disabled selected>Error al cargar mundiales</option>

                  <?php elseif (!empty($mundiales)): ?>
                    <option value="" disabled <?= is_null($mundial_guardado_id) ? 'selected' : ''; ?>>Elige un Mundial
                    </option>

                    <?php foreach ($mundiales as $mundial):
                      $id_mundial = htmlspecialchars($mundial['mundial_id']);

                      $selected = ($id_mundial == $mundial_guardado_id) ? 'selected' : '';
                      ?>
                      <option value="<?= $id_mundial ?>" <?= $selected ?>>
                        <?= htmlspecialchars($mundial['titulo']) ?>
                      </option>
                    <?php endforeach; ?>

                  <?php else: ?>
                    <option value="" disabled selected>No hay mundiales registrados</option>
                  <?php endif; ?>
                </select>
                <p class="error" id="error-mundial">Debe llenar este campo</p>
              </div>
              <div class="campo">
                <label for="seleccion">Selección:</label>
                <select name="seleccion" id="seleccion">
                  <?php if (!empty($paises)):
                    $seleccion_guardada_nombre = $publicacion['seleccion'] ?? null;
                    ?>
                    <option value="" disabled <?= is_null($seleccion_guardada_nombre) ? 'selected' : ''; ?>>Elige una
                      Selección</option>
                    <option value="">Ninguna</option>
                    <?php foreach ($paises as $pais):
                      $codigo_pais = htmlspecialchars($pais['codigo']);
                      $nombre_pais = htmlspecialchars($pais['nombre']);

                      $selected = ($nombre_pais === $seleccion_guardada_nombre) ? 'selected' : '';
                      ?>
                      <option value="<?= $codigo_pais . '|' . $nombre_pais ?>" <?= $selected ?>>
                        <?= $nombre_pais ?>
                      </option>
                    <?php endforeach; ?>
                  <?php else: ?>
                    <option value="">Error al cargar países</option>
                  <?php endif; ?>
                </select>
                <p class="error" id="error-seleccion">
                  Debe seleccionar al menos 1 categoría
                </p>
              </div>

              <div class="campo campo-categorias">
                <p for="categoria" id="pCategoria">Categorías:</p>
                <!-- <input type="checkbox" id="jugadas" name="categoria[]" value="jugadas" />
                  <label for="jugadas">Jugadas</label> -->
                <div class="opciones-categorias">

                  <?php
                  $categorias_guardadas_nombres = $publicacion['categorias_guardadas_nombres'] ?? [];

                  if (isset($categorias) && !empty($categorias)): ?>
                    <?php foreach ($categorias as $categoria):
                      $id = htmlspecialchars($categoria['categoria_id']);
                      $nombre = htmlspecialchars($categoria['nombre']);
                      $id_html = 'categoria_' . $id;

                      $checked = in_array($nombre, $categorias_guardadas_nombres) ? 'checked' : '';
                      ?>
                      <input type="checkbox" id="<?= $id_html; ?>" name="categoria[]" value="<?= $id; ?>" <?= $checked ?> />
                      <label for="<?= $id_html; ?>"><?= $nombre; ?></label>
                    <?php endforeach; ?>
                  <?php else: ?>
                    <p class="datos-vacios">
                      <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none"
                        stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                        <path d="M12 9v4" />
                        <path d="M12 16v.01" />
                      </svg>
                      No hay categorias registradas
                    </p>`;
                    < <?php endif; ?>
                </div>

                <p class="error" id="error-categoria">
                  Debe seleccionar al menos 1 categoría
                </p>
              </div>
            </div>
            <div class="campo">
              <label>Escribe una descripción:</label>
              <textarea id="descripcion"><?= htmlspecialchars($publicacion['descripcion'] ?? '') ?></textarea>
              <p class="error" id="error-descripcion">
                Debe llenar este campo
              </p>
            </div>
            <div class="contenedor-multimedia">
              <div class="campo-multimedia">
                <label for="multimedia">Multimedia a cargar:</label>
                <input type="file" id="multimedia" name="multimedia" accept="image/*,video/*" style="display: none" />
                <button id="btn-cargar-multimedia">Cargar multimedia</button>
              </div>
              <div class="espacio-multimedia" id="espacio-multimedia">
                <p>No hay archivos cargados</p>
              </div>
              <!-- <div class="espacio-multimedia">
                  <img
                    src="/world-cup-website/Public/img/png/fondo-horizontal-copa.png"
                    alt="multimedia-publicacion"
                  />
                </div> -->
              <div class="paginacion" id="paginacion-multimedia">
                <button class="btn-multimedia btn-multimedia-anterior">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M15 6l-6 6l6 6" />
                  </svg>
                </button>

                <span id="pagina">1</span>

                <button class="btn-multimedia btn-multimedia-siguiente">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9 6l6 6l-6 6" />
                  </svg>
                </button>
              </div>
            </div>
            <!-- <p class="error-publicacion">No se pudo crear tu publicación</p>  -->
            <button class="btn-publicar" type="submit">Publicar</button>
          </form>
        </div>
      </section>

      <div id="overlay" class="overlay"></div>
      <div id="mensajeExito" class="mensaje-exito">
        <a class="cerrar-mensaje" href="/perfil.html">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-linecap="round" stroke-linejoin="round" width="24" height="24" stroke-width="3">
            <path d="M18 6l-12 12"></path>
            <path d="M6 6l12 12"></path>
          </svg>
        </a>
        <p>¡Post enviado con éxito!</p>
        <p class="segundo-mensaje">
          El administrador debe de aprobar tu publicación
        </p>
      </div>
    </main>
  </div>
  <footer>
    <h2>Copyright © 2025 FIFA. Todos los derechos reservados.</h2>
  </footer>

  <script>
    const BASE_URL = "<?php echo $config['app']['base_url']; ?>";
    const BASE_PUBLIC_URL = "<?php echo $config['app']['public_url']; ?>";
    const PUBLICACION = <?php echo json_encode($publicacion ?? (object) []); ?>;
  </script>
  <script src="<?php echo $config['app']['public_url']; ?>/js/navegacion.js" defer></script>
  <script src="<?php echo $config['app']['public_url']; ?>/js/sidebar.js"></script>
  <script src="<?php echo $config['app']['public_url']; ?>/js/crear.js"></script>
</body>

</html>