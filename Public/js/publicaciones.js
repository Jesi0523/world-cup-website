let notificacionActiva = null;
let temporizadorCierre = null;
let contenedorNotificaciones = document.getElementById("notificaciones-ui");
let DURACION_MS = 4000;
document.addEventListener("DOMContentLoaded", () => {
    // === VARIABLES ===
    const botonesCategorias = document.querySelectorAll(".secciones button");
    const contenedorFiltros = document.querySelector(".filtros");
    const contenedorPublicaciones = document.querySelector("#publicaciones");
    const btnAnterior = document.querySelector(".btn-publicaciones-anterior");
    const btnSiguiente = document.querySelector(".btn-publicaciones-siguiente");
    const textoPaginacion = document.querySelector(".paginacion > span");
    const botonTodos = document.querySelector(
        ".secciones button[value='todos']"
    );
    const orden = document.querySelector("#orden");
    const usuarioId = localStorage.getItem("usuario_id");
    const paginacion = document.querySelector(".paginacion");

    // Estado
    const maxPorPagina = 6;
    let paginaActual = 1;
    let publicacionesArray = []; // Este array guardará el HTML de las publicaciones
    let totalPublicacionesGlobal = 0;
    let ordenar_por = "cronologia";
    let loadingTimer;
    let loadingTimer2;
    // === FUNCIONES ===

    orden.addEventListener("change", async (e) => {
        ordenar_por = e.target.value;
        paginaActual = 1;
        loadingTimer = setTimeout(() => {
            mostrarMensajeUI(
                "Ordenando contenido...",
                "info",
                1500
            );
        }, 300);

        try {
            await cargarPublicaciones(); 
        } catch (error) {
            console.error("Error al cargar publicaciones:", error);
            mostrarMensajeUI(`Error al cargar: ${error.message}`, "error");
        } finally {
             mostrarMensajeUI(
                "Contenido cargado con éxito.",
                "success",
                1000
            );
            clearTimeout(loadingTimer);
        }
    });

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

    /**
     * Carga las publicaciones desde la API
     */
     if (publicacionesArray.length === 0) {
        const cargaHTML =
            '<p class="datos-vacios" id="mensaje-carga-publicacion">Cargando contenido...</p>';
        contenedorPublicaciones.insertAdjacentHTML("beforeend", cargaHTML);
        paginacion.style.display = "none";
    } 

    async function cargarPublicaciones() {
        const valoresCategorias = obtenerValoresCategorias();
        const params = new URLSearchParams();

        valoresCategorias.forEach((categoria) => {
            params.append("categorias[]", categoria);
        });

        // parametros para pbtener las publis
        params.append("vista", "aprobadas_por_mundial");
        params.append("mundial_id", mundial_id);
        params.append("ordenar_por", ordenar_por);
        params.append("usuario_id_like", usuarioId || 0);
        
        const offset = (paginaActual - 1) * maxPorPagina;
        params.append("limit", maxPorPagina);
        params.append("offset", offset);


        try {
            const respuesta = await fetch(
                `${BASE_URL}/api/publicacion/obtener-publicacion?${params.toString()}`
            );
            const data = await respuesta.json();

            if (!respuesta.ok || !data.exito) {
                throw new Error(data.mensaje || "Error en API");
            }

            const datosPublicaciones = data.datos.publicaciones;
            const totalRegistros = data.datos.total

            const publicacionesArrayObjeto = datosPublicaciones
                ? Object.values(datosPublicaciones)
                : [];

            totalPublicacionesGlobal = totalRegistros;

            console.log(publicacionesArrayObjeto);
            if (
                publicacionesArrayObjeto &&
                publicacionesArrayObjeto.length > 0
            ) {
                publicacionesArray = publicacionesArrayObjeto.map((pub) =>
                    crearPublicacion(
                        pub.publicacion_id,
                        pub.titulo,
                        pub.usuario_nombre,
                        pub.fecha_aprobacion,
                        pub.categorias,
                        pub.total_comentarios,
                        pub.total_likes,
                        pub.vistas,
                        pub.multimedias,
                        pub.usuario_avatar,
                        pub.avatar_mime,
                        pub.usuario_dio_like,
                        pub.usuario_id,
                        pub.seleccion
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

            renderPagina(paginaActual);
        } catch (error) {
            console.error("Error al cargar publicaciones:", error);
            /* util.configurarMensajes(document.getElementById("notificaciones-ui")); */
            mostrarMensajeUI(`Error al cargar: ${error}`, "error");
        } finally {
        }
    }

    // es para obtener los valores de las categorías seleccionadas
    function obtenerValoresCategorias() {
        const seleccionadosAhora = document.querySelectorAll(
            ".secciones button.actualCategoria"
        );
        const valores = Array.from(seleccionadosAhora).map(
            (boton) => boton.value
        );
        return valores;
    }

    // EL HTML DE LA PUBLICACIÓN
    function crearPublicacion(
        i,
        titulo,
        usuario,
        fecha,
        categorias,
        comentarios,
        likes,
        vistas,
        multimedias,
        usuario_avatar,
        avatar_mime,
        usuario_dio_like,
        usuario_id, 
        seleccion
    ) {
        // Convertir la fecha
        const date = new Date(fecha);
        let soloFecha = date.toLocaleDateString();

        let likeActivoClass = usuario_dio_like == 1 ? " activo" : "";

        if (usuarioId == usuario_id || !usuarioId) {
            likeActivoClass = " disabled";
        }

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

        if(seleccion === null || seleccion === undefined || seleccion.trim() === ""){
            seleccion = 'N/A';
        }

        return `
            <div class="publicacion">
                      
              <p class="id-publicacion">${i}</p>
              <p class="id-publicacion-usuario">${usuario_id}</p>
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
            
            <div class="texto-publicacion">
                      
              <div class="info">
              <p id="fecha-publicacion">${soloFecha}</p>
              <div class="datos-usuario">
              <div class="foto-usuario">
              <img src="data:${avatar_mime};base64,${usuario_avatar}" alt="foto-usuario" />                      
              </div>
              <span class="usuario">${usuario}</span>
              </div>
              </div>
              <h1>${titulo}</h1>
              <div class="seleccion-publicacion">
                <span><strong>Seleccion:</strong></span>
                 <div class="seleccion">${seleccion}</div>
                </div>
              <div class="categorias-publicacion">
                <span><strong>Categorias:</strong></span>
                ${categoriasArray
                    .map(
                        (categoria) =>
                            `<div class="categoria">${categoria}</div>`
                    )
                    .join("")}
              </div>
              <div class="publicacion-botones">
                <a class="btn-ver-publicacion" href="${BASE_URL}/publicacion/id=${i}">
                    <p>Ver</p>
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"
                        stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M5 12l14 0" />
                        <path d="M15 16l4 -4" />
                        <path d="M15 8l4 4" />
                    </svg>
                </a>
                <div class="estadisticas-publicacion">
                    <div class="btn-vistas-publicacion">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" stroke="#fff"
                            stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"
                                fill="currentColor" />
                            <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" fill="currentColor" />

                        </svg>
                        <span class="numero-vistas-publicacion">${vistas}</span>
                    </div>
                    <div class="btn-comentarios-publicacion">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"
                            stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z"
                                fill="currentColor" />
                            <circle cx="8" cy="11" r="1" fill="#2d9951" stroke="none" />
                            <circle cx="12" cy="11" r="1" fill="#2d9951" stroke="none" />
                            <circle cx="16" cy="11" r="1" fill="#2d9951" stroke="none" />
                        </svg>
                        <span class="numero-comentarios-publicacion">${comentarios}</span>
                    </div>
                    <div class="btn-likes-publicacion ${likeActivoClass}">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor"
                            stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
                            <path
                                d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" />
                        </svg>
                        <span class="numero-likes-publicacion">${likes}</span>
                    </div>

                </div>
            </div>
            </div>
        </div>
  `;
    }

    function acomodoPublicaciones() {
        const totalPublicaciones =
            contenedorPublicaciones.querySelectorAll(".publicacion");
        if (!totalPublicaciones || totalPublicaciones.length === 0) return;

        const maxPorFila = 3;

        totalPublicaciones.forEach((item, i) => {
            const posicionEnFila = (i % maxPorFila) + 1;
            const filaActual = Math.floor(i / maxPorFila);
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

    function renderPagina(pagina) {
        if (publicacionesArray.length === 0) {
            textoPaginacion.textContent = "Página 0 de 0";
            paginacion.style.display = "none";
            return;
        }

        paginacion.style.display = "flex";

       /*  const inicio = (pagina - 1) * maxPorPagina;
        const fin = inicio + maxPorPagina;
        const mostrar = publicacionesArray.slice(inicio, fin);

        contenedorPublicaciones.innerHTML = mostrar.join(""); 
        let totalPaginas = Math.ceil(totalPublicacionesGlobal / maxPorPagina);
        textoPaginacion.textContent = `Página ${pagina} de ${totalPaginas}`;*/

        contenedorPublicaciones.innerHTML = publicacionesArray.join(""); // Usa el array completo que viene paginado

        let totalPaginas = Math.ceil(totalPublicacionesGlobal / maxPorPagina);
        textoPaginacion.textContent = `Página ${pagina} de ${totalPaginas}`;
        


        acomodoPublicaciones();
    }

    // === EVENT LISTENERS ===

    // Lógica de botones de categorías
    botonesCategorias.forEach((boton) => {
        boton.addEventListener("click", async (e) => {
            e.preventDefault();
            paginaActual = 1;
            const esBotonTodos = boton.value === "todos";
            const estaActivo = boton.classList.contains("actualCategoria");

            if (esBotonTodos) {
                if (estaActivo) return;
                botonesCategorias.forEach((b) =>
                    b.classList.remove("actualCategoria")
                );
                boton.classList.add("actualCategoria");
            } else {
                boton.classList.toggle("actualCategoria");
                if (botonTodos) {
                    botonTodos.classList.remove("actualCategoria");
                }
                const seleccionadosAhora = document.querySelectorAll(
                    ".secciones button.actualCategoria"
                );
                if (seleccionadosAhora.length === 0) {
                    if (botonTodos) {
                        botonTodos.classList.add("actualCategoria");
                    } else {
                        boton.classList.add("actualCategoria");
                    }
                }
            }


            loadingTimer2 = setTimeout(() => {
            mostrarMensajeUI(
                    "Cargando contenido...",
                    "info",
                    1500
                );
            }, 300);

            try {
                await cargarPublicaciones(); 
            } catch (error) {
                console.error("Error al cargar publicaciones:", error);
                mostrarMensajeUI(`Error al cargar: ${error.message}`, "error");
            } finally {
                mostrarMensajeUI(
                    "Contenido cargado con éxito.",
                    "success",
                    1000
                );
                clearTimeout(loadingTimer2);
            }

            /* loadingTimer = setTimeout(() => {
                mostrarMensajeUI(
                    "Cargando contenido...",
                    "info",
                    (DURACION_MS = 1000)
                );
            }, 200);

            try {
                await cargarPublicaciones();
            } catch (error) {
                console.error("Error al cargar publicaciones:", error);

                mostrarMensajeUI(`Error al cargar: ${error.message}`, "error");
            } finally {
                clearTimeout(loadingTimer);
            } */
        });
    });

    if (btnAnterior) {
        btnAnterior.addEventListener("click", async () => {
           if (paginaActual > 1) {
                paginaActual--;
                //cargarPublicaciones();
                loadingTimer = setTimeout(() => {
                mostrarMensajeUI(
                    "Cargando contenido...",
                    "info",
                    1500
                    );
                }, 300);

            try {
                await cargarPublicaciones(); 
            } catch (error) {
                console.error("Error al cargar publicaciones:", error);
                mostrarMensajeUI(`Error al cargar: ${error.message}`, "error");
            } finally {
                mostrarMensajeUI(
                    "Contenido cargado con éxito.",
                    "success",
                    1000
                );
                clearTimeout(loadingTimer);
            }
                contenedorFiltros.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        });
    }

    if (btnSiguiente) {
        btnSiguiente.addEventListener("click", async() => {
            const totalPaginas = Math.ceil(
                totalPublicacionesGlobal / maxPorPagina
            );

            if (paginaActual < totalPaginas) {
                paginaActual++;
                //cargarPublicaciones();
                loadingTimer = setTimeout(() => {
                mostrarMensajeUI(
                    "Cargando contenido...",
                    "info",
                    1500
                    );
                }, 300);

            try {
                await cargarPublicaciones(); 
            } catch (error) {
                console.error("Error al cargar publicaciones:", error);
                mostrarMensajeUI(`Error al cargar: ${error.message}`, "error");
            } finally {
                mostrarMensajeUI(
                    "Contenido cargado con éxito.",
                    "success",
                    1000
                );
                clearTimeout(loadingTimer);
            }
                contenedorFiltros.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        });
    }

    // para el carrusel y para el toggle de likes
    document.addEventListener("click", async (e) => {
        const btnAnterior = e.target.closest(".btn-carrusel-anterior");
        const btnSiguiente = e.target.closest(".btn-carrusel-siguiente");
        let boton = null;
        let direccion = 0;
        if (btnSiguiente) {
            direccion = 1;
            boton = btnSiguiente;
        } else if (btnAnterior) {
            direccion = -1;
            boton = btnAnterior;
        }

        const btnVerPublicacion = e.target.closest(".btn-ver-publicacion");
        if(btnVerPublicacion){
            e.preventDefault();            
            const publicacionCard = btnVerPublicacion.closest(".publicacion");
            const publicacionId = publicacionCard.querySelector(".id-publicacion").textContent.trim();
            try{
                const params = new URLSearchParams();
                params.append('publicacion_id', publicacionId)

                const url = `${BASE_URL}/api/interaccion/registrar-visualizacion`; 
                const respuesta = await fetch(url,{
                    method: 'POST',
                    headers:{'Content-Type': 'application/json'},
                    body: JSON.stringify({
                        publicacion_id: publicacionId
                    })
                });

                const resultado = await respuesta.json();

                if(!respuesta.ok || !resultado.exito){
                    throw new Error(resultado.mensaje || "Error en la API");
                }

                window.location.href = `${BASE_URL}/publicacion/id=${publicacionId}`;

            }catch(error){
                mostrarMensajeUI(`Error al cargar: ${error.message}`, "error");
                console.error("Error al registrar vista:", error);
                setTimeout(() => {
                    window.location.href = `${BASE_URL}/publicacion/id=${publicacionId}`;
                }, 2000);
                
            }

            return;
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

        const btnLikeContenedor = e.target.closest(".btn-likes-publicacion");

        if (btnLikeContenedor) {
            e.preventDefault();

            const publicacionCard = btnLikeContenedor.closest(".publicacion");
            if (!publicacionCard) return;

            const usuarioIdPubli = publicacionCard.querySelector(
                ".id-publicacion-usuario"
            );
            if (usuarioIdPubli.textContent.trim() == usuarioId) return;

            const publicacionIdElement =
                publicacionCard.querySelector(".id-publicacion");
            if (!publicacionIdElement) return;

            const publicacionId = publicacionIdElement.textContent.trim();

            if (!usuarioId || usuarioId === "0") {
                return;
            }

            const estaActivo = btnLikeContenedor.classList.contains("activo");
            btnLikeContenedor.classList.toggle("activo");

            const spanContador = btnLikeContenedor.querySelector(
                ".numero-likes-publicacion"
            );
            let likesActuales = parseInt(spanContador.textContent) || 0;

            likesActuales = estaActivo ? likesActuales - 1 : likesActuales + 1;
            spanContador.textContent = likesActuales;

            try {
                const url = `${BASE_URL}/api/interaccion/toggle-reaccion`;
                const response = await fetch(url, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        publicacion_id: publicacionId,
                        usuario_id: usuarioId,
                    }),
                });

                if (!response.ok) throw new Error("Error al alternar el like.");

                const data = await response.json();

                if (!data.exito) {
                    throw new Error(data.mensaje || "Fallo en la BD.");
                }
            } catch (error) {
                console.error("Error en el toggle de like:", error);

                btnLikeContenedor.classList.toggle("activo");
                spanContador.textContent = estaActivo
                    ? likesActuales + 1
                    : likesActuales - 1;

                alert(`No se pudo registrar el like: ${error.message}`);
            }
        }
    });

    // === INICIALIZACIÓN ===

    // al cargar pagina, q todos este encendido
    if (
        botonTodos &&
        !document.querySelector(".secciones button.actualCategoria")
    ) {
        botonTodos.classList.add("actualCategoria");
    }

    // Carga inicial de publicaciones
    cargarPublicaciones();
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
