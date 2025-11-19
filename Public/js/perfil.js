// <------- Variables ------->
const btnLogout = document.querySelector(".btn-logout");
const contenedorPublicaciones = document.querySelector(".publicaciones");
let timer;
let notificacionActiva = null;
let temporizadorCierre = null;
let contenedorNotificaciones = document.getElementById("notificaciones-ui");
let DURACION_MS = 4000;

function crearMultimediaHTML(mimeType, base64Data, id, esPrimera) {
    let contenido;
    const claseActiva = esPrimera ? " multimedia-activa" : "";

    if (mimeType && mimeType.startsWith("image/")) {
        contenido = `<img src="data:${mimeType};base64,${base64Data}" alt="multimedia-${id}" />`;
    } else if (mimeType && mimeType.startsWith("video/")) {
        contenido = `
            <video controls muted class="video-portada">
                <source src="data:${mimeType};base64,${base64Data}" type="${mimeType}">
                Tu navegador no soporta el video.
            </video>`;
    } else {
        contenido = `<p class="datos-vacios">Archivo no disponible.</p>`;
    }

    return `<div class="carrusel-item${claseActiva}">${contenido}</div>`;
}

// Plantilla de las publicaciones
function crearAprobadas(
    i,
    titulo,
    fecha,
    categorias,
    comentarios,
    likes,
    vistas,
    multimedias,
    mundial,
    seleccion,
    descripcion
) {
    const date = new Date(fecha);
    let soloFecha = date.toLocaleDateString();

    // checar que categorias es un array para hacer .map
    const categoriasArray = Array.isArray(categorias)
        ? categorias
        : categorias
        ? categorias.split(",")
        : ["N/A"];

    // Para el carrusel de multimedias
    let itemsCarruselHTML = "";

    const multimediasArray =
        typeof multimedias === "string"
            ? JSON.parse(multimedias)
            : multimedias || [];

    multimediasArray.forEach((media, index) => {
        itemsCarruselHTML += crearMultimediaHTML(
            media.mime,
            media.data_base64,
            i,
            index === 0
        );
    });

    if (seleccion === null || seleccion === undefined || seleccion === "") {
        seleccion = "No especificada";
    }

    const hayMultiples = multimedias.length > 1;
    return `
    <div class="contenedor-publicacion">
        <p class="id-publicacion">${i}</p>
        <div class="publicacion">
            <div class="carrusel-contenedor">
                <div class="carrusel-pista">
                    ${itemsCarruselHTML}
                </div>

                ${
                    hayMultiples
                        ? `<button class="btn-carrusel-anterior">
                    <svg fill="currentColor" width="800px" height="800px" viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M14.657 18.657a1 1 0 0 1-.707-.293l-5.657-5.657a1 1 0 0 1 0-1.414l5.657-5.657a1 1 0 0 1 1.414 1.414L10.414 12l4.95 4.95a1 1 0 0 1-.707 1.707z" />
                    </svg>
                </button>
                <button class="btn-carrusel-siguiente multimedia-activa">
                    <svg fill="currentColor" width="800px" height="800px" viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M9.343 18.657a1 1 0 0 1-.707-1.707l4.95-4.95-4.95-4.95a1 1 0 0 1 1.414-1.414l5.657 5.657a1 1 0 0 1 0 1.414l-5.657 5.657a1 1 0 0 1-.707.293z" />
                    </svg>
                </button>`
                        : ""
                }
            </div>
            <div class="contenido-publicacion">
                <span class="fecha-publicacion">${soloFecha}</span>
                <h1 class="titulo-publicacion">
                    ${titulo}
                </h1>
                <p><strong>${mundial}</strong></p>
                <p>Selección: </p>
                <div class="seleccion">${seleccion}</div>
                <p> Categorías: </p>
                <div class="categorias-publicacion">
                    ${categoriasArray
                        .map(
                            (categoria) =>
                                `<div class="categoria">${categoria}</div>`
                        )
                        .join("")}
                </div>
                <p class="descripcion-publicacion">
                    ${descripcion}
                </p>
            </div>
        </div>

        <div class="botones-publicacion">
            <button class="btn-like-publicacion">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#171717"
                    stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                    <path
                        d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" />
                </svg>
                <span class="numero-likes-publicacion">${likes}</span>
            </button>
            <button class="btn-comentarios-publicacion">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">

                    <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z"
                        fill="#171717" />

                    <circle cx="8" cy="11" r="1" fill="currentColor" stroke="none" />
                    <circle cx="12" cy="11" r="1" fill="currentColor" stroke="none" />
                    <circle cx="16" cy="11" r="1" fill="currentColor" stroke="none" />
                </svg>
                <span class="numero-comentarios-publicacion">${comentarios}</span>
            </button>
            <button class="btn-vistas-publicacion">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" stroke="#171717"
                    stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"
                        fill="none" />
                    <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" fill="none" />

                </svg>

                <span class="numero-vistas-publicacion">${vistas}</span>
            </button>
        </div>

        <div 
            class="personas-publicacion" 
            style="display: none;" 
            data-publicacion-id="${i}"
        >
            <p>Cargando lista...</p>
        </div>

        <hr class="separacion" />
    </div>
    </div>
    </div>`;
}

