import * as util from "./util.js";
let notificacionActiva = null;
let temporizadorCierre = null;
let contenedorNotificaciones = document.getElementById("notificaciones-ui");
let DURACION_MS = 4000;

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

const errorSpan = document.querySelector(".error");
const errorRespuestaSpan = document.querySelectorAll(".error-respuesta");

let rolActual = localStorage.getItem("rol"); // "Admin", "Usuario" o "invitado"
if(!rolActual){
    rolActual = "invitado";
}
const usuarioIdLogueado = localStorage.getItem("usuario_id");

const idPublicacion = document
    .getElementById("id-publicacion")
    .textContent.trim();

util.configurarMensajes(contenedorNotificaciones);


let total_comentarios = 0;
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

// Mostrar/ocultar comentarios
btnComentarios.addEventListener("click", (e) => {
    const textarea = document.querySelectorAll("textarea");
    const areaResponder = document.querySelectorAll(".area-responder");

    e.preventDefault();
    const visible = contenedorComentarios.style.display === "block";
    contenedorComentarios.style.display = visible ? "none" : "block";
    btnComentarios.classList.toggle("activo", !visible);
    limpiarErrores();

    textarea.forEach((text) => {
        text.value = "";
    });

    areaResponder.forEach((area) => {
        area.remove();
    });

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

// crear el html del comentario
function crearComentario(
    comentarioId,
    usuario,
    texto,
    fecha,
    avatarBase64,
    avatarMime,
    esRespuesta = false,
    padreId = null,
    estado
) {
    const contenedor = document.createElement("div");
    contenedor.classList.add("contenedor-comentario");

    if (esRespuesta) contenedor.classList.add("respuesta"); // Si es respuesta se le añade la rayita al lado
    contenedor.dataset.id = comentarioId;
    if (padreId) contenedor.dataset.padre = padreId;

    if(estado === 0){
        texto = "[Comentario eliminado por el administrador]";
    }

    const rolActual = localStorage.getItem("rol") || "invitado";
    const avatarSrc = `data:${avatarMime};base64,${avatarBase64}`; // Se crea el src de la img
    contenedor.innerHTML = `
        <span class="id-comentario">${comentarioId}</span>
        <div class="info-comentario">
            <div class="foto-usuario-comentario">
                <img src="${avatarSrc}" alt="foto-usuario" />                      
          </div>
          <span class="usuario-comentario">${usuario}</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#E1F7E7" stroke="#E1F7E7" viewBox="0 0 24 24" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
          </svg>
          <span class="fecha-comentario">${fecha}</span>
        </div>
        <div class="comentario">
          <span class="texto-comentario">${texto}</span>
        </div>
        <div class="botones-comentario"> 
            ${
                // Si NO es respuesta, se muestra el boton para poder responder
                esRespuesta || estado === 0 || rolActual === "invitado"
                    ? ""
                    : `<button class="btn-responder-comentario">Responder</button>`
            }
          ${
              // Si es admin, se muestra el mensaje para poder eliminar
              rolActual === "Admin"
                  ? `<button class="btn-eliminar-comentario" data-comentario-id="${comentarioId}">Eliminar</button>`
                  : ""
          }
        </div>
    `;
    return contenedor;
}

function renderizarComentario(datosComentario) {
    const comentarioId =
        datosComentario.comentario_id ||
        Math.random().toString(36).substr(2, 9);
    const usuarioNombre = datosComentario.nombre || "Usuario Desconocido";
    const textoComentario = datosComentario.descripcion || "Sin contenido.";

    const fechaObj = new Date(datosComentario.fecha_creacion);
    const fechaFormateada = fechaObj.toLocaleDateString();

    const esRespuesta = datosComentario.padre_id !== null;
    const padreId = datosComentario.padre_id;

    const avatarBase64 = datosComentario.usuario_avatar;
    const avatarMime = datosComentario.avatar_mime;
    const estado = datosComentario.estado;

    return crearComentario(
        comentarioId,
        usuarioNombre,
        textoComentario,
        fechaFormateada,
        avatarBase64,
        avatarMime,
        esRespuesta,
        padreId,
        estado
    ).outerHTML; // se retorna el html como outer pq se acumula todo el html y se inyecta luego
}

// Funcion principal para cargar los comentarios
async function cargarComentariosDePublicacion() {
    const contenedorTarget = document.querySelector(".comentarios-publicacion");
    contenedorTarget.innerHTML =
        '<p class="datos-vacios">Cargando comentarios...</p>';

    try {
        // traerse los comentarios de la publi
        let params = new URLSearchParams({ publicacion_id: idPublicacion });
        const respuesta = await fetch(
            `${BASE_URL}/api/interaccion/obtener-comentarios?${params.toString()}`
        );
        const data = await respuesta.json();

        // Si no hay comentarios o si es error
        if (
            !respuesta.ok ||
            !data.exito ||
            !data.datos ||
            Object.keys(data.datos).length === 0
        ) {
            let mensaje = rolActual !== "invitado" ? "Sé el primero en comentar." : "No hay comentarios. Inicia sesión para ser el primero en comentar.";
            contenedorTarget.innerHTML =
                `<p class="datos-vacios">${mensaje}</p>`;
            return;
        }

        let comentariosHTML = "";
        contenedorTarget.innerHTML = ""; // limpiar el contenedor
        // se convierte el objeto en array
        const comentariosArray = data.datos ? Object.values(data.datos) : [];

        // se itera
        comentariosArray.forEach((comentario) => {
            comentariosHTML += renderizarComentario(comentario);
        });

        // se inyecta el html
        contenedorTarget.innerHTML = comentariosHTML;
    } catch (error) {
        mostrarMensajeUI(
            "Error al cargar la lista de comentarios: " + error,
            "error"
        );
        console.error("Error al cargar la lista de comentarios:", error);
        contenedorTarget.innerHTML =
            '<p class="datos-vacios">Error al cargar los comentarios.</p>';
    }
}

// --- Delegación de eventos global ---
document.addEventListener("click", async (e) => {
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

    //  se crea el area para responder
    const btnResponder = e.target.closest(".btn-responder-comentario");
    if (btnResponder) {
        e.preventDefault();
        const comentarioPadre = btnResponder.closest(".contenedor-comentario");

        // si ya hay un textarea se elimina
        const existente = comentarioPadre.querySelector(".area-responder");
        if (existente) {
            existente.remove();
            return;
        }

        // obtener avatar del usuario logueado
        const avatarBase64 = AVATAR || "";
        const avatarMime = AVATAR_MIME || "image/png";
        const avatarSrc = `data:${avatarMime};base64,${avatarBase64}`;

        // se crea el area de responder
        const areaResponder = document.createElement("div");
        areaResponder.classList.add("area-responder");
        areaResponder.innerHTML = `
        <div class="foto-usuario-responder">
            <img src="${avatarSrc}" alt="foto-usuario" />
        </div>
        <div class="barra">
            <div class="contenedor-textarea">
                <textarea class="responder-comentario" name="responder-comentario" placeholder="Responder"></textarea>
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
            <span class="error-respuesta ocultar">El campo no puede estar vacio</span>
        </div>
    `;

        // si ya hay respuestas se inserta arriba de la ultima
        const primeraRespuesta = comentarioPadre.querySelector(".respuesta");
        if (primeraRespuesta) {
            comentarioPadre.insertBefore(areaResponder, primeraRespuesta);
        } else {
            comentarioPadre.appendChild(areaResponder);
        }
    }

    // para enviar respuesta
    const btnEnviarRespuesta = e.target.closest(".btn-enviar-respuesta");

    if (btnEnviarRespuesta) {
        e.preventDefault();

        // se obtiene el area de responder
        const areaResponder = btnEnviarRespuesta.closest(".area-responder");
        // se obtiene el comentario padre
        const comentarioPadreElemento = areaResponder
            ? areaResponder.closest(".contenedor-comentario")
            : null;

        // se obtiene el texto
        const texto = areaResponder
            ? areaResponder.querySelector("textarea").value.trim()
            : "";

        // se obtiene el id del comentario padre
        const padreIdElement = comentarioPadreElemento
            ? comentarioPadreElemento.querySelector(".id-comentario")
            : null;

        // se obtienen el id de la publicacion y usuario, junto con el nombre y avatar
        const idPublicacion = document
            .getElementById("id-publicacion")
            .textContent.trim();
        const usuarioId = localStorage.getItem("usuario_id");
        const nombreUsuario = localStorage.getItem("nombre") || "Invitado";
        const avatarBase64 = AVATAR || "";
        const avatarMime = AVATAR_MIME || "image/png";
        const errorRespuestaSpan =
            areaResponder.querySelector(".error-respuesta");

        limpiarErrores();
        if (texto == "") {
            if (errorRespuestaSpan) {
                errorRespuestaSpan.classList.remove("ocultar");
            }
            return;
        }

        if (!usuarioId || usuarioId === "0") {
            alert("Debes iniciar sesión para responder.");
            return;
        }
        if (!padreIdElement) {
            mostrarMensajeUI(
                "No se pudo identificar el comentario padre para la respuesta.",
                "error"
            );
            console.error(
                "No se pudo identificar el comentario padre para la respuesta."
            );
            return;
        }

        const padreId = padreIdElement.textContent.trim();
        let estado = 1;
        // se crea el comentario temporal para el UI
        const nuevoComentario = crearComentario(
            "TEMP_ID",
            nombreUsuario,
            texto,
            new Date().toLocaleDateString(),
            avatarBase64,
            avatarMime,
            true,
            padreIdElement,
            estado
        );

        areaResponder.querySelector("textarea").disabled = true;
        btnEnviarRespuesta.disabled = true;

        const todas = document.querySelectorAll(
            ".contenedor-comentario.respuesta"
        );

        let ultimaResp = null;

        todas.forEach((r) => {
            if (r.dataset.padre == padreId) {
                ultimaResp = r;
            }
        });

        if (ultimaResp) {
            ultimaResp.insertAdjacentElement("afterend", nuevoComentario);
        } else {
            comentarioPadreElemento.insertAdjacentElement(
                "afterend",
                nuevoComentario
            );
        }

        const contenedor = document.getElementById("comentarios-contenedor");
        nuevoComentario.scrollIntoView({
            top: contenedor.scrollHeight,
            behavior: "smooth",
            block: "center",
        });

        try {
            // llamada a la API para crear la respuesta
            const url = `${BASE_URL}/api/interaccion/crear-comentario`;
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    publicacion_id: idPublicacion,
                    usuario_id: usuarioId,
                    padre_id: padreId,
                    descripcion: texto,
                }),
            });

            if (!response.ok)
                throw new Error("Error de red al enviar la respuesta.");

            const data = await response.json();

            // Si la respuesta es exitosa
            if (data.exito) {
                // se actualiza el ID temporal con el real
                const tempSpan =
                    nuevoComentario.querySelector(".id-comentario");

                //
                if (tempSpan && data.id) {
                    tempSpan.textContent = data.id;
                }

                const comentarios_numero = document.querySelector(
                    ".numero-comentarios-publicacion"
                );
                total_comentarios += 1;
                comentarios_numero.textContent = `${total_comentarios}`;
                mostrarMensajeUI("Respuesta registrada con éxito.", "success");
            } else {
                throw new Error(data.mensaje || "Fallo en la BD.");
            }
        } catch (error) {
            console.error("Error al crear respuesta:", error);

            if (comentarioPadreElemento) {
                nuevoComentario.remove();
            }
            mostrarMensajeUI(
                "Error al enviar la respuesta. Inténtalo de nuevo.",
                "error"
            );
        } finally {
            btnEnviarRespuesta.disabled = false;
            areaResponder.querySelector("textarea").disabled = false;
            areaResponder.querySelector("textarea").value = "";
            areaResponder.remove();
        }
    }

    const btnLikeContenedor = e.target.closest(".btn-like-publicacion");
    if (btnLikeContenedor) {
        e.preventDefault();

        if (rolActual !== "Admin" && rolActual !== "Usuario") {
         mostrarMensajeUI(
                "Debes iniciar sesión para dar like.",
                "warning", 2000
            );
/*             window.location.href = `${BASE_URL}/login`;
 */        } 
        const idPublicacionElement = document.getElementById("id-publicacion");
        const usuarioIdElement = document.getElementById(
            "id-publicacion-usuario"
        );

        if (!idPublicacionElement || !usuarioIdElement) {
            console.error(
                "No se pudo encontrar el ID de la publicación o del usuario."
            );
            return;
        }

        const idPublicacion = idPublicacionElement.textContent.trim();
        const usuarioId = usuarioIdElement.textContent.trim(); // autor de la publi

        // si esta logueado
        if (!usuarioIdLogueado || usuarioIdLogueado === "0") {
            return;
        }

        // si es su misma publi no puede darle like
        if (usuarioId == usuarioIdLogueado) return;

        // ver si ya estaba activo
        const estaActivo = btnLikeContenedor.classList.contains("activo");

        // toggle visualmente
        btnLikeContenedor.classList.toggle("activo");

        // actualizar contador visualmente
        const spanContador = btnLikeContenedor.querySelector(
            ".numero-likes-publicacion"
        );

        let likesActuales = parseInt(spanContador.textContent) || 0;

        // actualizar el contador segun el estado
        likesActuales = estaActivo ? likesActuales - 1 : likesActuales + 1;
        spanContador.textContent = likesActuales;

        // llamada a la API para registrar el like
        try {
            const url = `${BASE_URL}/api/interaccion/toggle-reaccion`;
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    publicacion_id: idPublicacion,
                    usuario_id: usuarioIdLogueado,
                }),
            });

            if (!response.ok) throw new Error("Error al alternar el like.");

            const data = await response.json();

            if (!data.exito) {
                throw new Error(data.mensaje || "Fallo en la BD.");
            }
        } catch (error) {
            mostrarMensajeUI(`Error al registrar el like ${error}`, "error");
            console.error("Error al alternar like:", error);

            // revertir cambios visuales
            btnLikeContenedor.classList.toggle("activo");
            spanContador.textContent = estaActivo
                ? likesActuales + 1
                : likesActuales - 1;
        }
    }

    const btnEliminar = e.target.closest(".btn-eliminar-comentario");
    const btnConfirmarEliminar = e.target.closest(
        ".botones-mensaje-eliminar button:last-child"
    );

    // modal de confirmacion
    if (btnEliminar && rolActual === "Admin") {
        e.preventDefault();

        const comentarioContenedor = btnEliminar.closest(
            ".contenedor-comentario"
        );
        const comentarioIdSpan =
            comentarioContenedor.querySelector(".id-comentario");

        if (!comentarioIdSpan) {
            mostrarMensajeUI(
                "No se pudo obtener el ID del comentario.",
                "error"
            );
            return;
        }

        const comentarioIdAeliminar = comentarioIdSpan.textContent.trim();

        overlay.style.display = "block";
        mensajeEliminar.style.display = "flex";
        document.documentElement.classList.add("no-scroll-sidebar");

        mensajeEliminar.dataset.comentarioId = comentarioIdAeliminar;
    }

    // confirmar y llamar al api para eliminar
    if (btnConfirmarEliminar && mensajeEliminar.dataset.comentarioId) {
        e.preventDefault();

        const idParaEliminar = mensajeEliminar.dataset.comentarioId;

        cerrarMensajes();

        try {
            const url = `${BASE_URL}/api/interaccion/eliminar-comentario`;
            const respuesta = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    comentario_id: idParaEliminar,
                    rol: rolActual,
                }),
            });

            if (!respuesta.ok) throw new Error("Error de red al eliminar.");

            const data = await respuesta.json();

            if (data.exito) {
                await cargarComentariosDePublicacion();

                const comentarios_numero = document.querySelector(
                    ".numero-comentarios-publicacion"
                );
                total_comentarios = Math.max(total_comentarios - 1, 0);
                comentarios_numero.textContent = `${total_comentarios}`;
                mostrarMensajeUI(
                    data.mensaje || "Comentario eliminado.",
                    "success"
                );
            } else {
                throw new Error(data.mensaje || "Fallo en la BD.");
            }
        } catch (error) {
            console.error("Error al eliminar comentario:", error);
            mostrarMensajeUI("Fallo al eliminar: " + error.message, "error");
        }
    }
});

