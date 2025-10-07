<!DOCTYPE html>
<html lang="es">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>World Cup | Cuenta</title>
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

  <link rel="preload" href="<?php echo $config['app']['public_url']; ?>/css/cuenta.css" as="style" />
  <link rel="stylesheet" href="<?php echo $config['app']['public_url']; ?>/css/cuenta.css" />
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
            <a href="<?php echo $config['app']['base_url']; ?>/perfil">Perfil</a>
          </li>
          <li>
            <!-- Es el simboolo de > -->
            <p>></p>
          </li>
          <li>
            <a id="actual-breadcrumb" href="<?php echo $config['app']['base_url']; ?>/cuenta">Cuenta</a>
          </li>
        </ul>
        <h1>Edita tus datos</h1>
        <div class="contenido-secundario">
          <form action="#" method="post" enctype="multipart/form-data">
            <div class="datos-principales">
              <div class="contenedor-foto">
                <div class="avatar">
                  <img id="avatar" src="<?php echo $config['app']['public_url']; ?>/img/png/invitado.png" alt="Foto de usuario">
                </div>
                <div class="campo-foto">
                  <input type="file" id="foto" name="foto" accept="image/*" style="display: none" />
                  <button id="btn-cargar-foto">Actualizar foto</button>
                  <p class="error" id="error-imagen">Debe cargar una foto</p>
                </div>
              </div>
              <div class="campos-nombre">
                <div class="campo">
                  <label for="nombre">Nombre(s):</label>
                  <input name="nombre" id="nombre" type="text" placeholder="Juan Alejandro" />
                  <p class="error" id="error-nombre">
                    Debe llenar este campo
                  </p>
                </div>
                <div class="campo">
                  <label for="apellido-paterno">Apellido Paterno:</label>
                  <input name="apellido-paterno" id="apellido-paterno" type="text" placeholder="Pérez" />
                  <p class="error" id="error-apellido-paterno">
                    Debe llenar este campo
                  </p>
                </div>
                <div class="campo">
                  <label for="apellido-materno">Apellido Materno:</label>
                  <input name="apellido-materno" id="apellido-materno" type="text" placeholder="González" />
                  <p class="error" id="error-apellido-materno">
                    Debe llenar este campo
                  </p>
                </div>
              </div>
            </div>
            <div class="campo">
              <label for="correo">Correo electrónico:</label>
              <input name="correo" id="correo" type="text" placeholder="ejemplo@gmail.com" />
              <p class="error" id="error-correo">Debe llenar este campo</p>
            </div>
            <div class="campo contenedor-contrasena">
              <label for="contrasena">Contraseña:</label>
              <div class="campo-contrasena">
                <input name="contrasena" id="contrasena" type="password" placeholder="Escribe tu contraseña" />
                <button class="btn-ojo" id="ocultar-contrasena">
                  <svg class="ojo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" width="24" height="24"
                    stroke-width="1">
                    <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"></path>
                    <path
                      d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87">
                    </path>
                    <path d="M3 3l18 18"></path>
                  </svg>
                </button>
                <button class="btn-ojo" id="ver-contrasena">
                  <svg class="ojo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" width="24" height="24"
                    stroke-width="1">
                    <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"></path>
                    <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"></path>
                  </svg>
                </button>
              </div>
              <p class="error" id="error-contrasena">
                Mínimo 8 caracteres, con mayúscula, minúscula, número y
                símbolo.
              </p>
            </div>
            <div class="campo contenedor-confirmar-contrasena">
              <label for="confirmar-contrasena">Confirmar contraseña:</label>
              <div class="campo-contrasena">
                <input name="confirmar-contrasena" id="confirmar-contrasena" type="password"
                  placeholder="Confirma tu contraseña" />
                <button class="btn-ojo" id="ocultar-confirmar-contrasena">
                  <svg class="ojo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" width="24" height="24"
                    stroke-width="1">
                    <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"></path>
                    <path
                      d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87">
                    </path>
                    <path d="M3 3l18 18"></path>
                  </svg>
                </button>
                <button class="btn-ojo" id="ver-confirmar-contrasena">
                  <svg class="ojo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" width="24" height="24"
                    stroke-width="1">
                    <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"></path>
                    <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"></path>
                  </svg>
                </button>
              </div>
              <p class="error" id="error-confirmar-contrasena">
                Debe llenar este campo
              </p>
            </div>
            <div class="campo">
              <label for="nacimiento">Fecha de nacimiento:</label>
              <input name="nacimiento" id="nacimiento" type="date" />
              <p class="error" id="error-nacimiento">
                Debe llenar este campo
              </p>
            </div>
            <div class="campo">
              <label for="genero">Género:</label>
              <select name="genero" id="genero">
                <option value="" disabled selected>Selecciona un género</option>
                <option value="hombre">Hombre</option>
                <option value="mujer">Mujer</option>
                <option value="no-especificar">Prefiero no decir</option>
              </select>
              <p class="error" id="error-genero">Debe llenar este campo</p>
            </div>
            <div class="campo">
              <label for="pais">País de nacimiento:</label>
              <select name="pais" id="pais">
                <option value="" disabled selected>Selecciona un país</option>
                <option value="mexico">México</option>
                <option value="mexico">China</option>
                <option value="mexico">Italia</option>
                <option value="qatar">Qatar</option>
              </select>
              <p class="error" id="error-pais">Debe llenar este campo</p>
            </div>
            <div class="campo">
              <label for="nacionalidad">Nacionalidad:</label>
              <select name="nacionalidad" id="nacionalidad">
                <option value="" disabled selected>Selecciona una nacionalidad</option>
                <option value="mexicano">Mexicano</option>
                <option value="estadounidense">Estadounidense</option>
              </select>
              <p class="error" id="error-nacionalidad">Debe llenar este campo</p>
            </div>

            <!-- <p class="error-cuenta">Error al editar los datos</p>  -->

            <div class="botones-acciones">
              <button class="btn-actualizar">
                Editar datos
              </button>

              <!-- <button class="btn-logout">
                  Cerrar Sesión
                </button> -->

              <button class="btn-cancelar">
                Cancelar
              </button>

              <button class="btn-guardar" type="submit">
                Confirmar cambios
              </button>
            </div>
          </form>
        </div>

        <div id="overlay" class="overlay"></div>

        <div id="mensajeAprobar" class="mensaje-aprobar">
          <button class="cerrar-mensaje">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-linecap="round" stroke-linejoin="round" width="24" height="24" stroke-width="3">
              <path d="M18 6l-12 12"></path>
              <path d="M6 6l12 12"></path>
            </svg>
          </button>
          <h2>
            ¿Estás seguro de que deseas editar tus datos?
          </h2>
          <div class="botones-mensaje-aprobar">
            <button>Cancelar</button>
            <button>Aceptar</button>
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
  <script src="<?php echo $config['app']['public_url']; ?>/js/cuenta.js"></script>
</body>

</html>