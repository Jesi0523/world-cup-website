document.addEventListener("DOMContentLoaded", () => {
  // <------ Variables ------>

  // Formulario
  const inputNombre = document.querySelector("#nombre");
  const errorNombre = document.querySelector("#error-nombre");

  const inputAnio = document.querySelector("#anio");
  const errorAnio = document.querySelector("#error-anio");

  const pPais = document.querySelector("#pPais");
  const paises = document.querySelectorAll('input[name="pais[]"]');
  const errorPais = document.querySelector("#error-pais");

  const sedes = ["CDMX", "Guadalajara", "Monterrey", "Cancún", "Puebla"];
  const inputSedes = document.querySelector("#sedes");
  const listaSedes = document.querySelector("#lista-sedes");
  const sedesSeleccionadas = document.querySelector("#sedes-seleccionadas");
  const errorSedes = document.querySelector("#error-sedes");

  let seleccionadas = [];

  const inputDescripcion = document.querySelector("#descripcion");
  const errorDescripcion = document.querySelector("#error-descripcion");

  const botonImagen = document.querySelector("#btn-cargar-foto");
  const inputImagen = document.querySelector("#foto");
  const errorImagen = document.querySelector("#error-imagen");

  const btnCrearPagina = document.querySelector(".btn-crear-pagina");

  // Mundiales
  const contenedorMundiales = document.querySelector("#mundiales");

  let mundialesId = 1; // Contador global para IDs COMO PRUEBA

  const btnAnterior = document.querySelector(".btn-mundiales-anterior");
  const btnSiguiente = document.querySelector(".btn-mundiales-siguiente");

  const textoPaginacion = document.querySelector(".paginacion > span");
  const postsMundiales = 4; // Numero de publicaciones que quiero que se muestren
  const maxPorPagina = 4; // Maximo de publicaciones por pagina
  let paginaActual = 1;

  // <------ SEDES ------>
  function mostrarLista() {
    const valor = inputSedes.value.toLowerCase();
    listaSedes.innerHTML = "";

    // Filtra las sedes que coinciden con lo escrito y no esten seleccionadas
    const filtradas = sedes.filter((sede) => {
      return (
        sede.toLowerCase().includes(valor) && !seleccionadas.includes(sede)
      );
    });

    // Por cada sede filtrada se crea un div en la lista
    filtradas.forEach((sede) => {
      const div = document.createElement("div");
      div.textContent = sede;
      div.classList.add("item-sede");

      div.addEventListener("click", () => {
        seleccionadas.push(sede);
        actualizarSeleccionadas();
        inputSedes.value = "";
        listaSedes.innerHTML = "";
      });

      listaSedes.appendChild(div);
    });
  }

  // Muestra las sedes seleccionadas
  function actualizarSeleccionadas() {
    sedesSeleccionadas.innerHTML = "";

    if (seleccionadas.length === 0) {
      errorSedes.style.display = "block";
    } else {
      errorSedes.style.display = "none";
    }

    seleccionadas.forEach((sede) => {
      const opcionSede = document.createElement("div");
      opcionSede.textContent = sede;
      opcionSede.classList.add("sede-chip");

      const btnEliminarSede = document.createElement("span");
      btnEliminarSede.textContent = "×";
      btnEliminarSede.classList.add("remove-chip");
      btnEliminarSede.addEventListener("click", () => {
        // Quita la sede actual del arreglo seleccionadas
        seleccionadas = seleccionadas.filter((s) => s !== sede);
        actualizarSeleccionadas();
      });

      opcionSede.appendChild(btnEliminarSede);
      sedesSeleccionadas.appendChild(opcionSede);
    });
  }

  // Evento input para filtrar la lista
  inputSedes.addEventListener("input", mostrarLista);

  // Cierra la lista si se hace click fuera
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".contenedor-sedes")) {
      listaSedes.innerHTML = "";
    }
  });

  // <------ SELECCIONAR FOTO ------>
  botonImagen.addEventListener("click", (e) => {
    e.preventDefault();
    inputImagen.click(); // Abre la ventana para seleccionar archivos
  });

  inputImagen.addEventListener("change", function () {
    if (inputImagen.files.length > 0) {
      const archivo = inputImagen.files[0];
      botonImagen.textContent = archivo.name;

      const lector = new FileReader();
      lector.onload = function (e) {
        const avatarImg = document.getElementById("avatar");
        avatarImg.src = e.target.result; // Cargar imagen
        avatarImg.style.display = "block"; // Mostrarla si estaba oculta
      };
      lector.readAsDataURL(archivo);
    } else {
      botonImagen.textContent = "Cargar foto";
      document.getElementById("avatar").style.display = "none";
    }
  });

  // <------ CREAR MUNDIAL ------>
  btnCrearPagina.addEventListener("click", (e) => {
    e.preventDefault();

    let errores = false;
    let errorScroll = false;

    let paisSeleccionado = false;

    // NOMBRE
    if (inputNombre.value.trim() === "") {
      errorNombre.textContent = "Debe llenar este campo.";
      errorNombre.style.display = "block";
      errores = true;
    } else if (inputNombre.value.trim().length > 250) {
      errorNombre.textContent = "No debe sobrepasar los 250 caracteres.";
      errorNombre.style.display = "block";
      errores = true;
    } else {
      errorNombre.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputNombre.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
      errorScroll = true;
    }

    // ANIO
    if (!inputAnio.value) {
      errorAnio.style.display = "block";
      errores = true;
    } else {
      errorAnio.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputAnio.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
      errorScroll = true;
    }

    // PAIS
    paises.forEach((checkbox) => {
      if (checkbox.checked) {
        paisSeleccionado = true;
      }
    });

    if (!paisSeleccionado) {
      errorPais.style.display = "block";
      errores = true;
    } else {
      errorPais.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      pPais.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
      errorScroll = true;
    }

    // SEDES
    if (seleccionadas.length === 0) {
      errorSedes.style.display = "block";
      errores = true;
    } else {
      errorSedes.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputSedes.scrollIntoView({ behavior: "smooth", block: "center" });
      errorScroll = true;
    }

    // DESCRIPCION
    if (inputDescripcion.value.trim() === "") {
      errorDescripcion.textContent = "Debe llenar este campo.";
      errorDescripcion.style.display = "block";
      errores = true;
    } else if (inputDescripcion.value.trim().length > 250) {
      errorDescripcion.textContent = "No debe sobrepasar los 250 caracteres.";
      errorDescripcion.style.display = "block";
      errores = true;
    } else {
      errorDescripcion.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputNombre.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
      errorScroll = true;
    }

    // FOTO
    if (inputImagen.files.length === 0) {
      errorImagen.style.display = "block";
      errores = true;
    } else {
      errorImagen.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      botonImagen.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
      errorScroll = true;
    }

    // SI TODO ESTA BIEN
    if (!errores) {
      // document.getElementById("overlay").style.display = "block";
      // document.documentElement.classList.add("no-scroll-sidebar");
      // document.getElementById("mensajeExito").style.display = "flex";

      // Pasa los datos del forms
      const paisesSeleccionados = Array.from(paises).filter((p) => p.checked).map((p) => p.value);

      // Obtenemos la URL de la imagen seleccionada
      let imagenURL = "/img/png/fondo-horizontal-copa.png"; // valor por defecto
      if (inputImagen.files.length > 0) {
        imagenURL = URL.createObjectURL(inputImagen.files[0]);
      }

      const nuevoMundial = `
        <div class="mundial">
          <span class="id-mundial">${mundialesId}</span>
          <img src="${imagenURL}" alt="imagen-mundial-${
            inputAnio.value
          }" />
          <div class="texto-mundial">
            <h1>${inputNombre.value}</h1>
            <p><strong>Año:</strong> ${inputAnio.value}</p>

            <p><strong>Países:</strong></p>
            <div class="paises-mundial">
              ${paisesSeleccionados
                .map((p) => `<div class="pais-mundial">${p}</div>`)
                .join("")}
            </div>

            <p><strong>Sedes:</strong></p>
            <div class="sedes-mundial">
              ${seleccionadas
                .map((s) => `<div class="sede-mundial">${s}</div>`)
                .join("")}
            </div>

            <p><strong>Descripción:</strong></p>
            <p>${inputDescripcion.value}</p>
          </div>
          <button class="btn-editar-mundial">
            <p>Editar</p>
            <svg xmlns="http://www.w3.org/2000/svg"
                width="32" height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white" stroke-width="1"
                stroke-linecap="round"
                stroke-linejoin="round">
              <path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1" />
              <path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z" />
              <path d="M16 5l3 3" />
            </svg>
          </button>
        </div>
      `;

      // Se aumenta el contador
      mundialesId++;

      // Agregamos el mundial al array
      mundialesArray.push(nuevoMundial);

      // Renderiza los mundiales
      renderPagina(paginaActual);

      // Mensaje de exito
      document.getElementById("overlay").style.display = "block";
      document.documentElement.classList.add("no-scroll-sidebar");
      document.getElementById("mensajeExito").style.display = "flex";

      // Resetea el form
      inputNombre.value = "";
      inputAnio.value = "";
      inputDescripcion.value = "";
      paises.forEach((p) => (p.checked = false));
      seleccionadas = [];
      actualizarSeleccionadas();
      errorSedes.style.display = "none";
      inputImagen.value = "";
      avatar.src = "";
      avatar.style.display = "none";
      botonImagen.textContent = "Cargar foto";
    }
  });

  // Botones cerrar (X o Cancelar)
  document.querySelector(".cerrar-mensaje").addEventListener("click", () => {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("mensajeExito").style.display = "none";
    document.documentElement.classList.remove("no-scroll-sidebar"); // permite el scroll otra vez
  });

  // Cierra el mensaje si se da click en el overlay
  document.getElementById("overlay").addEventListener("click", () => {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("mensajeExito").style.display = "none";
    document.documentElement.classList.remove("no-scroll-sidebar"); // permite el scroll otra vez
  });

  // Funcion para crear cada publicacion
  function crearMundial(id) {
    return `
      <div class="mundial">
                  <span class="id-mundial">${id}</span>
                  <img
                    src="/img/png/fondo-horizontal-copa.png"
                    alt="imagen-mundial-2026"
                  />
                  <div class="texto-mundial">
                    <h1>Mundial 2026</h1>
                    <p>Año: 2026</p>
                    <p>Paises:</p>
                    <div class="paises-mundial">
                      <div class="pais-mundial">México</div>
                      <div class="pais-mundial">Estados Unidos</div>
                    </div>
                    <p>Sedes:</p>
                    <div class="sedes-mundial">
                      <div class="sede-mundial">Puebla</div>
                      <div class="sede-mundial">Monterrey</div>
                    </div>
                    <p>Descripción:</p>
                    <p>
                      Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                      Error voluptas, fugiat fuga nesciunt aspernatur,
                      necessitatibus quasi ratione recusandae, tempora unde ex
                      pariatur eum fugit accusantium deleniti suscipit dolorem
                      aliquam quisquam.
                    </p>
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
    mundialesArray.push(crearMundial(mundialesId++));
  }

  function acomodoMundiales() {
    // Logica para el acomodo de las tarjetas de los mundiales
    const totalMundiales = contenedorMundiales.querySelectorAll(".mundial");
    const maxPorFila = 2; // máximo de publicaciones por fila

    totalMundiales.forEach((item, i) => {
      // Posicion dentro de la fila (1 o 2)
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
        item.style.gridColumn = "2 / span 2";
      }

      // si son 2, se quedan normales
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
