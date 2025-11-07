// <------- Variables ------->
const btnLogout = document.querySelector(".btn-logout");

// Plantilla de las publicaciones
function crearAprobadas(
    i,
    fecha,
    titulo,
    mundial,
    categorias,
    seleccion,
    descripcion,
    likes,
    comentarios,
    vistas
) {
    return `
      <div class="contenedor-publicacion">
                <p class="id-publicacion">${i}</p>
                <div class="publicacion">
                  <div class="multimedia-publicacion">
                    <img
                      src="${BASE_PUBLIC_URL}/img/png/fondo-horizontal-copa.png"
                      alt="multimedia-publicacion"
                    />
                  </div>
                  <div class="contenido-publicacion">
                    <span class="fecha-publicacion">${fecha}</span>
                    <h1 class="titulo-publicacion">
                      ${titulo}
                    </h1>
                    <p>${mundial}</p>
                    <p><strong>Categorías: </strong>${categorias
                        .map(
                            (categoria) =>
                                `<span class="categoria">${categoria}</span>`
                        )
                        .join(", ")}</p>
                    <p><strong>Selección: </strong> ${seleccion}</p>
                    <p class="descripcion-publicacion">
                      ${descripcion}
                    </p>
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
                    <span class="numero-likes-publicacion">${likes}</span>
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
                      
                      <path
                        d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z"
                        fill="#171717"
                      />
                      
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
                    <span class="numero-comentarios-publicacion">${comentarios}</span>
                  </button>
                  <button class="btn-vistas-publicacion">
                    <svg xmlns="http://www.w3.org/2000/svg"
                        width="32" height="32"
                        viewBox="0 0 24 24"
                        stroke="#171717"
                        stroke-width="1"
                        stroke-linecap="round"
                        stroke-linejoin="round">
                      <path
                        d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"
                        fill="none"
                      />
                      <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" fill="none" />

                    </svg>

                    <span class="numero-vistas-publicacion">${vistas}</span>
                  </button>
                </div>

                <div class="personas-publicacion">
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>

                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                  <div class="persona">
                    <div class="foto-usuario-persona">
                      <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">prueba1</span>
                  </div>
                </div>
              
                <hr class="separacion" />
              </div>
    `;
}

function crearRechazadas(
    i,
    fecha,
    titulo,
    mundial,
    categorias,
    seleccion,
    descripcion
) {
    return `
      <div class="contenedor-publicacion">
                <p class="id-publicacion">${i}</p>
                <div class="publicacion">
                  <div class="multimedia-publicacion">
                    <img
                      src="${BASE_PUBLIC_URL}/img/png/fondo-horizontal-copa.png"
                      alt="multimedia-publicacion"
                    />
                  </div>
                  <div class="contenido-publicacion">
                    <span class="fecha-publicacion">${fecha}</span>
                    <h1 class="titulo-publicacion">
                      ${titulo}
                    </h1>
                    <p>${mundial}</p>
                    <p><strong>Categorías: </strong>${categorias
                        .map(
                            (categoria) =>
                                `<span class="categoria">${categoria}</span>`
                        )
                        .join(", ")}</p>
                    <p><strong>Selección: </strong> ${seleccion}</p>
                    <p class="descripcion-publicacion">
                      ${descripcion}
                    </p>
                  </div>
                </div>

                <button class="btn-editar-publicacion">
                  <p>Editar Publicación</p>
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

                <hr class="separacion" />
              </div>
    `;
}

function crearPendientes(
    i,
    fecha,
    titulo,
    mundial,
    categorias,
    seleccion,
    descripcion
) {
    return `
      <div class="contenedor-publicacion">
                <p class="id-publicacion">${i}</p>
                <div class="publicacion">
                  <div class="multimedia-publicacion">
                    <img
                      src="${BASE_PUBLIC_URL}/img/png/fondo-horizontal-copa.png"
                      alt="multimedia-publicacion"
                    />
                  </div>
                  <div class="contenido-publicacion">
                    <span class="fecha-publicacion">${fecha}</span>
                    <h1 class="titulo-publicacion">
                      ${titulo}
                    </h1>
                    <p>${mundial}</p>
                    <p><strong>Categorías: </strong>${categorias
                        .map(
                            (categoria) =>
                                `<span class="categoria">${categoria}</span>`
                        )
                        .join(", ")}</p>
                    <p><strong>Selección: </strong> ${seleccion}</p>
                    <p class="descripcion-publicacion">
                      ${descripcion}
                    </p>
                  </div>
                </div>
                <div class="espacio-invisible" style="margin-top: 4rem;"></div>
                <hr class="separacion" />
              </div>
    `;
}

