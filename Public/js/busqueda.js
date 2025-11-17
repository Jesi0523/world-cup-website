document.addEventListener("DOMContentLoaded", () => {
    // Variables
    const contenedorFiltros = document.querySelector(".filtros");

    const contenedorPublicaciones = document.querySelector("#publicaciones");
    const btnAnterior = document.querySelector(".btn-publicaciones-anterior");
    const btnSiguiente = document.querySelector(".btn-publicaciones-siguiente");
    const textoPaginacion = document.querySelector(".paginacion > span");

    // Numero de publicaciones que quiero que se muestren
    const postsPublicaciones = 15;
    const maxPorPagina = 6; // Máximo de publicaciones por página
    let paginaActual = 1;
    let publicacionesArray = [];

    const inputTexto = document.getElementById("busquedaInvitado");
    const selectCategoria = document.getElementById("categoria");
    const selectAnio = document.getElementById("anio");
    const selectPais = document.getElementById("pais");
    const selectUsuario = document.getElementById("usuario");
    const usuarioId = localStorage.getItem("usuario_id");

    const elementosFiltro = [
        inputTexto,
        selectCategoria,
        selectAnio,
        selectPais,
        selectUsuario,
    ];

    function manejarCambioFiltro() {
        cargarPublicaciones();
    }

    elementosFiltro.forEach((elemento) => {
        if (elemento) {
            if (elemento === inputTexto) {
                let timeout = null;
                elemento.addEventListener("input", () => {
                    clearTimeout(timeout);
                    timeout = setTimeout(manejarCambioFiltro, 300);
                });
            }

            else {
                elemento.addEventListener("change", manejarCambioFiltro);
            }
        }
    });

    // Genera todas las publicaciones y los guarda en un array
    async function cargarPublicaciones() {
        const params = new URLSearchParams();

        params.append("texto", inputTexto.value.trim());

        if (selectAnio.value !== "Todos") {
            params.append("anio", selectAnio.value);
        }

        if (selectUsuario.value !== "no") {
            params.append("usuario", selectUsuario.value);
        }

        if (selectCategoria.value !== "Todos") {
            params.append("categoria", selectCategoria.value);
        }
        if (selectPais.value !== "Todos") {
            params.append("sede", selectPais.value);
        }

        params.append("usuario_id_like", usuarioId || 0);

        try {
            const respuesta = await fetch(
                `${BASE_URL}/api/publicacion/buscar-publicacion?${params.toString()}`
            );
            const data = await respuesta.json();

            if (!respuesta.ok || !data.exito) {
                throw new Error(data.mensaje || "Error en API");
            }

            const publicacionesArrayObjeto = data.datos
                ? Object.values(data.datos)
                : [];

            if (
                publicacionesArrayObjeto &&
                publicacionesArrayObjeto.length > 0
            ) {
                console.log(
                    "Publicaciones cargadas:",
                    publicacionesArrayObjeto
                );
                publicacionesArray = publicacionesArrayObjeto.map((pub) =>
                    crearPublicacion(
                        pub.publicacion_id,
                        pub.titulo,
                        pub.usuario_nombre,
                        pub.fecha_aprobacion,
                        pub.total_comentarios,
                        pub.total_likes,
                        pub.vistas,
                        pub.multimedias,
                        pub.usuario_avatar,
                        pub.avatar_mime,
                        pub.mundial_titulo,
                        pub.descripcion_corta,
                        pub.categorias,
                        pub.usuario_dio_like,
                        pub.usuario_id,
                    )
                );
            } else {
                console.log("No se encontraron publicaciones");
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
            renderPagina(paginaActual);
        } catch (error) {
            console.error("Error al cargar las publicaciones:", error);
        }
    }

    // Funcion para crear cada publicacion
    function crearPublicacion(
        i,
        titulo,
        usuario,
        fecha,
        comentarios,
        likes,
        vistas,
        multimedias,
        usuario_avatar,
        avatar_mime,
        mundial_titulo,
        descripcion_corta,
        categorias,
        usuario_dio_like,
        usuario_id
    ) {
        const date = new Date(fecha);
        let soloFecha = date.toLocaleDateString();

        let likeActivoClass = (usuario_dio_like == 1) ? ' activo' : '';

        if (usuarioId == usuario_id || !usuarioId) {
            likeActivoClass = ' disabled';
        }

        const categoriasArray = Array.isArray(categorias)
            ? categorias
            : categorias
            ? categorias.split(",")
            : ["N/A"];

        let itemsCarruselHTML = "";

        const multimediasArray =
            typeof multimedias === "string"
                ? JSON.parse(multimedias)
                : multimedias || [];

        const hayMultiples = multimedias.length > 1;

        multimediasArray.forEach((media, index) => {
            itemsCarruselHTML += crearMultimediaHTML(
                media.mime,
                media.data_base64,
                i,
                index === 0
            );
        });

        return `
        <div class="publicacion">
                <span class="id-publicacion">${i}</span>
                <span class="id-publicacion-usuario">${usuario_id}</span>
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
                <span class="fecha-publicacion">${soloFecha}</span>
                
                  <p><strong>${mundial_titulo}</strong></p>
                  <h1>${titulo}</h1>
                  <p>${descripcion_corta}</p>
                  <p><strong>Categorias:</strong></p>
                  <div class="categorias-publicacion">
                    ${categoriasArray
                        .map(
                            (categoria) =>
                                `<div class="categoria">${categoria}</div>`
                        )
                        .join("")}
                  </div>
                  
                  <div class="info">
                    <div class="datos-usuario">
                      <div class="foto-usuario">
                        <img src="data:${avatar_mime};base64,${usuario_avatar}" alt="foto-usuario" />                      
                      </div>
                      <span class="usuario">${usuario}</span>
                    </div>
                  </div>
                </div>
                <div class="publicacion-botones">
                
                  <a class="btn-ver-publicacion" href="${BASE_URL}/publicacion/id=${i}">
                    <p>Ver</p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M5 12l14 0" />
                      <path d="M15 16l4 -4" />
                      <path d="M15 8l4 4" />
                    </svg>
                  </a>
                  <div class="estadisticas-publicacion">
                  <div class="btn-vistas-publicacion">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"
                        fill="currentColor"
                      />
                      <path
                        d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"
                        fill="currentColor"
                      />
                    </svg>
                    <span class="numero-vistas-publicacion">${vistas}</span>
                  </div>
                  <div class="btn-comentarios-publicacion">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z"
                        fill="currentColor"
                      />
                      <circle cx="8" cy="11" r="1" fill="#2d9951" stroke="none" />
                      <circle cx="12" cy="11" r="1" fill="#2d9951" stroke="none" />
                      <circle cx="16" cy="11" r="1" fill="#2d9951" stroke="none" />
                    </svg>
                    <span class="numero-comentarios-publicacion">${comentarios}</span>
                  </div>
                  <div class="btn-likes-publicacion ${likeActivoClass}">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="currentColor"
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
                  </div>
                  
                  </div>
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

            // Reset columna
            item.style.gridColumn = "span 2";

            // Solo 1 publicacion en la fila → centrada (columan 3 y 4)
            if (totalEnFila === 1) {
                item.style.gridColumn = "3 / span 2";
            }
            // 2 publicaciones en la fila → una en columnas 2 y 3, otra en columnas 4 y 5
            if (totalEnFila === 2) {
                if (posicionEnFila === 1) {
                    item.style.gridColumn = "2 / span 2";
                }
                if (posicionEnFila === 2) {
                    item.style.gridColumn = "4 / span 2";
                }
            }

            // si son 3, se quedan normales (span 2 cada uno → 1-2, 3-4, 5-6)
        });
    }

    // Funcion para renderizar una pagina
    function renderPagina(pagina) {
        const inicio = (pagina - 1) * maxPorPagina;
        const fin = inicio + maxPorPagina;
        const mostrar = publicacionesArray.slice(inicio, fin);

        // Se agregan al contenedor de las publicaciones
        contenedorPublicaciones.innerHTML = mostrar.join("");

        let totalPaginas = Math.ceil(publicacionesArray.length / maxPorPagina);
        textoPaginacion.textContent = `Página ${pagina} de ${totalPaginas}`;

        acomodoPublicaciones();
    }

    // Eventos de los botones de paginacion
    if (btnAnterior) {
        btnAnterior.addEventListener("click", () => {
            if (paginaActual > 1) {
                paginaActual--;
                renderPagina(paginaActual);
                contenedorFiltros.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        });
    }

    if (btnSiguiente) {
        btnSiguiente.addEventListener("click", () => {
            const totalPaginas = Math.ceil(
                publicacionesArray.length / maxPorPagina
            );
            if (paginaActual < totalPaginas) {
                paginaActual++;
                renderPagina(paginaActual);
                contenedorFiltros.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }
        });
    }

    document.addEventListener("click", async(e) => {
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

        const btnLikeContenedor = e.target.closest(".btn-likes-publicacion");

        if (btnLikeContenedor) {
            e.preventDefault();

            const publicacionCard = btnLikeContenedor.closest(".publicacion"); 
            if (!publicacionCard) return;

            const usuarioIdPubli = publicacionCard.querySelector('.id-publicacion-usuario');
            if (usuarioIdPubli.textContent.trim() == usuarioId) return;

            const publicacionIdElement = publicacionCard.querySelector(".id-publicacion");
            if (!publicacionIdElement) return;

            const publicacionId = publicacionIdElement.textContent.trim();

            if (!usuarioId || usuarioId === '0') {
                return;
            }

            const estaActivo = btnLikeContenedor.classList.contains('activo');
            btnLikeContenedor.classList.toggle('activo');
            
            
            const spanContador = btnLikeContenedor.querySelector('.numero-likes-publicacion');
            let likesActuales = parseInt(spanContador.textContent) || 0;
            
            likesActuales = estaActivo ? likesActuales - 1 : likesActuales + 1;
            spanContador.textContent = likesActuales;
            
            try {
                const url = `${BASE_URL}/api/interaccion/toggle-reaccion`; 
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        publicacion_id: publicacionId,
                        usuario_id: usuarioId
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

    // Render inicial
    /* renderPagina(paginaActual); */
    cargarPublicaciones();
});
