const contenedorComentarios = document.querySelector(
    ".comentarios-publicacion"
);
const comentarios = document.querySelectorAll(".contenedor-comentario");
const btnComentarios = document.querySelector(".btn-comentarios-publicacion");
const btnLikesComentarios = document.querySelectorAll(".btn-like-comentario");
const btnEliminarComentarios = document.querySelectorAll(
    ".btn-eliminar-comentario"
);

const contenedorResponder = document.querySelector(".contenedor-responder");
const textarea = document.querySelector(".contenedor-responder textarea");
const btnEnviarComentario = document.querySelector(".btn-enviar-mensaje");

const overlay = document.getElementById("overlay");
const mensajeEliminar = document.getElementById("mensajeEliminar");

const rolActual = localStorage.getItem("rol"); // "Admin", "Usuario" o "invitado"
const usuarioIdLogueado = localStorage.getItem("usuario_id");

// Cerrar mensaje eliminar
function cerrarMensajes() {
    overlay.style.display = "none";
    mensajeEliminar.style.display = "none";
    document.documentElement.classList.remove("no-scroll-sidebar");
}

// --- EVENTOS BÁSICOS ---
/* btnLikes.addEventListener("click", (e) => {
    e.preventDefault();
    if (rolActual !== "Admin" && rolActual !== "Usuario") {
        window.location.href = "/login.html";
    } else {
        btnLikes.classList.toggle("activo");
    }
}); */

btnComentarios.addEventListener("click", (e) => {
    e.preventDefault();
    const visible = contenedorComentarios.style.display === "block";
    contenedorComentarios.style.display = visible ? "none" : "block";
    btnComentarios.classList.toggle("activo", !visible);
    if (rolActual === "Admin" || rolActual === "Usuario") {
        contenedorResponder.style.display = visible ? "none" : "flex";
    }
});

document.addEventListener("click", async (e) => {
    // Si se hace click en un botón de like de comentario
    const btnLikeComentario = e.target.closest(".btn-like-comentario");
    if (btnLikeComentario) {
        e.preventDefault();
    }
});

// Ajustar altura del textarea dinámicamente
document.addEventListener("input", (e) => {
    if (e.target.tagName === "TEXTAREA") {
        const minHeight = 45;
        e.target.style.height = `${minHeight}px`;
        const newHeight = e.target.scrollHeight;
        e.target.style.height = `${Math.min(newHeight, 75)}px`;
    }
});

// --- Mostrar botones según rol ---
comentarios.forEach((comentario) => {
    const btnEliminar = comentario.querySelector(".btn-eliminar-comentario");
    const btnResponder = comentario.querySelector(".btn-responder-comentario");
    const btnLikeComentario = comentario.querySelector(".btn-like-comentario");

    if (rolActual === "Admin") {
        btnEliminar.style.display = "block";
        btnResponder.style.display = "block";
        btnLikeComentario.style.display = "flex";
    } else if (rolActual === "Usuario") {
        btnEliminar.style.display = "none";
        btnResponder.style.display = "block";
        btnLikeComentario.style.display = "flex";
    } else {
        btnEliminar.style.display = "none";
        btnResponder.style.display = "none";
        btnLikeComentario.style.display = "none";
    }
});

// --- Mostrar mensaje eliminar ---
btnEliminarComentarios.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();
        overlay.style.display = "block";
        mensajeEliminar.style.display = "flex";
        document.documentElement.classList.add("no-scroll-sidebar");
    });
});

// --- Crear bloque de comentario o respuesta ---
function crearComentario(usuario, texto, esRespuesta = false) {
    const contenedor = document.createElement("div");
    contenedor.classList.add("contenedor-comentario");
    if (esRespuesta) contenedor.classList.add("respuesta");

    contenedor.innerHTML = `
    <span class="id-comentario">${Math.random()
        .toString(36)
        .substr(2, 9)}</span>
    <div class="info-comentario">
      <div class="foto-usuario-comentario">
        <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
      </div>
      <span class="usuario-comentario">${usuario}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#E1F7E7" stroke="#E1F7E7" viewBox="0 0 24 24" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
      </svg>
      <span class="fecha-comentario">${new Date().toLocaleDateString()}</span>
    </div>
    <div class="comentario">
      <span class="texto-comentario">${texto}</span>
    </div>
    <div class="botones-comentario">
      <button class="btn-like-comentario">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#171717" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"/>
        </svg>
        <span class="numero-likes-publicacion">0</span>
      </button>
      <button class="btn-responder-comentario">Responder</button>
      ${
          rolActual === "Admin"
              ? '<button class="btn-eliminar-comentario">Eliminar</button>'
              : ""
      }
    </div>
  `;
    return contenedor;
}


