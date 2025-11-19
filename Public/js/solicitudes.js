let notificacionActiva = null;
let temporizadorCierre = null;
let contenedorNotificaciones = document.getElementById("notificaciones-ui");
let DURACION_MS = 4000;
document.addEventListener("DOMContentLoaded", () => {
    // Variables
    const overlay = document.getElementById("overlay");
    const mensajeAprobar = document.getElementById("mensajeAprobar");
    const mensajeRechazar = document.getElementById("mensajeRechazar");

    let tarjetaSeleccionada = null; // Guarda la tarjeta seleccionada

    const contenedorPublicaciones = document.querySelector("#publicaciones");
    const contenedor = document.querySelector(".contenedor-publicaciones");
    const btnAnterior = document.querySelector(".btn-publicaciones-anterior");
    const btnSiguiente = document.querySelector(".btn-publicaciones-siguiente");
    const textoPaginacion = document.querySelector(".paginacion > span");

    let solicitudId = 1; // Contador global para IDs COMO PRUEBA
    const paginacion = document.querySelector(".paginacion");

    // Numero de publicaciones que quiero que se muestren
    const postsPublicaciones = 3;
    const maxPorPagina = 3; // Máximo de publicaciones por página
    let paginaActual = 1;
    let publicacionesArray = [];
    let totalPublicacionesGlobal = 0;

    let timer;
    // Funcion para cerrar todo de los mensajes
    function cerrarMensajes() {
        overlay.style.display = "none";
        mensajeAprobar.style.display = "none";
        mensajeRechazar.style.display = "none";
        document.documentElement.classList.remove("no-scroll-sidebar");
    }

    // Delegacion de eventos
    document.addEventListener("click", async (e) => {
        // Boton aprobar solicitud
        if (e.target.closest(".btn-aprobar-publicacion")) {
            tarjetaSeleccionada = e.target.closest(".publicacion");
            overlay.style.display = "block";
            mensajeAprobar.style.display = "flex";
            document.documentElement.classList.add("no-scroll-sidebar");
        }

        // Boton rechazar solicitud
        if (e.target.closest(".btn-rechazar-publicacion")) {
            tarjetaSeleccionada = e.target.closest(".publicacion");
            overlay.style.display = "block";
            mensajeRechazar.style.display = "flex";
            document.documentElement.classList.add("no-scroll-sidebar");
        }

        // <------ MENSAJE ------>

        // Botones cerrar (X o Cancelar)
        if (
            e.target.closest(".cerrar-mensaje") ||
            (e.target.tagName === "BUTTON" &&
                e.target.textContent === "Cancelar")
        ) {
            cerrarMensajes();
            tarjetaSeleccionada = null;
        }

        // Boton aprobar mensaje
        if (
            e.target.closest(".cerrar-mensaje") ||
            (e.target.tagName === "BUTTON" &&
                e.target.textContent === "Aceptar")
        ) {
            if (tarjetaSeleccionada) {
                const id =
                    tarjetaSeleccionada.querySelector(
                        ".id-publicacion"
                    ).textContent;

                cerrarMensajes();

                try {
                    const url = `${BASE_URL}/api/publicacion/aprobar-publicacion`;
                    const response = await fetch(url, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/x-www-form-urlencoded",
                        },
                        body: JSON.stringify({
                            publicacion_id: id,
                        }),
                    });

                    const data = await response.json();

                    if (response.ok && data.exito) {
                        const index = publicacionesArray.findIndex((p) =>
                            p.includes(
                                `<span class="id-publicacion">${id}</span>`
                            )
                        );

                        if (index !== -1) {
                            publicacionesArray.splice(index, 1);
                        }

                        if (
                            publicacionesArray.length === 0 &&
                            paginaActual > 1
                        ) {
                            paginaActual--;
                        }
                        await cargarPublicaciones();
                        timer = setTimeout(() => {
                            mostrarMensajeUI(
                                "Procesando aprobación...",
                                "info",
                                1500
                            );
                        }, 300);
                        renderPagina(paginaActual);
                    } else {
                        console.error(
                            "Error al aprobar publicación:",
                            data.mensaje || "Error de red."
                        );
                    }
                } catch (error) {
                    console.error("Error crítico en la conexión:", error);
                } finally {
                    tarjetaSeleccionada = null;
                    timer = setTimeout(() => {
                        mostrarMensajeUI(
                            "Solicitud aprobada.",
                            "success",
                            1500
                        );
                    }, 300);
                }
            }
        }

        // Boton rechazar mensaje
        if (
            e.target.closest(".cerrar-mensaje") ||
            (e.target.tagName === "BUTTON" &&
                e.target.textContent === "Rechazar")
        ) {
            if (tarjetaSeleccionada) {
                const id =
                    tarjetaSeleccionada.querySelector(
                        ".id-publicacion"
                    ).textContent;

                cerrarMensajes();
                try {
                    const url = `${BASE_URL}/api/publicacion/rechazar-publicacion`;

                    const response = await fetch(url, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/x-www-form-urlencoded",
                        },
                        body: JSON.stringify({
                            publicacion_id: id,
                        }),
                    });

                    const data = await response.json();

                    if (response.ok && data.exito) {
                        const index = publicacionesArray.findIndex((p) =>
                            p.includes(
                                `<span class="id-publicacion">${id}</span>`
                            )
                        );

                        if (index !== -1) {
                            publicacionesArray.splice(index, 1);
                        }

                        if (
                            publicacionesArray.length === 0 &&
                            paginaActual > 1
                        ) {
                            paginaActual--;
                        }
                        await cargarPublicaciones();
                        timer = setTimeout(() => {
                            mostrarMensajeUI(
                                "Procesando aprobación...",
                                "info",
                                1500
                            );
                        }, 300);
                        renderPagina(paginaActual);
                    } else {
                        console.error(
                            "Error al aprobar publicación:",
                            data.mensaje || "Error de red."
                        );
                    }
                } catch (error) {
                    console.error("Error crítico en la conexión:", error);
                } finally {
                    tarjetaSeleccionada = null;
                    timer = setTimeout(() => {
                        mostrarMensajeUI(
                            "Solicitud rechazada.",
                            "success",
                            1500
                        );
                    }, 300);
                }
            }
        }

        // Cerrar al hacer clic en overlay
        if (e.target === overlay) {
            cerrarMensajes();
            tarjetaSeleccionada = null;
        }
    });

    // Funcion para crear cada publicacion
    function crearPublicacion(
        i,
        titulo,
        usuario,
        fecha,
        mundial,
        categorias,
        seleccion,
        descripcion,
        multimedias,
        usuario_avatar,
        avatar_mime
    ) {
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

        const hayMultiples = multimediasArray.length > 1;

        const [soloFecha, soloHora] = fecha.split(" ");
        const hora = soloHora.substring(0, 5);
        const fechaFormateada = soloFecha;
        return `
        <div class="publicacion">
            <span class="id-publicacion">${i}</span>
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
            <div class="datos-publicacion">
            <h1>${titulo}</h1>
            <p><strong>Mundial: </strong>${mundial}</p>
            <p>${descripcion}</p>
            <p><strong>Selección: </strong></p>
            <div class="seleccion-publicacion">
                <div class="seleccion">${seleccion}</div>
            </div>
            <p><strong>Categorías:</strong></p>
            <div class="categorias-publicacion">
                ${categorias.map(
                    (categoria) => `<div class="categoria">${categoria}</div>`
                )}
            </div>
            
            <p><strong>Fecha de la publicación: </strong>${fechaFormateada}</p>
            <p><strong>Hora de la publicación: </strong>${hora}</p>
            <div class="datos-usuario">
                <div class="foto-usuario">
                <img src="data:${avatar_mime};base64,${usuario_avatar}" alt="foto-usuario" />
                </div>
                <span class="usuario">${usuario}</span>
            </div>
            </div>
            <div class="botones-publicaciones">
            <button class="btn-rechazar-publicacion">
                <p>Rechazar</p>
            </button>
            <button class="btn-aprobar-publicacion">
                <p>Aprobar</p>
            </button>
            </div>
        </div>
    `;
    }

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

    async function cargarPublicaciones() {
        const params = new URLSearchParams();

        // parametros para pbtener las publis
        const offset = (paginaActual - 1) * maxPorPagina;
        params.append("vista", "pendientes");
        params.append("limit", maxPorPagina);
        params.append("offset", offset);

        loadingTimer = setTimeout(() => {
            mostrarMensajeUI("Obteniendo publicaciones...", "info", 1500);
        }, 300);
        try {
            const respuesta = await fetch(
                `${BASE_URL}/api/publicacion/obtener-publicacion?${params.toString()}`
            );
            const data = await respuesta.json();

            if (!respuesta.ok || !data.exito) {
                throw new Error(data.mensaje || "Error en API");
            }

            const datosPublicaciones = data.datos.publicaciones;
            const totalRegistros = data.datos.total;
            totalPublicacionesGlobal = totalRegistros;
            console.log(
                "Total publicaciones pendientes:",
                totalPublicacionesGlobal
            );

            const publicacionesArrayObjeto = datosPublicaciones
                ? Object.values(datosPublicaciones)
                : [];

            if (
                publicacionesArrayObjeto &&
                publicacionesArrayObjeto.length > 0
            ) {
                publicacionesArray = publicacionesArrayObjeto.map((pub) =>
                    crearPublicacion(
                        pub.publicacion_id,
                        pub.titulo,
                        pub.usuario_nombre,
                        pub.fecha_elaboracion,
                        pub.mundial_titulo,
                        pub.categorias,
                        pub.seleccion,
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

            clearTimeout(loadingTimer);
            mostrarMensajeUI("Publicaciones cargadas.", "success", 1500);

            renderPagina(paginaActual);
        } catch (error) {
            clearTimeout(loadingTimer);
            mostrarMensajeUI(`Error al cargar: ${error}`, "error");
            console.error("Error al cargar publicaciones:", error);
        }
    }

    // Genera todas las publicaciones y los guarda en un array
    /* const publicacionesArray = [];
    for (let i = 0; i < postsPublicaciones; i++) {
        publicacionesArray.push(
            crearPublicacion(
                solicitudId++,
                "Título de la publicación",
                "Copa Mundial de la FIFA Brasil 2014",
                ["Jugadas", "Incidentes"],
                "Mexicana",
                "24/09/2025",
                "Usuario1",
                "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error voluptas, fugiat fuga nesciunt aspernatur, necessitatibus quasi ratione recusandae, tempora unde ex pariatur eum fugit accusantium deleniti suscipit dolorem aliquam quisquam."
            )
        );
    } */

    function acomodoPublicaciones() {
        // Logica para el acomodo de las tarjetas de las publicaciones
        const totalPublicaciones =
            contenedorPublicaciones.querySelectorAll(".publicacion");
        const maxPorFila = 3; // máximo de publicaciones por fila

        totalPublicaciones.forEach((item, i) => {
            // Posicion dentro de la fila (1, 2 o 3)
            const posicionEnFila = (i % maxPorFila) + 1;

            // Numero de fila en la que esta esta publicacion
            const filaActual = Math.floor(i / maxPorFila);

            // Calcula cuantas tarjetas hay en esta fila
            const inicioFila = filaActual * maxPorFila;
            const finFila = Math.min(
                inicioFila + maxPorFila,
                totalPublicaciones.length
            );
            const totalEnFila = finFila - inicioFila;

            item.style.gridColumn = "span 2";

            if (totalEnFila === 1) {
                item.style.gridColumn = "3 / span 2";
            }

            if (totalEnFila === 2) {
                if (posicionEnFila === 1) {
                    item.style.gridColumn = "2 / span 2";
                }
                if (posicionEnFila === 2) {
                    item.style.gridColumn = "4 / span 2";
                }
            }
        });
    }

    // Funcion para renderizar una pagina
    function renderPagina(pagina) {
        if (publicacionesArray.length === 0) {
            contenedorPublicaciones.innerHTML = `
            <p class="datos-vacios">
                <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    <path d="M12 9v4" />
                    <path d="M12 16v.01" />
                </svg>
                No se encontraron publicaciones pendientes.
            </p>`;

            btnAnterior.style.visibility = "hidden";
            btnSiguiente.style.visibility = "hidden";
            textoPaginacion.style.visibility = "hidden";
            return;
        }

        paginacion.style.display = "flex";

        contenedorPublicaciones.innerHTML = publicacionesArray.join(""); // Usa el array completo que viene paginado

        let totalPaginas = Math.ceil(totalPublicacionesGlobal / maxPorPagina);
        textoPaginacion.textContent = `Página ${pagina} de ${totalPaginas}`;

        textoPaginacion.style.visibility = "visible"; // Asegúrate de mostrar estos elementos
        btnAnterior.style.visibility = "visible";
        btnSiguiente.style.visibility = "visible";

        acomodoPublicaciones();
    }

    if (btnAnterior) {
        btnAnterior.addEventListener("click", async () => {
            if (paginaActual > 1) {
                paginaActual--;
                //cargarPublicaciones();
                timer = setTimeout(() => {
                    mostrarMensajeUI("Cargando contenido...", "info", 1500);
                }, 300);

                try {
                    await cargarPublicaciones();
                } catch (error) {
                    console.error("Error al cargar publicaciones:", error);
                    mostrarMensajeUI(
                        `Error al cargar: ${error.message}`,
                        "error"
                    );
                } finally {
                    mostrarMensajeUI(
                        "Contenido cargado con éxito.",
                        "success",
                        1000
                    );
                    clearTimeout(timer);
                }
            }
        });
    }

    if (btnSiguiente) {
        btnSiguiente.addEventListener("click", async () => {
            const totalPaginas = Math.ceil(
                totalPublicacionesGlobal / maxPorPagina
            );

            if (paginaActual < totalPaginas) {
                paginaActual++;

                timer = setTimeout(() => {
                    mostrarMensajeUI("Cargando contenido...", "info", 1500);
                }, 300);

                try {
                    await cargarPublicaciones();

                    mostrarMensajeUI(
                        "Contenido cargado con éxito.",
                        "success",
                        1000
                    );
                } catch (error) {
                    console.error("Error al cargar publicaciones:", error);
                    mostrarMensajeUI(
                        `Error al cargar: ${error.message}`,
                        "error"
                    );
                } finally {
                    clearTimeout(timer);
                }
            }
        });
    }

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

    cargarPublicaciones();

    // Render inicial
    //renderPagina(paginaActual);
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