btnEnviarComentario.addEventListener("click", async (e) => {
    e.preventDefault();

    // obtener el texto
    limpiarErrores();

    const texto = textarea.value.trim();
    if (texto === "") {
        if (errorSpan) {
            errorSpan.classList.remove("ocultar");
        }
        /* mostrarMensajeUI("El comentario no puede estar vacío.", "warning"); */
        return;
    }

    const idPublicacion = document
        .getElementById("id-publicacion")
        .textContent.trim();
    const usuarioId = localStorage.getItem("usuario_id");
    const nombreUsuario = localStorage.getItem("nombre") || "Invitado";
    const avatarBase64 = AVATAR || "";
    const avatarMime = AVATAR_MIME || "image/png";

    if (!usuarioId || usuarioId === "0") {
        alert("Debes iniciar sesión para comentar.");
        window.location.href = `${BASE_URL}/login`;
        return;
    }

    const mensajeVacio = contenedorComentarios.querySelector(".datos-vacios");
    if (
        mensajeVacio &&
        mensajeVacio.textContent.includes("Sé el primero en comentar")
    ) {
        mensajeVacio.remove();
    }

    const antiguoHTML = contenedorComentarios.innerHTML;
    let estado = 1;

    const nuevoComentario = crearComentario(
        "TEMP_ID",
        nombreUsuario,
        texto,
        new Date().toLocaleDateString(),
        avatarBase64,
        avatarMime,
        false,
        estado
    );

    textarea.disabled = true;
    btnEnviarComentario.disabled = true;

    // Insertar el comentario temporal
    contenedorComentarios.insertBefore(
        nuevoComentario,
        contenedorComentarios.firstChild
    );
    textarea.value = "";
    textarea.style.height = "45px";

    nuevoComentario.scrollIntoView({
        top: contenedorComentarios.scrollHeight,
        behavior: "smooth",
        block: "center",
    });

    try {
        const respuesta = await fetch(
            `${BASE_URL}/api/interaccion/crear-comentario`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    publicacion_id: idPublicacion,
                    usuario_id: usuarioId,
                    padre_id: null,
                    descripcion: texto,
                }),
            }
        );

        if (!respuesta.ok)
            throw new Error("Error de red al enviar el comentario.");

        const data = await respuesta.json();

        if (data.exito) {
            const tempSpan = nuevoComentario.querySelector(".id-comentario");
            if (tempSpan && data.id) {
                tempSpan.textContent = data.id;
            }

            const comentarios_numero = document.querySelector(
                ".numero-comentarios-publicacion"
            );
            total_comentarios += 1;
            comentarios_numero.textContent = `${total_comentarios}`;

            mostrarMensajeUI("Comentario registrado con éxito.", "success");
        } else {
            throw new Error(data.mensaje || "Fallo en la BD.");
        }
    } catch (error) {
        console.error("Error al crear comentario:", error);

        contenedorComentarios.innerHTML = antiguoHTML;
        mostrarMensajeUI("Error al enviar el comentario.", "error");
    } finally {
        textarea.disabled = false;
        btnEnviarComentario.disabled = false;
    }
});

