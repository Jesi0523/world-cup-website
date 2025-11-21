// <------ Variables ------>
// PARA LAS NOTIFICACIONES FLOTANTES
let notificacionActiva = null;
let temporizadorCierre = null;
let contenedorNotificaciones = document.getElementById("notificaciones-ui");
let DURACION_MS = 4000;
console.log("Crear.js cargado", PUBLICACION);
const inputTitulo = document.querySelector("#titulo");
const errorTitulo = document.querySelector("#error-titulo");

const inputMundial = document.querySelector("#mundial");
const errorMundial = document.querySelector("#error-mundial");

const inputSeleccion = document.querySelector("#seleccion");
const errorSeleccion = document.querySelector("#error-seleccion");

const pCategoria = document.querySelector("#pCategoria");
const categorias = document.querySelectorAll('input[name="categoria[]"]');
const errorCategoria = document.querySelector("#error-categoria");

const inputDescripcion = document.querySelector("#descripcion");
const errorDescripcion = document.querySelector("#error-descripcion");

const inputMultimedia = document.getElementById("multimedia");
const btnCargar = document.getElementById("btn-cargar-multimedia");
const espacioMultimedia = document.getElementById("espacio-multimedia");
const paginacion = document.querySelector(".paginacion");
const btnAnterior = document.querySelector(".btn-multimedia-anterior");
const btnSiguiente = document.querySelector(".btn-multimedia-siguiente");
const pagina = document.querySelector("#pagina");
let archivos = []; // Se guardan los archivos multimedia
let indiceActual = 0;

const botonRegistrar = document.querySelector(".btn-publicar");
// <------ MULTIMEDIA ------>
function b64toBlob(b64Data, contentType = "", sliceSize = 512) {
    const byteCharacters = atob(b64Data);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
        const slice = byteCharacters.slice(offset, offset + sliceSize);

        const byteNumbers = new Array(slice.length);
        for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers);
        byteArrays.push(byteArray);
    }

    return new Blob(byteArrays, { type: contentType });
}

btnCargar.addEventListener("click", (e) => {
    e.preventDefault();
    inputMultimedia.click();
});

inputMultimedia.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Valida que solo sean imagenes o videos
    const esImagen = file.type.startsWith("image/");
    const esVideo = file.type.startsWith("video/");

    if (!esImagen && !esVideo) {
        alert("Solo se permiten imágenes o videos.");
        inputMultimedia.value = "";
        return;
    }

    // Valida que sean maximo 3 archivos
    if (archivos.length >= 3) {
        alert("Solo puedes cargar un máximo de 3 archivos multimedia.");
        inputMultimedia.value = "";
        return;
    }

    archivos.push(file);
    indiceActual = archivos.length - 1;
    mostrarMultimedia();

    inputMultimedia.value = "";
});

function mostrarMultimedia() {
    if (archivos.length === 0) {
        espacioMultimedia.innerHTML = "<p>No hay archivos cargados</p>";
        pagina.textContent = "0";
        paginacion.style.display = "none";
        return;
    }

    const file = archivos[indiceActual];
    const url = URL.createObjectURL(file);

    let contenido = "";

    if (file.type.startsWith("image/")) {
        contenido = `
      <img src="${url}" alt="imagen">
    `;
    } else if (file.type.startsWith("video/")) {
        contenido = `
      <video controls>
        <source src="${url}" type="${file.type}">
      </video>`;
    }

    // Boton eliminar multimedia
    contenido += `
    <button class="btn-eliminar">
      Eliminar
    </button>
  `;

    espacioMultimedia.innerHTML = contenido;

    // Actualiza la paginacion
    pagina.textContent = `${indiceActual + 1} / ${archivos.length}`;
    document.querySelector(".paginacion").style.display = "flex";

    // Elimina el archivo actual
    document.querySelector(".btn-eliminar").addEventListener("click", () => {
        archivos.splice(indiceActual, 1);

        if (indiceActual >= archivos.length) {
            indiceActual = archivos.length - 1;
        }

        mostrarMultimedia();
    });
}

btnAnterior.addEventListener("click", (e) => {
    e.preventDefault();
    if (archivos.length > 0) {
        indiceActual = (indiceActual - 1 + archivos.length) % archivos.length;
        mostrarMultimedia();
    }
});

btnSiguiente.addEventListener("click", (e) => {
    e.preventDefault();
    if (archivos.length > 0) {
        indiceActual = (indiceActual + 1) % archivos.length;
        mostrarMultimedia();
    }
});

// <------ PUBLICAR ------>

