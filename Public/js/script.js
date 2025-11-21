document.addEventListener("DOMContentLoaded", () => {
    // Variables
    const contenedorFiltros = document.querySelector(".filtros");
    const contenedorMundiales = document.querySelector("#mundiales");
    const btnAnterior = document.querySelector(".btn-mundiales-anterior");
    const btnSiguiente = document.querySelector(".btn-mundiales-siguiente");
    const textoPaginacion = document.querySelector(".paginacion > span");

    const dropDownOrdenar = document.querySelector("#orden");
    const dropDownFiltrar = document.querySelector("#pais");

    // Numero de publicaciones que quiero que se muestren
    const maxPorPagina = 6; // Máximo de publicaciones por página
    let paginaActual = 1;

    let ordenar_por = "cronologia";
    let filtrar_por = null;

    // Funcion para crear cada publicacion
    function crearMundial(mundial) {
        // portada
        const portadaMime = mundial.portada_mime_type || "image/png";
        const portadaURL = `data:${portadaMime};base64,${mundial.portada}`;

        // arrays de países y sedes
        const paisesAnfitriones = mundial.paises
            ? mundial.paises.split("|")
            : ["No registrados"];

        const sedes = mundial.ciudades
            ? mundial.ciudades.split("|")
            : ["No registradas"];

        // HTML con las variables correctas
        return `
          <div class="mundial">
          <p class="id-mundial">${mundial.mundial_id}</p> 
          <img src="${portadaURL}" alt="imagen-mundial-${mundial.anio}">
          <div class="texto-mundial">
            <h1>${mundial.titulo}</h1>
            <p><strong>Año: </strong>${mundial.anio}</p>
            <p>${mundial.descripcion}</p>
            <p><strong>Paises: </strong></p>
            <div class="paises-mundial">
              ${paisesAnfitriones
                  .map((pais) => `<div class="pais-mundial">${pais}</div>`)
                  .join("")}
            </div>
            <p><strong>Sedes: </strong></p>
            <div class="sedes-mundial">
              ${sedes
                  .map((sede) => `<div class="sede-mundial">${sede}</div>`)
                  .join("")}
            </div>
          </div>
          <div class="mundial-botones">
            <div class="mundial-botones-izquierda">
            <a class="btn-ver-mundial" href="${BASE_URL}/mundial/${
            mundial.mundial_id
        }/publicaciones">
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
              <a class="btn-detalles" href="${BASE_URL}/mundial/${
            mundial.mundial_id
        }">
                <p>Detalles</p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="currenColor"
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
            </div>
            <div class="mundial-botones-derecha">
              <div class="btn-comentarios-mundial">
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
                    d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3z"
                    fill="currentColor"
                  />
                  <circle
                    cx="8"
                    cy="11"
                    r="1"
                    fill="#2d9951"
                    stroke="none"
                  />
                  <circle
                    cx="12"
                    cy="11"
                    r="1"
                    fill="#2d9951"
                    stroke="none"
                  />
                  <circle
                    cx="16"
                    cy="11"
                    r="1"
                    fill="#2d9951"
                    stroke="none"
                  />
                </svg>
                <span class="numero-guardar-mundial">${
                    mundial.total_comentarios
                }</span>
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
                <span class="numero-likes-mundial">${mundial.total_likes}</span>
              </div>
            </div>
          </div>
          </div>
      `;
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
        if (mundialesArray.length === 0) {
            contenedorMundiales.innerHTML = `
                <p class="datos-vacios">
                    <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                        <path d="M12 9v4" />
                        <path d="M12 16v.01" />
                    </svg>
                    No hay mundiales registrados
                </p>`;

            if (textoPaginacion && textoPaginacion.parentElement) {
                textoPaginacion.parentElement.style.display = "none";
            }
            return;
        }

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

    async function cargarMundiales(
        $ordenarPor = "cronologia",
        $filtrarPor = null
    ) {
        try {
            /* const respuesta = await fetch(`${BASE_URL}/api/mundial`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ // Transforma el objeto a json
                    vista: "todos_simple",
                    mundial_id: null,
                    ordenar_por: $ordenarPor,
                    p_filtro_pais: $filtrarPor,
                }),
            });

            const resultado = await respuesta.json(); */
            const params = new URLSearchParams();
            params.append("vista", "todos_simple");

            if ($ordenarPor) {
                params.append("ordenar_por", $ordenarPor);
            }

            if ($filtrarPor) {
                params.append("p_filtro_pais", $filtrarPor);
            }

            const respuesta = await fetch(
                `${BASE_URL}/api/mundial?${params.toString()}`
            );
            const resultado = await respuesta.json();

            if (!respuesta.ok || !resultado.exito)
                throw resultado.mensaje || "Error en la solicitud";

            if (resultado.datos && Object.keys(resultado.datos).length > 0) {
                mundialesArray = [];

                Object.values(resultado.datos).forEach((mundial) => {
                    const mundialHTML = crearMundial(mundial);
                    mundialesArray.push(mundialHTML);
                });
            } else {
                mundialesArray = [];
            }
        } catch (error) {
            console.error("Error al cargar mundiales:", error);
            if (contenedorMundiales) {
                contenedorMundiales.innerHTML =
                    "<p>Error al cargar los mundiales.</p>";
            }
        } finally {
            renderPagina(paginaActual);
        }
    }

    dropDownOrdenar.addEventListener("change", () => {
        const ordenarPor = dropDownOrdenar.value;
        paginaActual = 1;
        ordenar_por = ordenarPor;
        const filtro_a_enviar = filtrar_por === "" ? null : filtrar_por;
        cargarMundiales(ordenar_por, filtro_a_enviar);
    });

    dropDownFiltrar.addEventListener("change", () => {
        const filtrarPor = dropDownFiltrar.value;
        paginaActual = 1;
        filtrar_por = filtrarPor;

        const filtro_a_enviar = filtrar_por === "" ? null : filtrar_por;
        cargarMundiales(ordenar_por, filtro_a_enviar);
    });

    // Render inicial
    cargarMundiales();
});