document.addEventListener("click", util.manejarNavegacionCarrusel);
document.addEventListener("DOMContentLoaded", async () => {
    await cargarComentariosDePublicacion();
    /* util.inyectarCarrusel(MULTIMEDIA_DATA); */
    const contenedorTarget = document.querySelector(".contenido-principal");
    if (!contenedorTarget) return;
    const contenedorBread = document.querySelector(".breadcrumb");
    const publicaciones = document.querySelector(".publicaciones");
    const cargaHTML =
        '<p class="datos-vacios" id="mensaje-carga-publicacion">Cargando contenido...</p>';
    contenedorTarget.insertAdjacentHTML("beforeend", cargaHTML);

    contenedorBread.style.display = "none";
    publicaciones.style.display = "none";

    cargarDatosPublicacion();
});

async function cargarDatosPublicacion() {
    const idPublicacion = document
        .getElementById("id-publicacion")
        .textContent.trim();
    const autor = document.getElementById("id-publicacion-usuario");
    const pubTitulo = document.querySelector(".titulo-publicacion");
    const pubDescripcion = document.querySelector(".descripcion-publicacion");
    const pubAutorNombre = document.querySelector(".usuario");
    const pubFecha = document.querySelector(".fecha-publicacion");

    const contenedorMultimedia = document.getElementById(
        "contenedor-multimedia"
    );

    const contadorLikes = document.querySelector(".numero-likes-publicacion");
    const contadorComentarios = document.querySelector(
        ".numero-comentarios-publicacion"
    );
    const publicacionLink = document.querySelector(".publicacion-link");
    const mundialLink = document.querySelector(".mundial-link");

    try {
        const params = new URLSearchParams();
        params.append("vista", "id");
        params.append("publicacion_id", idPublicacion);
        params.append("usuario_id_like", usuarioIdLogueado);
        const respuesta = await fetch(
            `${BASE_URL}/api/publicacion/obtener-publicacion?${params.toString()}`
        );
        const data = await respuesta.json();

        if (!respuesta.ok || !data.exito) {
            throw new Error(
                data.mensaje || "Error al obtener los datos de la publicación."
            );
        }

        const publicacion = data.datos;
        pubTitulo.textContent = publicacion.titulo || "Título no disponible";
        pubDescripcion.textContent =
            publicacion.descripcion || "Descripción no disponible";
        pubAutorNombre.textContent =
            publicacion.usuario_nombre || "Autor Desconocido";
        const fechaPub = new Date(publicacion.fecha_aprobacion);
        pubFecha.textContent =
            fechaPub.toLocaleDateString() || "Fecha no disponible";
        autor.textContent = publicacion.usuario_id || "0";
        contadorComentarios.textContent = publicacion.total_comentarios || "0";
        contadorLikes.textContent = publicacion.total_likes || "0";

        if (publicacion.usuario_dio_like) {
            const btnLikePublicacion = document.querySelector(
                ".btn-like-publicacion"
            );
            btnLikePublicacion.classList.add("activo");
        }
        if (publicacion.usuario_id == usuarioIdLogueado) {
            const btnLikePublicacion = document.querySelector(
                ".btn-like-publicacion"
            );
            btnLikePublicacion.classList.add("disabled");
        }

        publicacionLink.href = `${BASE_URL}/publicacion/id=${publicacion.publicacion_id}`;
        publicacionLink.textContent = publicacion.titulo_corto || "Publicación";
        mundialLink.href = `${BASE_URL}/publicaciones/id=${publicacion.mundial_id}`;
        mundialLink.textContent = publicacion.mundial_titulo || "Mundial";

        total_comentarios = publicacion.total_comentarios || 0;

        util.inyectarCarrusel(
            publicacion.multimedias || [],
            contenedorMultimedia
        );
    } catch (error) {
        console.error("Error al cargar los datos de la publicación:", error);
    } finally {
        const contenedorBread = document.querySelector(".breadcrumb");
        const publicaciones = document.querySelector(".publicaciones");
        contenedorBread.style.display = "flex";
        publicaciones.style.display = "block";
        const loadingMessage = document.getElementById(
            "mensaje-carga-publicacion"
        );
        if (loadingMessage) {
            loadingMessage.remove();
        }
    }
}

function limpiarErrores() {
    const selectoresError = [".error", ".error-respuesta"];

    selectoresError.forEach((selector) => {
        const elementos = document.querySelectorAll(selector);
        elementos.forEach((elemento) => {
            elemento.classList.add("ocultar");
        });
    });
}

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
