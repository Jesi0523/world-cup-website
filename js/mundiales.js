document.addEventListener("DOMContentLoaded", () => {
  // <------ Variables ------>

  // Formulario
  const inputNombre = document.querySelector("#nombre");
  const errorNombre = document.querySelector("#error-nombre");

  const inputAnio = document.querySelector("#anio");
  const errorAnio = document.querySelector("#error-anio");

  const paises = ["México", "Canadá", "Estados Unidos"];
  const inputPaises = document.querySelector("#paises");
  const listaPaises = document.querySelector("#lista-paises");
  const paisesSeleccionadas = document.querySelector("#paises-seleccionadas");
  const errorPaises = document.querySelector("#error-paises");
  let paisesSeleccionadosArray = [];

  const sedes = ["CDMX", "Guadalajara", "Monterrey", "Cancún", "Puebla"];
  const inputSedes = document.querySelector("#sedes");
  const listaSedes = document.querySelector("#lista-sedes");
  const sedesSeleccionadas = document.querySelector("#sedes-seleccionadas");
  const errorSedes = document.querySelector("#error-sedes");
  let sedesSeleccionadasArray = [];

  const inputDescripcion = document.querySelector("#descripcion");
  const errorDescripcion = document.querySelector("#error-descripcion");

  const botonImagen = document.querySelector("#btn-cargar-foto");
  const inputImagen = document.querySelector("#foto");
  const avatar = document.querySelector("#avatar");
  const errorImagen = document.querySelector("#error-imagen");

  const btnCancelarPagina = document.querySelector(".btn-cancelar-pagina");
  const btnCrearPagina = document.querySelector(".btn-crear-pagina");

  const textoMensajeExito = document.querySelector(".texto-mensaje-exito");

  // Mundiales
  const contenedorMundiales = document.querySelector("#mundiales");

  let mundialesId = 1; // Contador global para IDs COMO PRUEBA
  let idMundialEnEdicion = null;
  let imagenSeleccionada = "";

  const btnAnterior = document.querySelector(".btn-mundiales-anterior");
  const btnSiguiente = document.querySelector(".btn-mundiales-siguiente");

  const textoPaginacion = document.querySelector(".paginacion > span");
  const postsMundiales = 4; // Numero de publicaciones que quiero que se muestren
  const maxPorPagina = 4; // Maximo de publicaciones por pagina
  let paginaActual = 1;

  // <------ PAISES ------>
  function mostrarListaPaises() {
    const valor = inputPaises.value.toLowerCase();
    listaPaises.innerHTML = "";

    // Filtra los paIses que coinciden y no estEn seleccionados
    const filtrados = paises.filter((pais) => {
      return (
        pais.toLowerCase().includes(valor) &&
        !paisesSeleccionadosArray.includes(pais)
      );
    });

    // Crea la lista
    filtrados.forEach((pais) => {
      const div = document.createElement("div");
      div.textContent = pais;
      div.classList.add("item-pais");

      div.addEventListener("click", () => {
        paisesSeleccionadosArray.push(pais);
        actualizarPaisesSeleccionados();
        inputPaises.value = "";
        listaPaises.innerHTML = "";
      });

      listaPaises.appendChild(div);
    });
  }

  function actualizarPaisesSeleccionados() {
    paisesSeleccionadas.innerHTML = "";

    if (paisesSeleccionadosArray.length === 0) {
      errorPaises.style.display = "block";
    } else {
      errorPaises.style.display = "none";
    }

    paisesSeleccionadosArray.forEach((pais) => {
      const opcionPais = document.createElement("div");
      opcionPais.textContent = pais;
      opcionPais.classList.add("pais-chip");

      const btnEliminarPais = document.createElement("span");
      btnEliminarPais.textContent = "×";
      btnEliminarPais.classList.add("remove-chip");
      btnEliminarPais.addEventListener("click", () => {
        paisesSeleccionadosArray = paisesSeleccionadosArray.filter(
          (p) => p !== pais
        );
        actualizarPaisesSeleccionados();
      });

      opcionPais.appendChild(btnEliminarPais);
      paisesSeleccionadas.appendChild(opcionPais);
    });
  }

  // Evento input para filtrar
  inputPaises.addEventListener("input", mostrarListaPaises);

  // Cierra la lista si se hace click fuera
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".contenedor-paises")) {
      listaPaises.innerHTML = "";
    }
  });

  // <------ SEDES ------>
  function mostrarListaSedes() {
    const valor = inputSedes.value.toLowerCase();
    listaSedes.innerHTML = "";

    // Filtra las sedes que coinciden con lo escrito y no esten seleccionadas
    const filtradas = sedes.filter((sede) => {
      return (
        sede.toLowerCase().includes(valor) &&
        !sedesSeleccionadasArray.includes(sede)
      );
    });

    // Por cada sede filtrada se crea un div en la lista
    filtradas.forEach((sede) => {
      const div = document.createElement("div");
      div.textContent = sede;
      div.classList.add("item-sede");

      div.addEventListener("click", () => {
        sedesSeleccionadasArray.push(sede);
        actualizarSedesSeleccionadas();
        inputSedes.value = "";
        listaSedes.innerHTML = "";
      });

      listaSedes.appendChild(div);
    });
  }

  // Muestra las sedes seleccionadas
  function actualizarSedesSeleccionadas() {
    sedesSeleccionadas.innerHTML = "";

    if (sedesSeleccionadasArray.length === 0) {
      errorSedes.style.display = "block";
    } else {
      errorSedes.style.display = "none";
    }

    sedesSeleccionadasArray.forEach((sede) => {
      const opcionSede = document.createElement("div");
      opcionSede.textContent = sede;
      opcionSede.classList.add("sede-chip");

      const btnEliminarSede = document.createElement("span");
      btnEliminarSede.textContent = "×";
      btnEliminarSede.classList.add("remove-chip");
      btnEliminarSede.addEventListener("click", () => {
        // Quita la sede actual del arreglo
        sedesSeleccionadasArray = sedesSeleccionadasArray.filter(
          (s) => s !== sede
        );
        actualizarSedesSeleccionadas();
      });

      opcionSede.appendChild(btnEliminarSede);
      sedesSeleccionadas.appendChild(opcionSede);
    });
  }

  // Evento input para filtrar la lista
  inputSedes.addEventListener("input", mostrarListaSedes);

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
        avatar.src = e.target.result; // Cargar imagen
        avatar.style.display = "block";
      };
      lector.readAsDataURL(archivo);
    } else {
      botonImagen.textContent = "Cargar foto";
      avatar.src = "";
      avatar.style.display = "none";
    }
  });

  btnCancelarPagina.addEventListener("click", (e) => {
    e.preventDefault();
    
    // Reset formulario
    inputNombre.value = "";
    inputAnio.value = "";
    inputDescripcion.value = "";
    paisesSeleccionadosArray = [];
    actualizarPaisesSeleccionados();
    errorPaises.style.display = "none";
    sedesSeleccionadasArray = [];
    actualizarSedesSeleccionadas();
    errorSedes.style.display = "none";
    inputImagen.value = "";
    avatar.src = "";
    avatar.style.display = "none";
    botonImagen.textContent = "Cargar foto";

    // Ocultar btn cancelar
    btnCancelarPagina.style.display = "none";

    // Cambiar texto del botón a "Crear Página"
    btnCrearPagina.textContent = "Crear Página";

    // Limpiar ID en edición
    idMundialEnEdicion = null;
    imagenSeleccionada = "";
  });

  // <------ CREAR MUNDIAL ------>
  btnCrearPagina.addEventListener("click", (e) => {
    e.preventDefault();

    let errores = false;
    let errorScroll = false;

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
    if (paisesSeleccionadosArray.length === 0) {
      errorPaises.style.display = "block";
      errores = true;
    } else {
      errorPaises.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputPaises.scrollIntoView({ behavior: "smooth", block: "center" });
      errorScroll = true;
    }

    // SEDES
    if (sedesSeleccionadasArray.length === 0) {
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
    // if (inputImagen.files.length === 0) {
    //   errorImagen.style.display = "block";
    //   errores = true;
    // } else {
    //   errorImagen.style.display = "none";
    // }

    if (!avatar.src || avatar.src === window.location.href) {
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
      let imagenURL = imagenSeleccionada; // Por defecto la imagen que estaba
      if (inputImagen.files.length > 0) {
        imagenURL = URL.createObjectURL(inputImagen.files[0]);
      }

      if (
        btnCrearPagina.textContent === "Actualizar" &&
        idMundialEnEdicion !== null
      ) {
        // Actualizar el mundial existente
        const index = mundialesArray.findIndex((m) =>
          m.includes(`<span class="id-mundial">${idMundialEnEdicion}</span>`)
        );

        if (index !== -1) {
          mundialesArray[index] = crearMundial(
            idMundialEnEdicion,
            inputNombre.value,
            inputAnio.value,
            paisesSeleccionadosArray,
            sedesSeleccionadasArray,
            inputDescripcion.value,
            imagenURL
          );

          // Renderiza la pagina actual
          renderPagina(paginaActual);

          // Mostrar mensaje de exito
          textoMensajeExito.textContent = "¡Página editada con éxito!";
          document.getElementById("overlay").style.display = "block";
          document.documentElement.classList.add("no-scroll-sidebar");
          document.getElementById("mensajeExito").style.display = "flex";

          // Reset formulario
          inputNombre.value = "";
          inputAnio.value = "";
          inputDescripcion.value = "";
          paisesSeleccionadosArray = [];
          actualizarPaisesSeleccionados();
          errorPaises.style.display = "none";
          sedesSeleccionadasArray = [];
          actualizarSedesSeleccionadas();
          errorSedes.style.display = "none";
          inputImagen.value = "";
          avatar.src = "";
          avatar.style.display = "none";
          botonImagen.textContent = "Cargar foto";

          // Ocultar btn cancelar
          btnCancelarPagina.style.display = "none";

          // Cambiar texto del botón a "Crear Página"
          btnCrearPagina.textContent = "Crear Página";

          // Limpiar ID en edición
          idMundialEnEdicion = null;
          imagenSeleccionada = "";
        }
      } else {
        // Código para crear un nuevo mundial
        const nuevoMundial = crearMundial(
          mundialesId++,
          inputNombre.value,
          inputAnio.value,
          paisesSeleccionadosArray,
          sedesSeleccionadasArray,
          inputDescripcion.value,
          imagenURL
        );

        mundialesArray.push(nuevoMundial);
        renderPagina(paginaActual);

        // Mostrar mensaje de éxito
        textoMensajeExito.textContent = "¡Página creada con éxito!";
        document.getElementById("overlay").style.display = "block";
        document.documentElement.classList.add("no-scroll-sidebar");
        document.getElementById("mensajeExito").style.display = "flex";

        // Reset formulario
        inputNombre.value = "";
        inputAnio.value = "";
        inputDescripcion.value = "";
        paisesSeleccionadosArray = [];
        actualizarPaisesSeleccionados();
        errorPaises.style.display = "none";
        sedesSeleccionadasArray = [];
        actualizarSedesSeleccionadas();
        errorSedes.style.display = "none";
        inputImagen.value = "";
        avatar.src = "";
        avatar.style.display = "none";
        botonImagen.textContent = "Cargar foto";
      }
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
  function crearMundial(
    id,
    nombre,
    anio,
    paises,
    sedes,
    descripcion,
    imagenURL
  ) {
    return `
    <div class="mundial">
      <span class="id-mundial">${id}</span>
      <img src="${imagenURL}" alt="imagen-mundial-${anio}" />
      <div class="texto-mundial">
        <h1>${nombre}</h1>
        <p><strong>Año:</strong> ${anio}</p>

        <p><strong>Países:</strong></p>
        <div class="paises-mundial">
          ${paises.map((p) => `<div class="pais-mundial">${p}</div>`).join("")}
        </div>

        <p><strong>Sedes:</strong></p>
        <div class="sedes-mundial">
          ${sedes.map((s) => `<div class="sede-mundial">${s}</div>`).join("")}
        </div>

        <p><strong>Descripción:</strong></p>
        <p>${descripcion}</p>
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
  }

  // Genera todos los mundiales y los guarda en un array
  const mundialesArray = [];
  for (let i = 0; i < postsMundiales; i++) {
    //mundialesArray.push(crearMundial(mundialesId++));

    mundialesArray.push(
      crearMundial(
        mundialesId++,
        "Mundial 2026",
        2026,
        ["México", "Estados Unidos", "Canadá"],
        ["Monterrey", "Puebla"],
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error voluptas, fugiat fuga nesciunt aspernatur, necessitatibus quasi ratione recusandae, tempora unde ex pariatur eum fugit accusantium deleniti suscipit dolorem aliquam quisquam.",
        "/img/png/fondo-horizontal-copa.png"
      )
    );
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

  // <-------- BOTON EDITAR PAGINA -------->
  document.addEventListener("click", (e) => {
    if (e.target.closest(".btn-editar-mundial")) {
      const card = e.target.closest(".mundial");

      // Obtiene los datos
      const id = card.querySelector(".id-mundial")?.textContent || "";
      const nombre = card.querySelector("h1")?.textContent || "";
      const anio = card.querySelector("p strong")
        ? card
            .querySelector("p strong")
            .parentNode.textContent.replace("Año: ", "")
        : "";
      const paisesDOM = [...card.querySelectorAll(".pais-mundial")].map((el) =>
        el.textContent.trim()
      );
      const sedesDOM = [...card.querySelectorAll(".sede-mundial")].map((el) =>
        el.textContent.trim()
      );
      const descripcion =
        card.querySelector(".texto-mundial > p:last-of-type")?.textContent ||
        "";
      const imagen = card.querySelector("img")?.getAttribute("src") || "";
      imagenSeleccionada = imagen;
      avatar.style.display = "block";

      // Rellena el formulario
      inputNombre.value = nombre;
      inputAnio.value = anio;
      paisesSeleccionadosArray = paisesDOM;
      actualizarPaisesSeleccionados();
      sedesSeleccionadasArray = sedesDOM;
      actualizarSedesSeleccionadas();
      inputDescripcion.value = descripcion;
      avatar.src = imagen;

      // Guardar ID del mundial editado
      idMundialEnEdicion = id;

      // Se ve btn cancelar
      btnCancelarPagina.style.display = "block";

      // Cambiar texto del boton
      btnCrearPagina.textContent = "Actualizar";

      // Scroll al formulario
      document.querySelector("form").scrollIntoView({ behavior: "smooth" });
    }
  });
});
