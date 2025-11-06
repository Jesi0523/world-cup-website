<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>World Cup | Admin Mundial</title>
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

    <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/mundiales.css" as="style" />
    <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/mundiales.css" />
  </head>
  <body>
    <div class="contenedor">
      <div
        class="overlay-sidebar"
        id="overlay-sidebar"
        role="presentation"
        aria-hidden="true"
      ></div>

      <header class="header" id="header"></header>

      <aside class="sidebar"></aside>

      <main class="contenido">
        <h1>Administración de Mundiales</h1>
        <section class="contenido-principal">
          <p class="descripcion-pagina-cel">
            En esta sección puedes gestionar los Mundiales registrados en la
            plataforma. Agrega nuevos torneos con su año, país anfitrión y
            descripción. Puedes edita los existentes para mantener la
            información actualizada. Aquí se organiza la base principal de todo
            el contenido del sitio.
          </p>
          <div class="crear-pagina">
            <ul class="breadcrumb">
              <li>
                <a href="<?php echo $config['app']['base_url']; ?>/">Inicio</a>
              </li>
              <li>
                <!-- Es el simboolo de > -->
                <p>></p>
              </li>
              <li>
                <a id="actual-breadcrumb" href="<?php echo $config['app']['base_url']; ?>/mundiales"
                  >Páginas Mundiales</a
                >
              </li>
            </ul>
            <p>¡Crea una página!</p>
            <form action="#" method="post" enctype="multipart/form-data">
              <span class="id-mundial-editar"></span>
              <div class="campo">
                <label for="nombre">Nombre del Mundial:</label>
                <input
                  name="nombre"
                  id="nombre"
                  type="text"
                  placeholder="Copa Mundial de la FIFA Brasil 2014"
                />
                <p class="error" id="error-nombre">Debe llenar este campo</p>
              </div>
              <div class="campo">
                <label for="anio">Año:</label>
                <input name="anio" id="anio" type="number" placeholder="2026" />
                <p class="error" id="error-anio">Debe llenar este campo</p>
              </div>
              <div class="campo">
                  <label for="paises">País:</label>
                  <div class="contenedor-paises">
                    <select name="paises" id="paises">
                      <?php if (!empty($paises)): ?>
                        <option value="" disabled selected>Selecciona un país</option>
                        
                        <?php foreach ($paises as $pais):?>
                            <option value="<?= htmlspecialchars($pais['codigo']) . '|' . htmlspecialchars($pais['nombre']) ?>">
                                <?= htmlspecialchars($pais['nombre']) ?>
                            </option>
                        <?php endforeach; ?>
                      <?php else:?>
                        <option value="">Error al cargar paises</option>
                      <?php endif;?>
                    </select>
                  </div>
                  
                  <div class="paises-seleccionadas" id="paises-seleccionadas">
                      </div>

                  <p class="error" id="error-paises" style="display: none">
                      Debe seleccionar al menos un país
                  </p>
              </div>

              <div class="campo" id="campo-sedes">
                  <label for="sedes">Sedes:</label>
                  <div class="contenedor-sedes">
                      
                      <select id="sedes" name="sedes" disabled>
                          <option value="">Selecciona un país primero</option>
                      </select>

                  </div>
                  
                  <div class="mensajeWait" id="mensajeWait-ciudades"></div>
                  <div class="sedes-seleccionadas" id="sedes-seleccionadas">
                      </div>

                  <p class="error" id="error-sedes" style="display: none">
                      Debe seleccionar al menos una sede
                  </p>
              </div>

              <div class="campo" id="campo-estadios">
                  <label for="estadios">Estadios:</label>
                  <div class="contenedor-estadios">
                      
                      <select id="estadios" name="estadios" disabled>
                          <option value="">Selecciona una sede primero</option>
                      </select>
                      
                  </div>

                  <div class="mensajeWait" id="mensajeWait-estadios"></div>
                  <div class="estadios-seleccionadas" id="estadios-seleccionadas">
                      </div>

                  <p class="error" id="error-estadios" style="display: none">
                      Debe seleccionar al menos un estadio
                  </p>
              </div>
              <div class="campo">
                <label for="descripcion">Descripción:</label>
                <textarea name="descripcion" id="descripcion"></textarea>
                <p class="error" id="error-descripcion">
                  Debe llenar este campo
                </p>
              </div>
              <div class="campo">
                <label for="mascota">Mascota:</label>
                <input
                  name="mascota"
                  id="mascota"
                  type="text"
                  placeholder="Ato"
                />
                <p class="error" id="error-mascota">Debe llenar este campo</p>
              </div>
              <div class="campo">
                <label for="cantante">Cantante:</label>
                <input
                  name="cantante"
                  id="cantante"
                  type="text"
                  placeholder="Shakira"
                />
                <p class="error" id="error-cantante">Debe llenar este campo</p>
              </div>

              <div class="campo">
                <label for="campeon">Campeón:</label>
                <select name="campeon" id="campeon">
                  <?php if (!empty($paises)): ?>
                    <option value="" disabled selected>Selecciona un país</option>
                    
                    <?php foreach ($paises as $pais):?>
                        <option value="<?= htmlspecialchars($pais['codigo']) . '|' . htmlspecialchars($pais['nombre']) ?>">
                            <?= htmlspecialchars($pais['nombre']) ?>
                        </option>
                    <?php endforeach; ?>
                  <?php else:?>
                    <option value="">Error al cargar paises</option>
                  <?php endif;?>
                </select>
                <p class="error" id="error-campeon" style="display: none">
                  Debe seleccionar un campeón
                </p>
              </div>

              <div class="campo">
                <label for="subcampeon">Subcampeón:</label>
                    <select name="subcampeon" id="subcampeon">
                  <?php if (!empty($paises)): ?>
                    <option value="" disabled selected>Selecciona un país</option>
                    
                    <?php foreach ($paises as $pais):?>
                        <option value="<?= htmlspecialchars($pais['codigo']) . '|' . htmlspecialchars($pais['nombre']) ?>">
                            <?= htmlspecialchars($pais['nombre']) ?>
                        </option>
                    <?php endforeach; ?>
                  <?php else:?>
                    <option value="">Error al cargar paises</option>
                  <?php endif;?>
                </select>
                <p class="error" id="error-subcampeon" style="display: none">
                  Debe seleccionar un subcampeón
                </p>
              </div>

              <div class="campo">
                <label for="tercer-lugar">Tercer Lugar:</label>
                <select name="tercer-lugar" id="tercer-lugar">
                  <?php if (!empty($paises)): ?>
                    <option value="" disabled selected>Selecciona un país</option>
                    
                    <?php foreach ($paises as $pais):?>
                        <option value="<?= htmlspecialchars($pais['codigo']) . '|' . htmlspecialchars($pais['nombre']) ?>">
                            <?= htmlspecialchars($pais['nombre']) ?>
                        </option>
                    <?php endforeach; ?>
                  <?php else:?>
                    <option value="">Error al cargar paises</option>
                  <?php endif;?>
                </select>
                <p class="error" id="error-tercer" style="display: none">
                  Debe seleccionar un tercer lugar
                </p>
              </div>

              <div class="campo">
                <label for="cuarto-lugar">Cuarto Lugar:</label>
                <select name="cuarto-lugar" id="cuarto-lugar">
                  <?php if (!empty($paises)): ?>
                    <option value="" disabled selected>Selecciona un país</option>
                    
                    <?php foreach ($paises as $pais):?>
                        <option value="<?= htmlspecialchars($pais['codigo']) . '|' . htmlspecialchars($pais['nombre']) ?>">
                            <?= htmlspecialchars($pais['nombre']) ?>
                        </option>
                    <?php endforeach; ?>
                  <?php else:?>
                    <option value="">Error al cargar paises</option>
                  <?php endif;?>
                </select>
                <p class="error" id="error-cuarto" style="display: none">
                  Debe seleccionar un cuarto lugar
                </p>
              </div>

              <div class="campo">
                <label for="lider-golero">Líder Goleo:</label>
                <input
                  name="lider-goleo"
                  id="lider-goleo"
                  type="text"
                  placeholder="Escriba el nombre del Líder Goleo"
                />
                <p class="error" id="error-lider-goleo">Debe llenar este campo</p>
              </div>

              <div class="campo">
                <label for="marcador-campeon">Marcador Campeón:</label>
                <input
                  name="marcador-campeon"
                  id="marcador-campeon"
                  type="number"
                  placeholder="2"
                />
                <p class="error" id="error-marcador-campeon">
                  Debe llenar este campo
                </p>
              </div>
              <div class="campo">
                <label for="marcador-subcampeon">Marcador Subcampeón:</label>
                <input
                  name="marcador-subcampeon"
                  id="marcador-subcampeon"
                  type="number"
                  placeholder="1"
                />
                <p class="error" id="error-marcador-subcampeon">
                  Debe llenar este campo
                </p>
              </div>
              <div class="campo">
                <label for="tiempo-extra">Tiempo extra:</label>
                <textarea name="tiempo-extra" id="tiempo-extra"></textarea>
                <p class="error" id="error-tiempo-extra">
                  Debe llenar este campo
                </p>
              </div>
              <div class="campo">
                <label for="penales-campeon">Penales Campeón:</label>
                <input
                  name="penales-campeon"
                  id="penales-campeon"
                  type="number"
                  placeholder="3"
                />
                <p class="error" id="error-penales-campeon">
                  Debe llenar este campo
                </p>
              </div>
              <div class="campo">
                <label for="penales-subcampeon">Penales Subcampeón:</label>
                <input
                  name="penales-subcampeon"
                  id="penales-subcampeon"
                  type="number"
                  placeholder="2"
                />
                <p class="error" id="error-penales-subcampeon">
                  Debe llenar este campo
                </p>
              </div>
              <div class="campo">
                <label for="muerte-subita">Muerte súbita:</label>
                <textarea
                  name="muerte-subita"
                  id="muerte-subita"
                  placeholder="Francia ganó con gol de oro en 1998"
                ></textarea>
                <p class="error" id="error-muerte-subita">
                  Debe llenar este campo
                </p>
              </div>
              <div class="contenedor-logo-form">
                <div class="logo-form">
                  <img id="logo-imagen" src="" alt="Logo del mundial" />
                </div>
                <div class="campo-logo-form">
                  <label for="logo-form">Logo del Mundial</label>
                  <input
                    type="file"
                    id="logo-input"
                    name="logo"
                    accept="image/*"
                    style="display: none"
                  />
                  <button id="btn-cargar-logo-form">Cargar logo</button>
                  <p class="error" id="error-logo-form">Debe cargar un logo</p>
                </div>
              </div>
              <div class="contenedor-foto">
                <div class="avatar">
                  <img id="avatar" src="" alt="Foto del mundial" />
                </div>
                <div class="campo-foto">
                  <label for="foto">Foto del Mundial</label>
                  <input
                    type="file"
                    id="foto"
                    name="foto"
                    accept="image/*"
                    style="display: none"
                  />
                  <button id="btn-cargar-foto">Cargar foto</button>
                  <p class="error" id="error-imagen">Debe cargar una foto</p>
                </div>
              </div>
              <!-- <p class="error-cuenta">La cuenta que intenta ingresar no existe</p>  -->

              <div class="contenedor-botones">
                <button class="btn-cancelar-pagina">Cancelar</button>

                <button class="btn-crear-pagina" type="submit">
                  Crear Página
                </button>
              </div>
            </form>
          </div>
          <div class="contenido-secundario">
            <p class="descripcion-pagina-desktop">
              En esta sección puedes gestionar los Mundiales registrados en la
              plataforma. Agrega nuevos torneos con su año, país anfitrión y
              descripción. Puedes edita los existentes para mantener la
              información actualizada. Aquí se organiza la base principal de
              todo el contenido del sitio.
            </p>
            <div class="contenedor-mundiales" id="contenedorMundiales">
              <div class="mundiales" id="mundiales">
                <!-- <div class="mundial">
                  <span class="id-mundial"></span>
                  <img
                    src="/img/png/fondo-horizontal-copa.png"
                    alt="imagen-mundial-2026"
                  />
                  <div class="texto-mundial">
                    <h1>Mundial 2026 PRUEBA</h1>
                    <p>Año: 2026</p>
                    <p>Paises:</p>
                    <div class="paises-mundial">
                      <div class="pais-mundial">México</div>
                      <div class="pais-mundial">Estados Unidos</div>
                    </div>
                    <p>Sedes:</p>
                    <div class="sedes-mundial">
                      <div class="sede-mundial">Puebla</div>
                      <div class="sede-mundial">Monterrey</div>
                    </div>
                    <p>Descripción:</p>
                    <p>
                      Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                      Error voluptas, fugiat fuga nesciunt aspernatur,
                      necessitatibus quasi ratione recusandae, tempora unde ex
                      pariatur eum fugit accusantium deleniti suscipit dolorem
                      aliquam quisquam.
                    </p>
                  </div>
                  <button class="btn-editar-mundial">
                    <p>Editar</p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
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

              <!-- <button class="btn-cargar-publicaciones">
                Cargar más publicaciones
              </button> -->
            </div>
          </div>
        </section>

        <div id="overlay" class="overlay"></div>
        <div id="mensajeExito" class="mensaje-exito">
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
          <p class="texto-mensaje-exito">¡Página creada con éxito!</p>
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
    <script src="<?php echo $config['app']['public_url']; ?>/js/mundiales.js"></script>
  </body>
</html>
