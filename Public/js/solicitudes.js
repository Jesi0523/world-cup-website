document.addEventListener("DOMContentLoaded", () => {
    // Variables
    const overlay = document.getElementById("overlay");
    const mensajeAprobar = document.getElementById("mensajeAprobar");
    const mensajeRechazar = document.getElementById("mensajeRechazar");

    let tarjetaSeleccionada = null; // Guarda la tarjeta seleccionada

    const contenedorPublicaciones = document.querySelector("#publicaciones");
    const btnAnterior = document.querySelector(".btn-publicaciones-anterior");
    const btnSiguiente = document.querySelector(".btn-publicaciones-siguiente");
    const textoPaginacion = document.querySelector(".paginacion > span");

    let solicitudId = 1; // Contador global para IDs COMO PRUEBA

    // Numero de publicaciones que quiero que se muestren
    const postsPublicaciones = 3;
    const maxPorPagina = 3; // Máximo de publicaciones por página
    let paginaActual = 1;
    let publicacionesArray = [];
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

                        renderPagina(paginaActual);
                    } else {
                        console.error(
                            "Error al rechazar publicación:",
                            data.mensaje || "Error de red."
                        );
                    }
                } catch (error) {
                    console.error("Error crítico en la conexión:", error);
                } finally {
                    tarjetaSeleccionada = null;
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
        portada_base64,
        portada_mime,
        usuario_avatar,
        avatar_mime
    ) {
        const [soloFecha, soloHora] = fecha.split(" ");
        const hora = soloHora.substring(0, 5);
        const fechaFormateada = soloFecha;
        return `
        <div class="publicacion">
            <span class="id-publicacion">${i}</span>
            <img
            src="data:${portada_mime};base64,${portada_base64}" 
                alt="imagen-publicacion-${i}" 
                class="portada-frente"
            />
            <div class="datos-publicacion">
            <h1>${titulo}</h1>
            <p><strong>Mundial: </strong>${mundial}</p>
            <p>${descripcion}</p>
            <div class="categorias-publicacion">
                ${categorias.map(
                    (categoria) => `<div class="categoria">${categoria}</div>`
                )}
            </div>
            <p><strong>Selección: </strong>${seleccion}</p>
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

    async function cargarPublicaciones() {
        const params = new URLSearchParams();

        // parametros para pbtener las publis
        params.append("vista", "pendientes");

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
                        pub.portada,
                        pub.portada_mime,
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
            renderPagina(paginaActual);
        } catch (error) {
            console.error("Error al cargar publicaciones:", error);
            contenedorPublicaciones.innerHTML = `<p class="datos-vacios">Error al cargar: ${error.message}</p>`;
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
            }
        });
    }

    cargarPublicaciones();

    // Render inicial
    //renderPagina(paginaActual);
});