function crearRechazadas(
    i,
    fecha,
    titulo,
    mundial,
    categorias,
    seleccion,
    descripcion,
    multimedias
) {
    // Convertir la fecha
    const date = new Date(fecha);
    let soloFecha = date.toLocaleDateString();

    // checar que categorias es un array para hacer .map
    const categoriasArray = Array.isArray(categorias)
        ? categorias
        : categorias
        ? categorias.split(",")
        : ["N/A"];

    // Para el carrusel de multimedias
    let itemsCarruselHTML = "";

    const multimediasArray =
        typeof multimedias === "string"
            ? JSON.parse(multimedias)
            : multimedias || [];

    multimediasArray.forEach((media, index) => {
        itemsCarruselHTML += crearMultimediaHTML(
            media.mime,
            media.data_base64,
            i,
            index === 0
        );
    });

    if (seleccion === null || seleccion === undefined || seleccion === "") {
        seleccion = "No especificada";
    }

    const hayMultiples = multimedias.length > 1;
    return `
      <div class="contenedor-publicacion">
                <p class="id-publicacion">${i}</p>
                <div class="publicacion">
                  <div class="carrusel-contenedor">
                  <div class="carrusel-pista">
                      ${itemsCarruselHTML}
                  </div>

                  ${
                      hayMultiples
                          ? `<button class="btn-carrusel-anterior">
                          <svg fill="currentColor" width="800px" height="800px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M14.657 18.657a1 1 0 0 1-.707-.293l-5.657-5.657a1 1 0 0 1 0-1.414l5.657-5.657a1 1 0 0 1 1.414 1.414L10.414 12l4.95 4.95a1 1 0 0 1-.707 1.707z"/>
                          </svg>
                      </button>
                      <button class="btn-carrusel-siguiente multimedia-activa">
                          <svg fill="currentColor" width="800px" height="800px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path d="M9.343 18.657a1 1 0 0 1-.707-1.707l4.95-4.95-4.95-4.95a1 1 0 0 1 1.414-1.414l5.657 5.657a1 1 0 0 1 0 1.414l-5.657 5.657a1 1 0 0 1-.707.293z"/>
                          </svg>
                      </button>`
                          : ""
                  }
                  </div>
                  <div class="contenido-publicacion">
                    <span class="fecha-publicacion">${soloFecha}</span>
                    <h1 class="titulo-publicacion">
                      ${titulo}
                    </h1>
                    <p><strong>${mundial}</strong></p>
                     <p>Selección: </p>
                      <div class="seleccion">${seleccion}</div>
                    <p> Categorías: </p>
                    <div class="categorias-publicacion">
                      ${categoriasArray
                          .map(
                              (categoria) =>
                                  `<div class="categoria">${categoria}</div>`
                          )
                          .join("")}
                    </div>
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
    descripcion,
    multimedias
) {
    // Convertir la fecha
    const date = new Date(fecha);
    let soloFecha = date.toLocaleDateString();

    // checar que categorias es un array para hacer .map
    const categoriasArray = Array.isArray(categorias)
        ? categorias
        : categorias
        ? categorias.split(",")
        : ["N/A"];

    // Para el carrusel de multimedias
    let itemsCarruselHTML = "";

    const multimediasArray =
        typeof multimedias === "string"
            ? JSON.parse(multimedias)
            : multimedias || [];

    multimediasArray.forEach((media, index) => {
        itemsCarruselHTML += crearMultimediaHTML(
            media.mime,
            media.data_base64,
            i,
            index === 0
        );
    });

    const hayMultiples = multimedias.length > 1;

    if (seleccion === null || seleccion === undefined || seleccion === "") {
        seleccion = "No especificada";
    }

    return `
      <div class="contenedor-publicacion">
                <p class="id-publicacion">${i}</p>
                <div class="publicacion">
                  <div class="carrusel-contenedor">
                  <div class="carrusel-pista">
                      ${itemsCarruselHTML}
                  </div>

                  ${
                      hayMultiples
                          ? `<button class="btn-carrusel-anterior">
                          <svg fill="currentColor" width="800px" height="800px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M14.657 18.657a1 1 0 0 1-.707-.293l-5.657-5.657a1 1 0 0 1 0-1.414l5.657-5.657a1 1 0 0 1 1.414 1.414L10.414 12l4.95 4.95a1 1 0 0 1-.707 1.707z"/>
                          </svg>
                      </button>
                      <button class="btn-carrusel-siguiente multimedia-activa">
                          <svg fill="currentColor" width="800px" height="800px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path d="M9.343 18.657a1 1 0 0 1-.707-1.707l4.95-4.95-4.95-4.95a1 1 0 0 1 1.414-1.414l5.657 5.657a1 1 0 0 1 0 1.414l-5.657 5.657a1 1 0 0 1-.707.293z"/>
                          </svg>
                      </button>`
                          : ""
                  }
                  </div>
                  <div class="contenido-publicacion">
                    <span class="fecha-publicacion">${soloFecha}</span>
                    <h1 class="titulo-publicacion">
                      ${titulo}
                    </h1>
                    <p><strong>${mundial}</strong></p>
                     <p>Selección: </p>
                      <div class="seleccion">${seleccion}</div>
                    <p> Categorías: </p>
                    <div class="categorias-publicacion">
                      ${categoriasArray
                          .map(
                              (categoria) =>
                                  `<div class="categoria">${categoria}</div>`
                          )
                          .join("")}
                    </div>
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

/* function publicacionesRechazadas() {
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
} */
/* function publicacionesPendientes() {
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
} */

async function publicacionesPendientes() {
    const params = new URLSearchParams();

    // parametros para pbtener las publis
    const usuario_id = localStorage.getItem("usuario_id");
    params.append("vista", "pendientes_por_usuario");
    params.append("usuario_id", usuario_id);

    try {
        const respuesta = await fetch(
            `${BASE_URL}/api/publicacion/obtener-publicacion?${params.toString()}`
        );
        const data = await respuesta.json();

        if (!respuesta.ok || !data.exito) {
            throw new Error(data.mensaje || "Error en API");
        }

        const publicacionesArrayObjeto = data.datos
            ? Object.values(data.datos)
            : [];

        if (publicacionesArrayObjeto && publicacionesArrayObjeto.length > 0) {
            publicacionesArray = publicacionesArrayObjeto.map((pub) =>
                crearPendientes(
                    pub.publicacion_id,
                    pub.fecha_elaboracion,
                    pub.titulo,
                    pub.mundial_titulo,
                    pub.categorias,
                    pub.seleccion_nombre,
                    pub.descripcion,
                    pub.multimedias,
                    pub.usuario_avatar,
                    pub.avatar_mime
                )
            );
        } else {
            // No hay publicaciones
            publicacionesArray = [];
        }

        paginaActual = 1;
        return publicacionesArray.join("");
    } catch (error) {
        console.error("Error al cargar publicaciones:", error);
        contenedorPublicaciones.innerHTML = `<p class="datos-vacios">Error al cargar: ${error.message}</p>`;
    }
}

// Cargan las publicaciones en el div
async function cargarPublicaciones(tipo) {
    const contenedor = document.querySelector(".publicaciones");
    contenedor.innerHTML = "";
    timer = setTimeout(() => {
        mostrarMensajeUI("Cargando publicaciones...", "info", 1500);
    }, 300);
    if (tipo === "aprobadas") {
        contenedor.innerHTML = await publicacionesAprobadas();
        clearTimeout(timer);
        mostrarMensajeUI("Publicaciones cargadas.", "success", 1500);
        botonesPublicaciones();
    }
    if (tipo === "rechazadas") {
        contenedor.innerHTML = await publicacionesRechazadas();
        clearTimeout(timer);
        mostrarMensajeUI("Publicaciones cargadas.", "success", 1500);
        botonesPublicacionesRechazadas();
    }
    if (tipo === "pendientes") {
        contenedor.innerHTML = await publicacionesPendientes();
        clearTimeout(timer);
        mostrarMensajeUI("Publicaciones cargadas.", "success", 1500);
    }
    clearTimeout(timer);
    if (publicacionesArray.length === 0) {
        contenedor.innerHTML = `
        <p class="datos-vacios">
            <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                <path d="M12 9v4" />
                <path d="M12 16v.01" />
            </svg>
            No se encontraron publicaciones.
        </p>`;
    }
}

async function publicacionesAprobadas() {
    const params = new URLSearchParams();

    // parametros para pbtener las publis
    const usuario_id = localStorage.getItem("usuario_id");
    params.append("vista", "aprobadas_por_usuario");
    params.append("usuario_id", usuario_id);

    try {
        const respuesta = await fetch(
            `${BASE_URL}/api/publicacion/obtener-publicacion?${params.toString()}`
        );
        const data = await respuesta.json();

        if (!respuesta.ok || !data.exito) {
            throw new Error(data.mensaje || "Error en API");
        }

        const publicacionesArrayObjeto = data.datos
            ? Object.values(data.datos)
            : [];

        if (publicacionesArrayObjeto && publicacionesArrayObjeto.length > 0) {
            publicacionesArray = publicacionesArrayObjeto.map((pub) =>
                crearAprobadas(
                    pub.publicacion_id,
                    pub.titulo,
                    pub.fecha_aprobacion,
                    pub.categorias,
                    pub.total_comentarios,
                    pub.total_likes,
                    pub.vistas,
                    pub.multimedias,
                    pub.mundial_titulo,
                    pub.seleccion_nombre,
                    pub.descripcion
                )
            );
        } else {
            // No hay publicaciones
            publicacionesArray = [];
        }

        paginaActual = 1;
        return publicacionesArray.join("");
    } catch (error) {
        console.error("Error al cargar publicaciones:", error);
        contenedorPublicaciones.innerHTML = `<p class="datos-vacios">Error al cargar: ${error.message}</p>`;
    }
}

async function publicacionesRechazadas() {
    const params = new URLSearchParams();

    // parametros para pbtener las publis
    const usuario_id = localStorage.getItem("usuario_id");
    params.append("vista", "rechazadas_por_usuario");
    params.append("usuario_id", usuario_id);

    try {
        const respuesta = await fetch(
            `${BASE_URL}/api/publicacion/obtener-publicacion?${params.toString()}`
        );
        const data = await respuesta.json();

        if (!respuesta.ok || !data.exito) {
            throw new Error(data.mensaje || "Error en API");
        }

        const publicacionesArrayObjeto = data.datos
            ? Object.values(data.datos)
            : [];

        if (publicacionesArrayObjeto && publicacionesArrayObjeto.length > 0) {
            publicacionesArray = publicacionesArrayObjeto.map((pub) =>
                crearRechazadas(
                    pub.publicacion_id,
                    pub.fecha_elaboracion,
                    pub.titulo,
                    pub.mundial_titulo,
                    pub.categorias,
                    pub.seleccion_nombre,
                    pub.descripcion,
                    pub.multimedias,
                    pub.usuario_avatar,
                    pub.avatar_mime
                )
            );
        } else {
            // No hay publicaciones
            publicacionesArray = [];
        }

        paginaActual = 1;
        return publicacionesArray.join("");
    } catch (error) {
        console.error("Error al cargar publicaciones:", error);
        contenedorPublicaciones.innerHTML = `<p class="datos-vacios">Error al cargar: ${error.message}</p>`;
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
function botonesPublicaciones() {
    const publicaciones = document.querySelectorAll(".contenedor-publicacion");

    publicaciones.forEach((publicacion) => {
        const btnLikes = publicacion.querySelector(".btn-like-publicacion");
        const btnComentarios = publicacion.querySelector(
            ".btn-comentarios-publicacion"
        );
        const contenedorPersonas = publicacion.querySelector(
            ".personas-publicacion"
        );

        if (!contenedorPersonas) return;

        // Filtra los botones que existen
        const botonesToggle = [btnLikes, btnComentarios].filter(
            (boton) => boton !== null
        );

        botonesToggle.forEach((boton) => {
            boton.addEventListener("click", async (e) => {
                e.preventDefault();

                const esBotonActual = e.currentTarget;
                const estabaActivo = esBotonActual.classList.contains("activo");

                botonesToggle.forEach((b) => b.classList.remove("activo"));
                contenedorPersonas.style.display = "none";

                if (!estabaActivo) {
                    esBotonActual.classList.add("activo");
                    contenedorPersonas.style.display = "flex";

                    const publicacionId =
                        contenedorPersonas.dataset.publicacionId;

                    if (esBotonActual === btnLikes) {
                        await cargarListaPersonas(
                            publicacionId,
                            contenedorPersonas,
                            "likes"
                        );
                    } else if (esBotonActual === btnComentarios) {
                        await cargarListaPersonas(
                            publicacionId,
                            contenedorPersonas,
                            "comentarios"
                        );
                    }
                }
            });
        });
    });
}

async function cargarListaPersonas(publicacionId, contenedorTarget, tipo) {
    contenedorTarget.innerHTML = "<p>Cargando...</p>";

    try {
        let url = "";
        if (tipo === "likes") {
            url = `${BASE_URL}/api/interaccion/obtener-usuarios-likes?publicacion_id=${publicacionId}`;
        } else if (tipo === "comentarios") {
            url = `${BASE_URL}/api/interaccion/obtener-usuarios-comentarios?publicacion_id=${publicacionId}`;
        }
        const respuesta = await fetch(url);
        const data = await respuesta.json();

        if (!respuesta.ok || !data.exito || data.datos.length === 0) {
            contenedorTarget.innerHTML =
                '<p class="datos-vacios">Nadie ha reaccionado todavía.</p>';
            return;
        }

        const usuariosHTML = Object.values(data.datos)
            .map((usuario) => {
                const avatarSrc = `data:${usuario.avatar_mime};base64,${usuario.avatar_base64}`;

                return `
                <div class="persona">
                    <div class="foto-usuario-persona">
                        <img src="${avatarSrc}" alt="foto-usuario" />
                    </div>
                    <span class="usuario-persona">${usuario.nombre}</span>
                </div>
            `;
            })
            .join("");

        contenedorTarget.innerHTML = usuariosHTML;
    } catch (error) {
        console.error("Error al cargar la lista de likers:", error);
        contenedorTarget.innerHTML =
            '<p class="datos-vacios">Error al cargar la lista.</p>';
    }
}

function botonesPublicacionesRechazadas() {
    const publicaciones = document.querySelectorAll(".contenedor-publicacion");

    publicaciones.forEach((publicacion) => {
        const btnEditar = publicacion.querySelector(".btn-editar-publicacion");
        if (btnEditar) {
            btnEditar.addEventListener("click", () => {
                window.location.href = `${BASE_URL}/editar-publicacion/id=${
                    publicacion.querySelector(".id-publicacion").textContent
                }`;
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

        if (!respuesta.ok || !data.exito) {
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

document.addEventListener("click", (e) => {
    const btnAnterior = e.target.closest(".btn-carrusel-anterior");
    const btnSiguiente = e.target.closest(".btn-carrusel-siguiente");

    let direccion = 0;
    let boton = null;

    if (btnSiguiente) {
        direccion = 1;
        boton = btnSiguiente;
    } else if (btnAnterior) {
        direccion = -1;
        boton = btnAnterior;
    }

    if (boton) {
        const carruselContenedor = boton.closest(".carrusel-contenedor");
        if (!carruselContenedor) return;

        const pista = carruselContenedor.querySelector(".carrusel-pista");
        const items = carruselContenedor.querySelectorAll(".carrusel-item");
        if (items.length === 0) return;

        const activo = carruselContenedor.querySelector(
            ".carrusel-item.multimedia-activa"
        );
        let indexActual = Array.from(items).indexOf(activo);
        let nuevoIndex = indexActual + direccion;

        // Bucle
        if (nuevoIndex >= items.length) {
            nuevoIndex = 0;
        } else if (nuevoIndex < 0) {
            nuevoIndex = items.length - 1;
        }

        // eliminar clase de activo
        activo.classList.remove("multimedia-activa");

        // añadir clase al nuevo item y actualizar transform
        const nuevoActivo = items[nuevoIndex];
        nuevoActivo.classList.add("multimedia-activa");

        let traslacionAcumulada = 0;

        for (let i = 0; i < nuevoIndex; i++) {
            traslacionAcumulada += items[i].offsetWidth;
        }

        pista.style.transform = `translateX(-${traslacionAcumulada}px)`;

        // detener/pausar videos inactivos y reproducir el nuevo si es video
        items.forEach((item) => {
            const video = item.querySelector("video");
            if (video) {
                video.pause();
            }
        });
        const nuevoVideo = nuevoActivo.querySelector("video");
        if (nuevoVideo) {
            nuevoVideo.play();
        }
    }
});

// Al iniciar
window.addEventListener("DOMContentLoaded", async () => {
    await cargarPublicaciones("aprobadas");
});

function mostrarMensajeUI(mensaje, tipo = "info", duracionMs = DURACION_MS) {
    if (notificacionActiva) {
        // detiene el temporizador de cierre para que no se elimine sola
        clearTimeout(temporizadorCierre);
        temporizadorCierre = null;

        // elimina inmediatamente la notificación anterior
        notificacionActiva.remove();
        notificacionActiva = null;
    }

    if (!contenedorNotificaciones) {
        console.error(
            "Contenedor de notificaciones no encontrado en el DOM (#notificaciones-ui)."
        );
        return;
    }

    const notificacion = document.createElement("div");
    notificacion.classList.add(
        "notificacion-flotante",
        "notificacion-inicial",
        `tipo-${tipo}`
    );

    notificacion.innerHTML = `
        <span class="icono">${obtenerIcono(tipo)}</span>
        <p>${mensaje}</p>
    `;

    notificacionActiva = notificacion;
    contenedorNotificaciones.appendChild(notificacion);

    // se activa la animacion de entrada
    setTimeout(() => {
        // solo se quita la clase si la notificacion sigue siendo la misma
        if (notificacionActiva === notificacion) {
            notificacion.classList.remove("notificacion-inicial");
        }
    }, 0);

    // se activa la eliminacion despues de X tiempo
    const duracionAnimacion = 300; // Duración de la animación en css
    const tiempoEliminar = duracionAnimacion + 50;

    const nuevoCierre = setTimeout(() => {
        // animacion de salida
        notificacion.classList.add("ocultando");

        setTimeout(() => {
            // eliminar del DOM
            notificacion.remove();

            // limpiar referencia si sigue siendo la misma notificacion
            if (notificacionActiva === notificacion) {
                notificacionActiva = null;
                temporizadorCierre = null;
            }
        }, tiempoEliminar);
    }, duracionMs);
    temporizadorCierre = nuevoCierre;
}

// Funcion para obtener el icono SVG según el tipo de mensaje
function obtenerIcono(tipo) {
    const svgNormalizado =
        'fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"';

    switch (tipo) {
        case "success":
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
            `;
        case "error":
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>

            `;
        case "warning":
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
            `;
        case "info":
        default:
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                </svg>

            `;
    }
}