// Numero de publicaciones
function publicacionesAprobadas() {
    let html = "";
    for (let i = 1; i <= 2; i++) {
        html += crearAprobadas(
            i,
            "01/10/2025",
            "Argentina Campeón del mundo",
            "Mundial 2026",
            ["Jugadas", "Incidentes"],
            "Mexicana",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros, eget tempus orci facilisis id. Praesent lorem orci, mattis non efficitur id, ultricies vel nibh. Sed volutpat lacus vitae gravida viverra.",
            "750",
            "850",
            "800"
        );
    }
    return html;
}
function publicacionesRechazadas() {
    let html = "";
    for (let i = 1; i <= 2; i++) {
        html += crearRechazadas(
            i,
            "01/10/2025",
            "Argentina Campeón del mundo",
            "Mundial 2026",
            ["Jugadas", "Incidentes"],
            "Mexicana",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros, eget tempus orci facilisis id. Praesent lorem orci, mattis non efficitur id, ultricies vel nibh. Sed volutpat lacus vitae gravida viverra."
        );
    }
    return html;
}
function publicacionesPendientes() {
    let html = "";
    for (let i = 1; i <= 2; i++) {
        html += crearPendientes(
            i,
            "01/10/2025",
            "Argentina Campeón del mundo",
            "Mundial 2026",
            ["Jugadas", "Incidentes"],
            "Mexicana",
            "Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur, ultrices mauris. Maecenas vitae mattis tellus. Nullam quis imperdiet augue. Vestibulum auctor ornare leo, non suscipit magna interdum eu. Curabitur pellentesque nibh nibh, at maximus ante fermentum sit amet. Pellentesque commodo lacus at sodales sodales. Quisque sagittis orci ut diam condimentum, vel euismod erat placerat. In iaculis arcu eros, eget tempus orci facilisis id. Praesent lorem orci, mattis non efficitur id, ultricies vel nibh. Sed volutpat lacus vitae gravida viverra."
        );
    }
    return html;
}

// Cargan las publicaciones en el div
function cargarPublicaciones(tipo) {
    const contenedor = document.querySelector(".publicaciones");
    if (tipo === "aprobadas") {
        contenedor.innerHTML = publicacionesAprobadas();
        botonesPublicaciones();
    }
    if (tipo === "rechazadas") {
        contenedor.innerHTML = publicacionesRechazadas();
        botonesPublicacionesRechazadas();
    }
    if (tipo === "pendientes") {
        contenedor.innerHTML = publicacionesPendientes();
    }
}

// Botones de estatus
const botones = document.querySelectorAll(".estatus button");
botones.forEach((boton) => {
    boton.addEventListener("click", () => {
        // Quita la clase
        botones.forEach((b) => b.classList.remove("seccion-actual"));
        // Pone la clase actual al boton que se le dio click
        boton.classList.add("seccion-actual");

        // Detecta que boton fue
        if (boton.classList.contains("btn-publicaciones-aprobadas")) {
            cargarPublicaciones("aprobadas");
        }
        if (boton.classList.contains("btn-publicaciones-rechazadas")) {
            cargarPublicaciones("rechazadas");
        }
        if (boton.classList.contains("btn-publicaciones-pendientes")) {
            cargarPublicaciones("pendientes");
        }
    });
});

// Botones de likes, comentarios y vistas
function botonesPublicaciones() {
    const publicaciones = document.querySelectorAll(".contenedor-publicacion");

    publicaciones.forEach((publicacion) => {
        const btnLikes = publicacion.querySelector(".btn-like-publicacion");
        const btnComentarios = publicacion.querySelector(
            ".btn-comentarios-publicacion"
        );
        const btnVistas = publicacion.querySelector(".btn-vistas-publicacion");
        const contenedorPersonas = publicacion.querySelector(
            ".personas-publicacion"
        );

        // const botones = [btnLikes, btnComentarios, btnVistas];
        const botones = [btnLikes, btnComentarios];

        botones.forEach((boton) => {
            boton.addEventListener("click", (e) => {
                e.preventDefault();

                // Toggle del boton
                if (boton.classList.contains("activo")) {
                    boton.classList.remove("activo");
                    contenedorPersonas.style.display = "none";
                } else {
                    // Quita activo de los demas botones dentro de la misma publicacion
                    botones.forEach((b) => b.classList.remove("activo"));

                    boton.classList.add("activo");
                    contenedorPersonas.style.display = "flex";
                }
            });
        });
    });
}

function botonesPublicacionesRechazadas() {
    const publicaciones = document.querySelectorAll(".contenedor-publicacion");

    publicaciones.forEach((publicacion) => {
        const btnEditar = publicacion.querySelector(".btn-editar-publicacion");
        if (btnEditar) {
            btnEditar.addEventListener("click", () => {
                window.location.href = `${BASE_URL}/crear`;
            });
        }
    });
}

btnLogout.addEventListener("click", async (e) => {
    e.preventDefault();

    try {
        const respuesta = await fetch(`${BASE_URL}/api/usuario/logout`, {
            method: "POST",
        });

        const data = await respuesta.json();

        if (!respuesta.ok || !data.success) {
            throw data.mensaje || "Error en la solicitud";
        }

        localStorage.clear();
        window.location.href = `${BASE_URL}/`;
    } catch (error) {
        console.error("Error al intentar cerrar sesión:", error.message);
        alert(
            error.message || "No se pudo cerrar la sesión. Inténtalo de nuevo."
        );
    }
});

// Al iniciar
window.addEventListener("DOMContentLoaded", () => {
    cargarPublicaciones("aprobadas");
});
