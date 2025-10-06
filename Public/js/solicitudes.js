document.addEventListener("DOMContentLoaded", () => {
    const BASE_URL = "/world-cup-website";
    const BASE_PUBLIC_IMG_URL = `${BASE_URL}/Public/img`;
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

    // Funcion para cerrar todo de los mensajes
    function cerrarMensajes() {
        overlay.style.display = "none";
        mensajeAprobar.style.display = "none";
        mensajeRechazar.style.display = "none";
        document.documentElement.classList.remove("no-scroll-sidebar");
    }

    // Delegacion de eventos
    document.addEventListener("click", (e) => {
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
                const index = publicacionesArray.findIndex((p) =>
                    p.includes(`<span class="id-publicacion">${id}</span>`)
                );
                if (index !== -1) publicacionesArray.splice(index, 1);
                renderPagina(paginaActual);
                tarjetaSeleccionada = null;
            }
            cerrarMensajes();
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
                const index = publicacionesArray.findIndex((p) =>
                    p.includes(`<span class="id-publicacion">${id}</span>`)
                );
                if (index !== -1) publicacionesArray.splice(index, 1);
                renderPagina(paginaActual);
                tarjetaSeleccionada = null;
            }
            cerrarMensajes();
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
        mundial,
        categorias,
        seleccion,
        fecha,
        usuario,
        descripcion
    ) {
        return `
      <div class="publicacion">
                <span class="id-publicacion">${i}</span>
                <img
                  src="${BASE_PUBLIC_IMG_URL}/png/fondo-horizontal-copa.png"
                  alt="imagen-mundial-2026"
                />
                <div class="datos-publicacion">
                  <h1>${titulo}</h1>
                  <p><strong>Mundial: </strong>${mundial}</p>
                  <p><strong>Categorías: </strong>${categorias
                      .map(
                          (categoria) =>
                              `<span class="categoria">${categoria}</span>`
                      )
                      .join(", ")}</p>
                  <p><strong>Selección: </strong>${seleccion}</p>
                  <p><strong>Fecha de la publicación: </strong>${fecha}</p>
                  <div class="datos-usuario">
                    <div class="foto-usuario">
                      <img src="${BASE_PUBLIC_IMG_URL}/png/invitado.png" alt="foto-usuario" />
                    </div>
                    <span class="usuario">${usuario}</span>
                  </div>
                  <p>${descripcion}</p>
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

    // Genera todas las publicaciones y los guarda en un array
    const publicacionesArray = [];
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

    // Render inicial
    renderPagina(paginaActual);
});