botonRegistrar.addEventListener("click", async (e) => {
    e.preventDefault();

    let errores = false;
    let errorScroll = false;

    let categoriaSeleccionada = false;

    // TITULO
    if (inputTitulo.value.trim() === "") {
        errorTitulo.textContent = "Debe llenar este campo.";
        errorTitulo.style.display = "block";
        errores = true;
    } else if (inputTitulo.value.trim().length > 250) {
        errorTitulo.textContent = "No debe sobrepasar los 250 caracteres.";
        errorTitulo.style.display = "block";
        errores = true;
    } else {
        errorTitulo.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputTitulo.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // MUNDIAL
    if (!inputMundial.value) {
        errorMundial.style.display = "block";
        errores = true;
    } else {
        errorMundial.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputMundial.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // SELECCION
    /* if (!inputSeleccion.value) {
        errorSeleccion.style.display = "block";
        errores = true;
    } else {
        errorSeleccion.style.display = "none";
    } */

    /* if (errores === true && errorScroll === false) {
        inputSeleccion.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    } */

    // CATEGORIA
    categorias.forEach((checkbox) => {
        if (checkbox.checked) {
            categoriaSeleccionada = true;
        }
    });

    if (!categoriaSeleccionada) {
        errorCategoria.style.display = "block";
        errores = true;
    } else {
        errorCategoria.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        pCategoria.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // DESCRIPCION
    if (inputDescripcion.value.trim() === "") {
        errorDescripcion.textContent = "Debe llenar este campo.";
        errorDescripcion.style.display = "block";
        errores = true;
    } else if (inputDescripcion.value.trim().length > 1500) {
        errorDescripcion.textContent =
            "No debe sobrepasar los 1,500 caracteres.";
        errorDescripcion.style.display = "block";
        errores = true;
    } else {
        errorDescripcion.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputDescripcion.scrollIntoView({
            behavior: "smooth",
            block: "center",
        }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // MULTIMEDIA
    if (archivos.length === 0) {
        espacioMultimedia.innerHTML = `
    <p>Debe cargar al menos una imagen o un video.</p>
    `;
        errores = true;

        if (errorScroll === false) {
            espacioMultimedia.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
            errorScroll = true;
        }
    }

    // SI SE CUMPLE TODO
    if (!errores) {
        botonRegistrar.disabled = true;
        botonRegistrar.textContent = "Publicando...";

        const esEdicion =
            typeof PUBLICACION === "object" &&
            PUBLICACION !== null &&
            PUBLICACION.publicacion_id;

        const publicacionId = esEdicion ? PUBLICACION.publicacion_id : null;

        const url = esEdicion
            ? `${BASE_URL}/api/publicacion/${publicacionId}`
            : `${BASE_URL}/api/publicacion`;

        const method = esEdicion ? "POST" : "POST";
        botonRegistrar.disabled = true;

        esEdicion
            ? mostrarMensajeUI("Enviando cambios...", "info")
            : mostrarMensajeUI("Publicando...", "info");

        try {
            const formData = new FormData();

            formData.append("titulo", inputTitulo.value.trim());
            formData.append("mundial", inputMundial.value);
            formData.append("seleccion", inputSeleccion.value ?? null);
            formData.append("descripcion", inputDescripcion.value.trim());

            categorias.forEach((checkbox) => {
                if (checkbox.checked) {
                    formData.append("categoria[]", checkbox.value);
                }
            });

            archivos.forEach((file) => {
                formData.append("multimedia[]", file, file.name);
            });

            const response = await fetch(url, {
                method: method,
                body: formData,
            });

            const data = await response.json();

            if (!response.ok || !data.exito) {
                throw data;
            }

            const mensajeFinal = esEdicion
                ? "Cambios guardados con éxito"
                : "Publicacion enviada con éxito";
            mostrarMensajeUI(mensajeFinal, "success");
            document.getElementById("overlay").style.display = "block";
            document.documentElement.classList.add("no-scroll-sidebar");
            document.getElementById("mensajeExito").style.display = "flex";
        } catch (error) {
            console.error("Error al crear la publicación:", error);
            mensajeError =
                error.mensaje ||
                "Ocurrió un error al publicar. Inténtalo de nuevo.";
            mostrarMensajeUI(mensajeError, "error");
        } finally {
            botonRegistrar.disabled = false;
            botonRegistrar.textContent = "Publicar";
        }
    }
});

// Si se le da click al overlay oculta el mensaje
document.getElementById("overlay").addEventListener("click", () => {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("mensajeExito").style.display = "none";
    document.documentElement.classList.remove("no-scroll-sidebar");
    window.location.href = `${BASE_URL}/perfil`;
});

function inicializarEdicion() {
    if (
        PUBLICACION &&
        PUBLICACION.multimedias &&
        PUBLICACION.multimedias.length > 0
    ) {
        botonRegistrar.textContent = "Enviar cambios";
        mostrarMensajeUI(
            "Cargando datos de la publicación para edición...",
            "info",
            2000
        );
        PUBLICACION.multimedias.forEach((media) => {
            const blob = b64toBlob(media.data_base64, media.mime);

            const filename = `multimedia_edicion_${archivos.length + 1}`;
            const file = new File([blob], filename, { type: media.mime });

            archivos.push(file);
        });

        if (archivos.length > 0) {
            indiceActual = 0;
            mostrarMultimedia();
        }
    }
}
inicializarEdicion();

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
