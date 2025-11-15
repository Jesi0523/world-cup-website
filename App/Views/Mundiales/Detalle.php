<?php
function safeValue($valor)
{
  return $valor !== null && $valor !== "" ? htmlspecialchars($valor) : "No aplica";
}

$mundial_valido = !empty($mundial) && count(get_object_vars($mundial)) > 0;

// Extrae los datos del mundial
if ($mundial_valido) {
  $mundial_id = $mundial->mundial_id ?? 'N/A';
  $anio = $mundial->anio ?? 'N/A';
  $titulo = $mundial->titulo ?? 'N/A';
  $descripcion = $mundial->descripcion ?? 'No aplica';

  // Procesa las imágenes
  $logoMime = $mundial->logo_mime ?? "image/png";
  $logoURL = "data:{$logoMime};base64,{$mundial->logo}";

  $portadaMime = $mundial->portada_mime ?? "image/png";
  $portadaURL = "data:{$portadaMime};base64,{$mundial->portada}";

  // Procesa los estadios (Objeto -> Array)
  $paisesAnfitriones = ["No registrados"];
  $sedes = ["No registradas"];
  $estadiosTextos = ["No registrados"];

  // se convierte a un Array usando get_object_vars
  $estadiosArray = $mundial->estadios ? array_values(get_object_vars($mundial->estadios)) : [];

  if (count($estadiosArray) > 0) {
    $paisesSet = [];
    $sedesSet = [];
    $textosSet = [];

    foreach ($estadiosArray as $estadio) {
      $partes = explode("|", $estadio->valor); // [id, nombre, ciudad, pais]
      $sedesSet[$partes[2]] = 1; // Usa llaves de array para simular un Set
      $paisesSet[$partes[3]] = 1;
      $textosSet[$estadio->texto] = 1;
    }

    $paisesAnfitriones = array_keys($paisesSet);
    $sedes = array_keys($sedesSet);
    $estadiosTextos = array_keys($textosSet);
  }

  // Procesa los paises de los campeones
  $campeonNombre = $mundial->campeon_valor_compuesto ? explode("|", $mundial->campeon_valor_compuesto)[1] : "N/A";
  $subcampeonNombre = $mundial->subcampeon_valor_compuesto ? explode("|", $mundial->subcampeon_valor_compuesto)[1] : "N/A";
  $tercerNombre = $mundial->tercer_lugar_valor_compuesto ? explode("|", $mundial->tercer_lugar_valor_compuesto)[1] : "N/A";
  $cuartoNombre = $mundial->cuarto_lugar_valor_compuesto ? explode("|", $mundial->cuarto_lugar_valor_compuesto)[1] : "N/A";
}
?>

<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>World Cup | Detalle Mundial</title>
  <link rel="icon" href="<?php echo $config['app']['public_url']; ?>/img/png/trofeo.png">
  <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/normalize.css" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lato&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/header.css" />
  <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/footer.css" />
  <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/detalle.css" />
</head>

