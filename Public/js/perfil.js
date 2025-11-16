// <------- Variables ------->
const btnLogout = document.querySelector(".btn-logout");
const contenedorPublicaciones = document.querySelector(".publicaciones");
let paginaActual = 1;
let publicacionesArray = [];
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
    multimedias,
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
    multimedias,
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
    contenedorPublicaciones.innerHTML = "";
    if (tipo === "aprobadas") {
        contenedor.innerHTML = await publicacionesAprobadas();
        botonesPublicaciones();
    }
    if (tipo === "rechazadas") {
        contenedor.innerHTML = await publicacionesRechazadas();
        botonesPublicacionesRechazadas();
    }
    if (tipo === "pendientes") {
        contenedor.innerHTML = await publicacionesPendientes();
    }

    if(publicacionesArray.length === 0){
        contenedorPublicaciones.innerHTML = `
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
            contenedorPublicaciones.innerHTML = `
              <p class="datos-vacios">
                  <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                      <path d="M12 9v4" />
                      <path d="M12 16v.01" />
                  </svg>
                  No se encontraron publicaciones.
              </p>`;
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
            contenedorPublicaciones.innerHTML = `
              <p class="datos-vacios">
                  <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                      <path d="M12 9v4" />
                      <path d="M12 16v.01" />
                  </svg>
                  No se encontraron publicaciones.
              </p>`;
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
        
        if (!contenedorPersonas) return;
        const botones = [btnLikes, btnComentarios].filter(boton => boton !== null);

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
