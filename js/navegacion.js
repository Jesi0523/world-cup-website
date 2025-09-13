// Obtener rol de sessionStorage
const rol = sessionStorage.getItem("rol"); // "admin", "usuario", cualquier otro = invitado

// Referencias al DOM
const headerBase = document.getElementById("header");
const sidebarBase = document.querySelector(".sidebar");

// Función para renderizar contenido según rol
function renderizarNavegacion() {
  if (!headerBase || !sidebarBase) return;

  if (rol === "admin") {
    headerBase.innerHTML = `
      <button class="menu-hamburguesa" id="btn-menu">
          <svg
            class="header__boton--sidebar"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            width="44"
            height="44"
            stroke-width="2"
          >
            <path d="M4 6l16 0"></path>
            <path d="M4 12l16 0"></path>
            <path d="M4 18l16 0"></path>
          </svg>
        </button>

        <a href="/index.html" class="logo">
          <img src="./img/png/FIFA_Logo.png" alt="imagen-logo-fifa" />
        </a>

        <button class="busqueda-cel" id="busquedaCel">
          <svg
            class="lupa"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2D9951"
            stroke-linecap="round"
            stroke-linejoin="round"
            width="44"
            height="44"
            stroke-width="3"
          >
            <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"></path>
            <path d="M21 21l-6 -6"></path>
          </svg>
        </button>

        <nav class="navegacion-desktop">
          <ul class="navegacion__lista">
            <li class="navegacion__lista--opcion">
              <a class="opcion_inicio" href="/index.html">Inicio</a>
            </li>
            <li class="navegacion__lista--opcion">
              <a class="opcion_busqueda" href="/busqueda.html">Búsqueda</a>
            </li>
            <li class="navegacion__lista--opcion">
              <a
                class="opcion_crear"
                href="/crear.html"
                >Crear Publicación</a
              >
            </li>
            <li class="navegacion__lista--opcion">
              <a
                class="opcion_mundiales"
                href="/mundiales.html"
                >Mundiales</a
              >
            </li>
            <li class="navegacion__lista--opcion">
              <a
                class="opcion_solicitudes"
                href="/solicitudes.html"
                >Solicitudes</a
              >
            </li>
            <li class="navegacion__lista--opcion">
              <a
                class="opcion_categorias"
                href="/categorias.html"
                >Categorías</a
              >
            </li>
            <li class="navegacion__lista--opcion">
              <a
                class="opcion_logout"
                href="/index.html"
                >Cerrar Sesión</a
              >
            </li>
          </ul>
        </nav>
    `;

    sidebarBase.innerHTML = `
      <button class="cerrar-sidebar" id="cerrarSidebarInvitado">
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
        <div class="sidebar__logo">
          <img src="/img/png/FIFA_Logo.png" alt="logo-fifa" loading="lazy" />
        </div>
        <nav class="navegacion">
          <ul class="navegacion__lista">
            <li class="navegacion__lista--opcion">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                width="24"
                height="24"
                stroke-width="1"
                stroke-linejoin="round"
                stroke-linecap="round"
                stroke="currentColor"
              >
                <path d="M5 12l-2 0l9 -9l9 9l-2 0"></path>
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"></path>
                <path d="M10 12h4v4h-4z"></path>
              </svg>
              <a class="opcion_inicio" href="#Inicio">INICIO</a>
            </li>
            <li class="navegacion__lista--opcion">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
                <path d="M12 11l0 6" />
                <path d="M9 14l6 0" />
              </svg>

              <a href="/crear.html" class="opcion_login">CREAR PUBLICACIÓN</a>
            </li>
            <li class="navegacion__lista--opcion">
              <svg 
              width="24"
              height="24"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"
              stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="9" />
                <path d="M2 12h20" />
                <path d="M12 3a15 15 0 0 1 0 18" />
                <path d="M12 3a15 15 0 0 0 0 18" />
                <path d="M7 5a12 12 0 0 0 0 14" />
                <path d="M17 5a12 12 0 0 1 0 14" />
              </svg>

              <a href="/mundiales.html" class="opcion_mundiales">MUNDIALES</a>
            </li>
            <li class="navegacion__lista--opcion">
              <svg 
              width="24"
              height="24"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"
                  stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="14" height="18" rx="2" />
                <path d="M7 7h6" />
                <path d="M7 11h6" />
                <path d="M7 15h4" />
                <circle cx="19" cy="8" r="3" />
                <path d="M19 6v2l1 1" />
              </svg>

              <a href="/solicitudes.html" class="opcion_solicitudes">SOLICITUDES</a>
            </li>
            <li class="navegacion__lista--opcion">
              <svg 
              width="24"
              height="24"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"
                  stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="8" height="8" rx="1" />
                <rect x="13" y="3" width="8" height="8" rx="1" />
                <rect x="3" y="13" width="8" height="8" rx="1" />
                <rect x="13" y="13" width="8" height="8" rx="1" />
              </svg>

              <a href="/categorias.html" class="opcion_categorias">CATEGORÍAS</a>
            </li>
            <li class="navegacion__lista--opcion">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" width="24" height="24" stroke-width="2"> 
                  <path d="M14 8v-2a2 2 0 0 0 -2 -2h-7a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h7a2 2 0 0 0 2 -2v-2"></path> 
                  <path d="M9 12h12l-3 -3"></path> <path d="M18 15l3 -3"></path> 
              </svg>

              <a href="/index.html" class="opcion_logout">CERRAR SESIÓN</a>
            </li>
          </ul>
        </nav>
    `;

  } else if (rol === "usuario") {
    headerBase.innerHTML = `
      <button class="menu-hamburguesa" id="btn-menu">
          <svg
            class="header__boton--sidebar"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            width="44"
            height="44"
            stroke-width="2"
          >
            <path d="M4 6l16 0"></path>
            <path d="M4 12l16 0"></path>
            <path d="M4 18l16 0"></path>
          </svg>
        </button>

        <a href="/index.html" class="logo">
          <img src="./img/png/FIFA_Logo.png" alt="imagen-logo-fifa" />
        </a>

        <button class="busqueda-cel" id="busquedaCel">
          <svg
            class="lupa"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2D9951"
            stroke-linecap="round"
            stroke-linejoin="round"
            width="44"
            height="44"
            stroke-width="3"
          >
            <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"></path>
            <path d="M21 21l-6 -6"></path>
          </svg>
        </button>

        <nav class="navegacion-desktop">
          <ul class="navegacion__lista">
            <li class="navegacion__lista--opcion">
              <a class="opcion_inicio" href="/index.html">Inicio</a>
            </li>
            <li class="navegacion__lista--opcion">
              <a class="opcion_busqueda" href="/busqueda.html">Búsqueda</a>
            </li>
            <li class="navegacion__lista--opcion">
              <a
                class="opcion_crear"
                href="/crear.html"
                >Crear Publicación</a
              >
            </li>
            <li class="navegacion__lista--opcion">
              <a href="./perfil.html" class="opcion_perfil actual-perfil">
                <img src="/img/png/invitado.png" alt="foto-usuario" />
              </a>
            </li>
          </ul>
        </nav>
    `;

    sidebarBase.className = "sidebar navegacion-usuario";
    sidebarBase.innerHTML = `
      <button class="cerrar-sidebar" id="cerrarSidebarInvitado">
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
        <div class="sidebar__logo">
          <img src="/img/png/FIFA_Logo.png" alt="logo-fifa" loading="lazy" />
        </div>
        <nav class="navegacion">
          <ul class="navegacion__lista">
            <li class="navegacion__lista--opcion">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                width="24"
                height="24"
                stroke-width="1"
                stroke-linejoin="round"
                stroke-linecap="round"
                stroke="currentColor"
              >
                <path d="M5 12l-2 0l9 -9l9 9l-2 0"></path>
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"></path>
                <path d="M10 12h4v4h-4z"></path>
              </svg>
              <a class="opcion_inicio" href="#Inicio">INICIO</a>
            </li>
            <li class="navegacion__lista--opcion">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                <path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z" />
                <path d="M12 11l0 6" />
                <path d="M9 14l6 0" />
              </svg>

              <a href="/crear.html" class="opcion_login">CREAR PUBLICACIÓN</a>
            </li>
            <li class="navegacion__lista--opcion">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                <path d="M12 10m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
                <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" />
              </svg>

              <a href="/perfil.html" class="opcion_signup">PERFIL</a>
            </li>
          </ul>
        </nav>
    `;

  } else {
    headerBase.innerHTML = `
      <button
          class="menu-hamburguesa"
          id="btn-menu"
        >
          <svg
            class="header__boton--sidebar"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            width="44"
            height="44"
            stroke-width="2"
          >
            <path d="M4 6l16 0"></path>
            <path d="M4 12l16 0"></path>
            <path d="M4 18l16 0"></path>
          </svg>
        </button>

        <a href="/index.html" class="logo">
          <img src="./img/png/FIFA_Logo.png" alt="imagen-logo-fifa" />
        </a>

        <button
          class="busqueda-cel"
          id="busquedaCel"
        >
          <svg
            class="lupa"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#2D9951"
            stroke-linecap="round"
            stroke-linejoin="round"
            width="44"
            height="44"
            stroke-width="3"
          >
            <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"></path>
            <path d="M21 21l-6 -6"></path>
          </svg>
        </button>

        <nav class="navegacion-desktop">
          <ul class="navegacion__lista">
            <li class="navegacion__lista--opcion">
              <a
                class="opcion_inicio"
                href="/index.html"
                >Inicio</a
              >
            </li>
            <li class="navegacion__lista--opcion">
              <a
                class="opcion_busqueda"
                href="/busqueda.html"
                >Búsqueda</a
              >
            </li>
            <li class="navegacion__lista--opcion">
              <a
                class="opcion_login"
                href="/login.html"
                >Inicia Sesión</a
              >
            </li>
            <li class="navegacion__lista--opcion">
              <a
                class="opcion_signup"
                href="/signup.html"
                >Regístrate</a
              >
            </li>
          </ul>
        </nav>
    `;

    sidebarBase.innerHTML = `
      <button class="cerrar-sidebar" id="cerrarSidebarInvitado">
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
        <div class="sidebar__logo">
          <img src="/img/png/FIFA_Logo.png" alt="logo-fifa" loading="lazy" />
        </div>
        <nav class="navegacion">
          <ul class="navegacion__lista">
            <li class="navegacion__lista--opcion">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                width="24"
                height="24"
                stroke-width="1"
                stroke-linejoin="round"
                stroke-linecap="round"
                stroke="currentColor"
              >
                <path d="M5 12l-2 0l9 -9l9 9l-2 0"></path>
                <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"></path>
                <path d="M10 12h4v4h-4z"></path>
              </svg>
              <a
                class="opcion_inicio"
                href="#Inicio"
                >INICIO</a
              >
            </li>
            <li class="navegacion__lista--opcion">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                width="24"
                height="24"
                stroke-width="1"
              >
                <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"></path>
                <path d="M6 21v-2a4 4 0 0 1 4 -4h4"></path>
                <path d="M15 19l2 2l4 -4"></path>
              </svg>
              <a 
              href="/login.html"
              class="opcion_login"
                >INICIAR SESIÓN</a
              >
            </li>
            <li class="navegacion__lista--opcion">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                width="24"
                height="24"
                stroke-width="1"
              >
                <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0"></path>
                <path d="M16 19h6"></path>
                <path d="M19 16v6"></path>
                <path d="M6 21v-2a4 4 0 0 1 4 -4h4"></path>
              </svg>
              <a 
              href="/signup.html"
              class="opcion_signup"
                >REGÍSTRATE</a
              >
            </li>
          </ul>
        </nav>
    `;
  }

  const botonesLogout = document.querySelectorAll(".opcion_logout");

  botonesLogout.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault(); // Evita la navegación inmediata
      sessionStorage.setItem("rol", "invitado");
      window.location.href = "/index.html"; // Redirige a la página principal
    });
  });

}

function resaltarOpcionActual() {
  const enlaces = document.querySelectorAll(".navegacion__lista a");

  enlaces.forEach((enlace) => {
    // Comparar la parte final de la URL con el href del enlace
    if (window.location.pathname.endsWith(enlace.getAttribute("href"))) {
      enlace.classList.add("actual"); // Clase para resaltar
    } else {
      enlace.classList.remove("actual");
    }
  });
}

// Ejecutar al cargar
renderizarNavegacion();
resaltarOpcionActual();