// --- Delegación de eventos global ---
document.addEventListener("click", async(e) => {
    //  Cerrar mensajes
    if (
        e.target.closest(".cerrar-mensaje") ||
        (e.target.tagName === "BUTTON" &&
            e.target.textContent === "Cancelar") ||
        (e.target.tagName === "BUTTON" &&
            e.target.textContent === "Eliminar comentario") ||
        e.target === overlay
    ) {
        cerrarMensajes();
    }

    //  Crear área de respuesta
    const btnResponder = e.target.closest(".btn-responder-comentario");
    if (btnResponder) {
        e.preventDefault();
        const comentarioPadre = btnResponder.closest(".contenedor-comentario");

        // Si ya existe un textarea abierto, lo eliminamos
        const existente = comentarioPadre.querySelector(".area-responder");
        if (existente) {
            existente.remove();
            return;
        }

        // Crear área de respuesta
        const areaResponder = document.createElement("div");
        areaResponder.classList.add("area-responder");
        areaResponder.innerHTML = `
      <div class="foto-usuario-responder">
        <img src="${BASE_PUBLIC_URL}/img/png/invitado.png" alt="foto-usuario" />
      </div>
      <div class="contenedor-textarea">
        <textarea placeholder="Responder"></textarea>
        <button class="btn-enviar-respuesta">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" stroke-width="1.5" stroke="#202A23" fill="currentColor" stroke-linecap="round" stroke-linejoin="round">
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0 -18" />
            <path d="M16 12l-4 -4" />
            <path d="M16 12h-8" />
            <path d="M12 16l4 -4" />
          </svg>
        </button>
      </div>
    `;

        // Si ya hay respuestas, insertarlo antes de la primera
        const primeraRespuesta = comentarioPadre.querySelector(".respuesta");
        if (primeraRespuesta) {
            comentarioPadre.insertBefore(areaResponder, primeraRespuesta);
        } else {
            comentarioPadre.appendChild(areaResponder);
        }
    }

    //  Enviar respuesta
    const btnEnviar = e.target.closest(".btn-enviar-respuesta");
    if (btnEnviar) {
        const area = btnEnviar.closest(".area-responder");
        const texto = area.querySelector("textarea").value.trim();
        if (texto === "") return;

        const nuevaRespuesta = crearComentario(
            localStorage.getItem("nombre") || "Invitado",
            texto,
            true
        );

        // Insertar respuesta al inicio (debajo del área)
        const comentarioPadre = area.closest(".contenedor-comentario");
        const respuestas = comentarioPadre.querySelectorAll(".respuesta");
        if (respuestas.length > 0) {
            comentarioPadre.insertBefore(nuevaRespuesta, respuestas[0]);
        } else {
            comentarioPadre.appendChild(nuevaRespuesta);
        }

        area.remove();
    }

    const btnLikeContenedor = e.target.closest(".btn-like-publicacion");
    if (btnLikeContenedor) {
        e.preventDefault();

        const publicacionIdElement = document.getElementById('id-publicacion');
        const usuarioIdElement = document.getElementById('id-publicacion-usuario');
        
        if (!publicacionIdElement || !usuarioIdElement) {
            console.error("No se pudo encontrar el ID de la publicación o del usuario.");
            return;
        }

        const publicacionId = publicacionIdElement.textContent.trim();
        const usuarioId = usuarioIdElement.textContent.trim(); // autor de la publi
        
        // si esta logueado
        if (!usuarioIdLogueado || usuarioIdLogueado === '0') {
            return;
        }
        
        // si es su misma publi
        if (usuarioId == usuarioIdLogueado) return;

        const estaActivo = btnLikeContenedor.classList.contains('activo');
        
        btnLikeContenedor.classList.toggle('activo');
        
        const spanContador = btnLikeContenedor.querySelector('.numero-likes-publicacion');
        let likesActuales = parseInt(spanContador.textContent) || 0;
        
        likesActuales = estaActivo ? likesActuales - 1 : likesActuales + 1;
        spanContador.textContent = likesActuales;
        

        try {
            const url = `${BASE_URL}/api/publicacion/toggle-reaccion`; 
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    publicacion_id: publicacionId,
                    usuario_id: usuarioIdLogueado
                })
            });

            if (!response.ok) throw new Error('Error al alternar el like.');
            
            const data = await response.json();

            if (!data.exito) {
                throw new Error(data.mensaje || 'Fallo en la BD.');
            }

        } catch (error) {
            console.error("Error en el toggle de like:", error);
            
            btnLikeContenedor.classList.toggle('activo');
            spanContador.textContent = estaActivo ? likesActuales + 1 : likesActuales - 1;
            
            alert(`No se pudo registrar el like: ${error.message}`);
        }
    }
});

