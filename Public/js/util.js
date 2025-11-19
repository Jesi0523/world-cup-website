
// AUXILIARES PARA MENSAJES UI
let notificacionActiva = null;
let temporizadorCierre = null;
let contenedorNotificaciones = null;
let DURACION_MS = 4000;

// funcion para configurar el contenedor y duracion de los mensajes UI 
export function configurarMensajes(contenedorId) {
    contenedorNotificaciones = document.getElementById(contenedorId);
}

// funcion para mostrar mensajes flotantes en la UI
export function mostrarMensajeUI(mensaje, tipo = "info") {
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
    }, DURACION_MS);
    temporizadorCierre = nuevoCierre;
}

// Funcion para obtener el icono SVG según el tipo de mensaje
export function obtenerIcono(tipo) {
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

// CARRUSEL MULTIMEDIA

export function crearMultimediaHTML(media, index) {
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


export function inyectarCarrusel(multimediaArray) {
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

export function manejarNavegacionCarrusel(e) {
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

        // Eliminar clase de activo
        activo.classList.remove("multimedia-activa");

        // Añadir clase al nuevo item y actualizar transform
        const nuevoActivo = items[nuevoIndex];
        nuevoActivo.classList.add("multimedia-activa");

        let traslacionAcumulada = 0;

        for (let i = 0; i < nuevoIndex; i++) {
            traslacionAcumulada += items[i].offsetWidth;
        }

        pista.style.transform = `translateX(-${traslacionAcumulada}px)`;

        // Control de videos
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
}