<body>
  <div class="contenedor">
    <div class="overlay-sidebar" id="overlay-sidebar" role="presentation" aria-hidden="true"></div>

    <header class="header" id="header"></header>
    <aside class="sidebar"></aside>

    <main class="contenido">
      <section class="encabezado">
        <h1>Detalles de los Mundiales</h1>
        <p>Explora cada edición de la Copa del Mundo: sedes, campeones, estadísticas que marcaron la historia del fútbol
          mundial y mucho más.</p>
      </section>
      <section class="contenido-principal">
        <ul class="breadcrumb">
          <li><a href="<?php echo $config['app']['base_url']; ?>/">Inicio</a></li>
          <li>
            <p>></p>
          </li>
          <li><a id="actual-breadcrumb" href="#"><?= htmlspecialchars($titulo) ?></a></li>
        </ul>

        <?php if ($mundial_valido): ?>
          <div class="contenedor-mundiales" id="contenedorMundiales">
            <div class="mundiales" id="mundiales">

              <div class="mundial">
                <span class="id-mundial"><?= $mundial_id ?></span>


                <div class="texto-mundial">
                  <h1><?= htmlspecialchars($titulo) ?></h1>
                  <p><strong>Año:</strong> <?= $anio ?></p>
                  <p><strong>Descripción:</strong> <span class="descripcion-mundial"><?= safeValue($descripcion) ?></span>
                  </p>
                  <div class="contenedor-imagenes">
                    <img class="portada" src="<?= $portadaURL ?>" alt="imagen-mundial-<?= $anio ?>" />
                    <img src="<?= $logoURL ?>" alt="logo-mundial-<?= $anio ?>" />
                  </div>

                  <div class="grupos-mundial">
                    <div class="grupo">
                      <p><strong>Países:</strong></p>
                      <div class="paises-mundial">
                        <?php foreach ($paisesAnfitriones as $p): ?>
                          <div class="pais-mundial"><?= htmlspecialchars($p) ?></div>
                        <?php endforeach; ?>
                      </div>
                    </div>

                    <div class="grupo">
                      <p><strong>Sedes:</strong></p>
                      <div class="sedes-mundial">
                        <?php foreach ($sedes as $s): ?>
                          <div class="sede-mundial"><?= htmlspecialchars($s) ?></div>
                        <?php endforeach; ?>
                      </div>
                    </div>

                    <div class="grupo">
                      <p><strong>Estadios:</strong></p>
                      <div class="estadios-mundial">
                        <?php foreach ($estadiosTextos as $e): ?>
                          <div class="estadio-mundial"><?= htmlspecialchars($e) ?></div>
                        <?php endforeach; ?>
                      </div>
                    </div>
                  </div>

                  <div class="grupos-mundial">
                    <div class="grupo">
                      <p><strong>Campeón:</strong> <span class="campeon-mundial"><?= safeValue($campeonNombre) ?></span>
                      </p>
                    </div>
                    <div class="grupo">
                      <p><strong>Marcador:</strong>
                        <span class="marcador-campeon"><?= safeValue($mundial->marcador_campeon) ?></span> -
                        <span class="marcador-subcampeon"><?= safeValue($mundial->marcador_subcampeon) ?></span>
                      </p>
                    </div>
                    <div class="grupo">
                      <p><strong>Subcampeón:</strong> <span
                          class="subcampeon-mundial"><?= safeValue($subcampeonNombre) ?></span></p>
                    </div>
                  </div>

                  <div class="grupos-mundial">
                    <div class="grupo">
                      <p><strong>Tercer Lugar:</strong> <span
                          class="tercer-mundial"><?= safeValue($tercerNombre) ?></span></p>
                    </div>
                    <div class="grupo">
                      <p><strong>Cuarto Lugar:</strong> <span
                          class="cuarto-mundial"><?= safeValue($cuartoNombre) ?></span></p>
                    </div>
                    <div class="grupo">
                      <p><strong>Líder Goleo:</strong> <span
                          class="lider-goleo-mundial"><?= safeValue($mundial->lider_goleo) ?></span></p>
                    </div>
                  </div>

                  <div class="grupos-mundial">
                    <div class="grupo">
                      <p><strong>Tiempo Extra:</strong> <span
                          class="tiempo-extra"><?= safeValue($mundial->tiempo_extra) ?></span></p>
                    </div>
                    <div class="grupo">
                      <p><strong>Penales:</strong>
                        <span class="penales-mundial">
                          <?php
                          if ($mundial->penales_campeon === null && $mundial->penales_subcampeon === null) {
                            echo "No aplica";
                          } else {
                            echo safeValue($mundial->penales_campeon) . ' - ' . safeValue($mundial->penales_subcampeon);
                          }
                          ?>
                        </span>
                      </p>
                    </div>
                    <div class="grupo">
                      <p><strong>Muerte Súbita:</strong> <span
                          class="muerte-subita"><?= safeValue($mundial->muerte_subita) ?></span></p>
                    </div>
                  </div>

                  <div class="grupos-mundial">
                    <div class="grupo-extra">
                      <p><strong>Mascota:</strong> <span
                          class="mascota-mundial"><?= safeValue($mundial->mascota) ?></span></p>
                    </div>
                    <div class="grupo-extra">
                      <p><strong>Cantante:</strong> <span
                          class="cantante-mundial"><?= safeValue($mundial->cantante) ?></span></p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        <?php else: ?>
          <p class="datos-vacios">
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none"
              stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
              <path d="M12 9v4" />
              <path d="M12 16v.01" />
            </svg>
            No se encontró el mundial que estás buscando.
          </p>
        <?php endif; ?>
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
</body>

</html>