//  Agregar nuevo comentario desde el input principal
btnEnviarComentario.addEventListener("click", (e) => {
    e.preventDefault();
    const texto = textarea.value.trim();
    if (texto === "") return;

    const nuevoComentario = crearComentario(
        localStorage.getItem("nombre") || "Invitado",
        texto
    );
    // Insertar al inicio
    contenedorComentarios.insertBefore(
        nuevoComentario,
        contenedorComentarios.firstChild
    );
    textarea.value = "";
    textarea.style.height = "45px";
});

function crearMultimediaHTML(media, index) {
    const mimeType = media.mime;
    const base64Data = media.data_base64;
    const id = index + 1;
    const isFirst = index === 0 ? " multimedia-activa" : "";
    let contenido;

    if (mimeType.startsWith("image/")) {
        contenido = `<img src="data:${mimeType};base64,${base64Data}" alt="multimedia-${id}" />`;
    } else if (mimeType.startsWith("video/")) {
        contenido = `
            <video controls muted class="video-portada">
                <source src="data:${mimeType};base64,${base64Data}" type="${mimeType}">
                Tu navegador no soporta el video.
            </video>`;
    } else {
        contenido = `<p class="datos-vacios">Archivo no disponible.</p>`;
    }
    return `<div class="carrusel-item${isFirst}">${contenido}</div>`;
}

function inyectarCarrusel(multimediaArray) {
    const contenedorTarget = document.getElementById("contenedor-multimedia");
    if (!contenedorTarget) return;

    // Asegurarse de que sea un array
    const multimedias = Array.isArray(multimediaArray) ? multimediaArray : [];
    const hayMultiples = multimedias.length > 1;
    let itemsCarruselHTML = "";

    multimedias.forEach((media, index) => {
        itemsCarruselHTML += crearMultimediaHTML(media, index);
    });

    // Construir el HTML del carrusel completo
    contenedorTarget.innerHTML = `
        <div class="carrusel-contenedor">
            <div class="carrusel-pista">
                ${itemsCarruselHTML}
            </div>

            ${
                hayMultiples
                    ? `
                <button class="btn-carrusel-anterior">
                    <svg fill="currentColor" width="32" height="32" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.657 18.657a1 1 0 0 1-.707-.293l-5.657-5.657a1 1 0 0 1 0-1.414l5.657-5.657a1 1 0 0 1 1.414 1.414L10.414 12l4.95 4.95a1 1 0 0 1-.707 1.707z"/>
                    </svg>
                </button>
                <button class="btn-carrusel-siguiente">
                    <svg fill="currentColor" width="32" height="32" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9.343 18.657a1 1 0 0 1-.707-1.707l4.95-4.95-4.95-4.95a1 1 0 0 1 1.414-1.414l5.657 5.657a1 1 0 0 1 0 1.414l-5.657 5.657a1 1 0 0 1-.707.293z"/>
                    </svg>
                </button>`
                    : ""
            }
        </div>
    `;
}

// Lógica para el carrusel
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

document.addEventListener("DOMContentLoaded", () => {
    console.log(MULTIMEDIA_DATA);
    inyectarCarrusel(MULTIMEDIA_DATA);
});
