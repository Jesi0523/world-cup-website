document.addEventListener("DOMContentLoaded", () => {
  // Variables
  const contenedorMundiales = document.querySelector("#mundiales");
  const btnAnterior = document.querySelector(".btn-mundiales-anterior");
  const btnSiguiente = document.querySelector(".btn-mundiales-siguiente");
  const textoPaginacion = document.querySelector(".paginacion > span");

  // Numero de publicaciones que quiero que se muestren
  const postsMundiales = 8;
  const maxPorPagina = 3; // Máximo de publicaciones por página
  let paginaActual = 1;

  // Crar pagina forms
  document.querySelector(".btn-crear-pagina").addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("overlay").style.display = "block";
    document.documentElement.classList.add('no-scroll-sidebar'); // bloquear scroll
    document.getElementById("mensajeExito").style.display = "flex";
  });

  // Botones cerrar (X o Cancelar)
  document.querySelector(".cerrar-mensaje").addEventListener("click", () => {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("mensajeExito").style.display = "none";
    document.documentElement.classList.remove('no-scroll-sidebar'); // permite el scroll otra vez
  });

  // Cerrar también si se da click en el overlay
  document.getElementById("overlay").addEventListener("click", () => {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("mensajeExito").style.display = "none";
    document.documentElement.classList.remove('no-scroll-sidebar'); // permite el scroll otra vez
  });

  // Funcion para crear cada publicacion
  function crearMundial(i) {
    return `
      <div class="mundial">
                  <span class="id-mundial"></span>
                  <img
                    src="/img/png/fondo-horizontal-copa.png"
                    alt="imagen-mundial-2026"
                  />
                  <div class="texto-mundial">
                    <h1>Mundial 2026</h1>
                    <p>Año</p>
                    <p>Sedes</p>
                    <p>
                      Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                      Error voluptas, fugiat fuga nesciunt aspernatur,
                      necessitatibus quasi ratione recusandae, tempora unde ex
                      pariatur eum fugit accusantium deleniti suscipit dolorem
                      aliquam quisquam.
                    </p>
                    <div class="paises-mundial">
                      <div class="pais-mundial">México</div>
                      <div class="pais-mundial">Estados Unidos</div>
                    </div>
                  </div>
                  <button class="btn-editar-mundial">
                    <p>Editar</p>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      stroke-width="1"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"
                      />
                      <path
                        d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"
                      />
                      <path d="M16 5l3 3" />
                    </svg>
                  </button>
                </div>
    `;
  }

  // Genera todos los mundiales y los guarda en un array
  const mundialesArray = [];
  for (let i = 0; i < postsMundiales; i++) {
    mundialesArray.push(crearMundial(i));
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
      const finFila = Math.min(inicioFila + maxPorFila, totalMundiales.length);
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
      }
    });
  }

  if (btnSiguiente) {
    btnSiguiente.addEventListener("click", () => {
      const totalPaginas = Math.ceil(mundialesArray.length / maxPorPagina);
      if (paginaActual < totalPaginas) {
        paginaActual++;
        renderPagina(paginaActual);
      }
    });
  }

  // Render inicial
  renderPagina(paginaActual);
});
