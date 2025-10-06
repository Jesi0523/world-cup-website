document.addEventListener("DOMContentLoaded", () => {
    const BASE_URL = "/world-cup-website";
    const BASE_PUBLIC_IMG_URL = `${BASE_URL}/Public/img`;
    // Variables
    const botonesCategorias = document.querySelectorAll(".secciones button");
    const contenedorFiltros = document.querySelector(".filtros");

    const contenedorPublicaciones = document.querySelector("#publicaciones");
    const btnAnterior = document.querySelector(".btn-publicaciones-anterior");
    const btnSiguiente = document.querySelector(".btn-publicaciones-siguiente");
    const textoPaginacion = document.querySelector(".paginacion > span");

    // Numero de publicaciones que quiero que se muestren
    const postsPublicaciones = 15;
    const maxPorPagina = 6; // Máximo de publicaciones por página
    let paginaActual = 1;

    let publicacionId = 1; // Contador global para IDs COMO PRUEBA

    // Funcion de seleccion de categorias
    botonesCategorias.forEach((boton) => {
        boton.addEventListener("click", (e) => {
            e.preventDefault();
            const seleccionados = document.querySelectorAll(
                ".secciones button.actualCategoria"
            );

            if (
                boton.classList.contains("actualCategoria") &&
                seleccionados.length === 1
            ) {
                return; // No hace nada
            }

            boton.classList.toggle("actualCategoria");
        });
    });

    // Funcion para crear cada publicacion
    function crearPublicacion(
        i,
        titulo,
        usuario,
        fecha,
        categorias,
        comentarios,
        likes,
        vistas
    ) {
        return `
      <div class="publicacion">
                <p class="id-publicacion">${i}</p>
                <img src="${BASE_PUBLIC_IMG_URL}/png/fondo-horizontal-copa.png" alt="imagen-publicacion-2026">
                <div class="texto-publicacion">
                  <h1>${titulo}</h1>
                  <div class="info">
                    <div class="datos-usuario">
                      <div class="foto-usuario">
                          <img src="${BASE_PUBLIC_IMG_URL}/png/invitado.png" alt="foto-usuario" />
                      </div>
                      <span class="usuario">${usuario}</span>
                    </div>
                    <p>${fecha}</p>
                  </div>
                  <p><strong>Categorías: </strong>${categorias
                      .map(
                          (categoria) =>
                              `<span class="categoria">${categoria}</span>`
                      )
                      .join(", ")}</p>
                </div>
                <div class="publicacion-botones">
                  <a class="btn-ver-publicacion" href="${BASE_URL}/publicacion">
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
                      fill="gray"
                    />
                    <circle
                      cx="8"
                      cy="11"
                      r="1"
                      fill="#fff"
                      stroke="none"
                    />
                    <circle
                      cx="12"
                      cy="11"
                      r="1"
                      fill="#fff"
                      stroke="none"
                    />
                    <circle
                      cx="16"
                      cy="11"
                      r="1"
                      fill="#fff"
                      stroke="none"
                    />
                  </svg>
                    <span class="numero-comentarios-publicacion">${comentarios}</span>
                  </div>
                  <div class="btn-likes-publicacion">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      stroke="#fff"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" />
                    </svg>
                    <span class="numero-likes-publicacion">${likes}</span>
                  </div>
                  <div class="btn-vistas-publicacion">
                    <svg xmlns="http://www.w3.org/2000/svg"
                        width="32" height="32"
                        viewBox="0 0 24 24"
                        stroke="#fff"
                        stroke-width="1"
                        stroke-linecap="round"
                        stroke-linejoin="round">
                      <path
                        d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"
                        fill="gray"
                      />
                      <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" fill="gray" />

                    </svg>
                    <span class="numero-vistas-publicacion">${vistas}</span>
                  </div>
                </div>
              </div>
    `;
    }

    // Genera todas las publicaciones y los guarda en un array
    const publicacionesArray = [];
    for (let i = 0; i < postsPublicaciones; i++) {
        publicacionesArray.push(
            crearPublicacion(
                publicacionId++,
                "Mundial 2026",
                "Usuario2",
                "20/08/2025",
                ["Jugadas", "Incidentes"],
                "28",
                "100",
                "800"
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

    // Render inicial
    renderPagina(paginaActual);
});
