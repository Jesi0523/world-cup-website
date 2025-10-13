document.addEventListener("DOMContentLoaded", () => {
    // Variables
    const contenedorFiltros = document.querySelector(".filtros");
    const contenedorMundiales = document.querySelector("#mundiales");
    const btnAnterior = document.querySelector(".btn-mundiales-anterior");
    const btnSiguiente = document.querySelector(".btn-mundiales-siguiente");
    const textoPaginacion = document.querySelector(".paginacion > span");

    let mundialId = 1;

    // Numero de publicaciones que quiero que se muestren
    const postsMundiales = 15;
    const maxPorPagina = 6; // Máximo de publicaciones por página
    let paginaActual = 1;

    // Funcion para crear cada publicacion
    function crearMundial(
        i,
        titulo,
        anio,
        descripcion,
        paises,
        sedes,
        comentarios,
        likes
    ) {
        return `
      <div class="mundial">
                <p class="id-mundial">${i}</p>
                <img src="${BASE_PUBLIC_URL}/img/png/fondo-horizontal-copa.png" alt="imagen-mundial-2026">
                <div class="texto-mundial">
                  <h1>${titulo}</h1>
                  <p><strong>Año: </strong>${anio}</p>
                  <p>${descripcion}</p>
                  <p><strong>Paises: </strong></p>
                  <div class="paises-mundial">
                    ${paises
                        .map(
                            (pais) => `<div class="pais-mundial">${pais}</div>`
                        )
                        .join("")}
                  </div>
                  <p><strong>Sedes: </strong></p>
                  <div class="sedes-mundial">
                    ${sedes
                        .map(
                            (sede) => `<div class="sede-mundial">${sede}</div>`
                        )
                        .join("")}
                  </div>
                </div>
                <div class="mundial-botones">
                  <a class="btn-ver-mundial" href="${BASE_URL}/publicaciones">
                    <p>Visitar</p>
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
                  <a class="btn-detalles" href="${BASE_URL}/detalles">
                    <p>Detalles Mundial</p>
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
                  <div class="btn-comentarios-mundial">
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
                    <span class="numero-guardar-mundial">${comentarios}</span>
                  </div>
                  <div class="btn-likes-mundial">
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
                    <span class="numero-likes-mundial">${likes}</span>
                  </div>
                </div>
              </div>
    `;
    }

    // Genera todos los mundiales y los guarda en un array
    const mundialesArray = [];
    for (let i = 0; i < postsMundiales; i++) {
        mundialesArray.push(
            crearMundial(
                mundialId++,
                "Mundial 2026",
                2026,
                "El Mundial de 2026 se jugará en tres países de Norteamérica.",
                ["México", "Estados Unidos", "Canadá"],
                ["CDMX", "Monterrey"],
                "28",
                "850"
            )
        );
    }

    function acomodoMundiales() {
        // Logica para el acomodo de las tarjetas de los mundiales
        const totalMundiales = contenedorMundiales.querySelectorAll(".mundial");
        const maxPorFila = 3; // máximo de publicaciones por fila

        totalMundiales.forEach((item, i) => {
            // Posicion dentro de la fila (1, 2 o 3)
            const posicionEnFila = (i % maxPorFila) + 1;

            // Numero de fila en la que esta este mundial
            const filaActual = Math.floor(i / maxPorFila);

            // Calcula cuantas tarjetas hay en esta fila
            const inicioFila = filaActual * maxPorFila;
            const finFila = Math.min(
                inicioFila + maxPorFila,
                totalMundiales.length
            );
            const totalEnFila = finFila - inicioFila;

            // Reset columna
            item.style.gridColumn = "span 2";

            // Solo 1 mundial en la fila → centrada (columan 3 y 4)
            if (totalEnFila === 1) {
                item.style.gridColumn = "3 / span 2";
            }
            // 2 mundiales en la fila → una en columnas 2 y 3, otra en columnas 4 y 5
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
        const mostrar = mundialesArray.slice(inicio, fin);

        // Se agregan al contenedor de los mundiales
        contenedorMundiales.innerHTML = mostrar.join("");

        let totalPaginas = Math.ceil(mundialesArray.length / maxPorPagina);
        textoPaginacion.textContent = `Página ${pagina} de ${totalPaginas}`;

        acomodoMundiales();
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
                mundialesArray.length / maxPorPagina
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
