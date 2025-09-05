document.addEventListener("DOMContentLoaded", () => {
  // Numero de publicaciones que quiero que se muestren
  const postsMundiales = 6;

  // Contenedor donde se insertaran los mundiales
  const contenedorMundiales = document.querySelector("#mundiales");

  // Funcion para crear cada publicación
  function crearMundial() {
    return `
      <div class="mundial">
        <img src="/img/png/fondo-horizontal-copa.png" alt="imagen-mundial-2026">
        <div class="texto-mundial">
          <h1>Mundial 2026</h1>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error voluptas, fugiat fuga nesciunt aspernatur, necessitatibus quasi ratione recusandae.</p>
        </div>
        <div class="mundial-botones">
          <a class="btn-ver-mundial" href="/publicaciones.html">
            <p>Visitar</p>
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" 
              viewBox="0 0 24 24" fill="none" stroke="currentColor" 
              stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12l14 0" />
              <path d="M15 16l4 -4" />
              <path d="M15 8l4 4" />
            </svg>
          </a>
          <button class="btn-guardar-mundial">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
              viewBox="0 0 24 24" fill="currentcolor" stroke="#fff" 
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
            <span class="numero-guardar-mundial">20</span>
          </button>
          <button class="btn-likes-mundial">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" 
              viewBox="0 0 24 24" fill="currentColor" stroke="#fff" 
              stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3" />
            </svg>
            <span class="numero-likes-mundial">850</span>
          </button>
        </div>
      </div>
    `;
  }

  // Genera todos los mundiales
  for (let i = 0; i < postsMundiales; i++) {
    contenedorMundiales.innerHTML += crearMundial();
  }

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
        tarjeta.style.gridColumn = "2 / span 2";
      }
      if (posicionEnFila === 2) {
        tarjeta.style.gridColumn = "4 / span 2";
      }
    }

    // si son 3, se quedan normales (span 2 cada uno → 1-2, 3-4, 5-6)

});
});
