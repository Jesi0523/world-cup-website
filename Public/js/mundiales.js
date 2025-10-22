document.addEventListener("DOMContentLoaded", () => {
  // <------ Variables ------>
  // Formulario
  const inputNombre = document.querySelector("#nombre");
  const errorNombre = document.querySelector("#error-nombre");

  const inputAnio = document.querySelector("#anio");
  const errorAnio = document.querySelector("#error-anio");

  const paises = [
    "Afganistán",
    "Albania",
    "Alemania",
    "Andorra",
    "Angola",
    "Antigua y Barbuda",
    "Arabia Saudita",
    "Argelia",
    "Argentina",
    "Armenia",
    "Australia",
    "Austria",
    "Azerbaiyán",
    "Bahamas",
    "Bangladés",
    "Barbados",
    "Baréin",
    "Bélgica",
    "Belice",
    "Benín",
    "Bielorrusia",
    "Birmania (Myanmar)",
    "Bolivia",
    "Bosnia y Herzegovina",
    "Botsuana",
    "Brasil",
    "Brunéi",
    "Bulgaria",
    "Burkina Faso",
    "Burundi",
    "Bután",
    "Cabo Verde",
    "Camboya",
    "Camerún",
    "Canadá",
    "Catar",
    "Chad",
    "Chile",
    "China",
    "Chipre",
    "Ciudad del Vaticano",
    "Colombia",
    "Comoras",
    "Congo (Brazzaville)",
    "Congo (Kinshasa)",
    "Corea del Norte",
    "Corea del Sur",
    "Costa de Marfil",
    "Costa Rica",
    "Croacia",
    "Cuba",
    "Dinamarca",
    "Dominica",
    "Ecuador",
    "Egipto",
    "El Salvador",
    "Emiratos Árabes Unidos",
    "Eritrea",
    "Eslovaquia",
    "Eslovenia",
    "España",
    "Estados Unidos",
    "Estonia",
    "Etiopía",
    "Filipinas",
    "Finlandia",
    "Fiyi",
    "Francia",
    "Gabón",
    "Gambia",
    "Georgia",
    "Ghana",
    "Granada",
    "Grecia",
    "Guatemala",
    "Guinea",
    "Guinea Ecuatorial",
    "Guinea-Bisáu",
    "Guyana",
    "Haití",
    "Honduras",
    "Hungría",
    "India",
    "Indonesia",
    "Irak",
    "Irán",
    "Irlanda",
    "Islandia",
    "Islas Marshall",
    "Islas Salomón",
    "Israel",
    "Italia",
    "Jamaica",
    "Japón",
    "Jordania",
    "Kazajistán",
    "Kenia",
    "Kirguistán",
    "Kiribati",
    "Kuwait",
    "Laos",
    "Lesoto",
    "Letonia",
    "Líbano",
    "Liberia",
    "Libia",
    "Liechtenstein",
    "Lituania",
    "Luxemburgo",
    "Madagascar",
    "Malasia",
    "Malaui",
    "Maldivas",
    "Malí",
    "Malta",
    "Marruecos",
    "Mauricio",
    "Mauritania",
    "México",
    "Micronesia",
    "Moldavia",
    "Mónaco",
    "Mongolia",
    "Montenegro",
    "Mozambique",
    "Namibia",
    "Nauru",
    "Nepal",
    "Nicaragua",
    "Níger",
    "Nigeria",
    "Noruega",
    "Nueva Zelanda",
    "Omán",
    "Países Bajos",
    "Pakistán",
    "Palaos",
    "Palestina", // Estado Observador de la ONU
    "Panamá",
    "Papúa Nueva Guinea",
    "Paraguay",
    "Perú",
    "Polonia",
    "Portugal",
    "Reino Unido",
    "República Centroafricana",
    "República Checa",
    "República Dominicana",
    "Ruanda",
    "Rumania",
    "Rusia",
    "Samoa",
    "San Cristóbal y Nieves",
    "San Marino",
    "San Vicente y las Granadinas",
    "Santa Lucía",
    "Santo Tomé y Príncipe",
    "Senegal",
    "Serbia",
    "Seychelles",
    "Sierra Leona",
    "Singapur",
    "Siria",
    "Somalia",
    "Sri Lanka",
    "Suazilandia (Eswatini)",
    "Sudáfrica",
    "Sudán",
    "Sudán del Sur",
    "Suecia",
    "Suiza",
    "Surinam",
    "Tailandia",
    "Tanzania",
    "Tayikistán",
    "Timor Oriental",
    "Togo",
    "Tonga",
    "Trinidad y Tobago",
    "Túnez",
    "Turkmenistán",
    "Turquía",
    "Tuvalu",
    "Ucrania",
    "Uganda",
    "Uruguay",
    "Uzbekistán",
    "Vanuatu",
    "Venezuela",
    "Vietnam",
    "Yemen",
    "Yibuti",
    "Zambia",
    "Zimbabue",
  ]; // Todos los paises del mundo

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

  const estadios = ["Azteca", "Monumental", "Maracaná", "Wembley", "Camp Nou"];
  const inputEstadios = document.querySelector("#estadios");
  const listaEstadios = document.querySelector("#lista-estadios");
  const estadiosSeleccionadas = document.querySelector(
    "#estadios-seleccionadas"
  );
  const errorEstadios = document.querySelector("#error-estadios");
  let estadiosSeleccionadosArray = [];

  const inputDescripcion = document.querySelector("#descripcion");
  const errorDescripcion = document.querySelector("#error-descripcion");

  const inputCampeon = document.querySelector("#campeon");
  const listaCampeon = document.querySelector("#lista-campeon");
  const errorCampeon = document.querySelector("#error-campeon");

  const inputSubcampeon = document.querySelector("#subcampeon");
  const listaSubcampeon = document.querySelector("#lista-subcampeon");
  const errorSubcampeon = document.querySelector("#error-subcampeon");

  const inputTercer = document.querySelector("#tercer-lugar");
  const listaTercer = document.querySelector("#lista-tercer");
  const errorTercer = document.querySelector("#error-tercer");

  const inputCuarto = document.querySelector("#cuarto-lugar");
  const listaCuarto = document.querySelector("#lista-cuarto");
  const errorCuarto = document.querySelector("#error-cuarto");

  const inputLiderGoleo = document.querySelector("#lider-goleo");
  const errorLiderGoleo = document.querySelector("#error-lider-goleo");

  const inputMarcadorCampeon = document.querySelector("#marcador-campeon");
  const errorMarcadorCampeon = document.querySelector(
    "#error-marcador-campeon"
  );

  const inputMarcadorSubcampeon = document.querySelector(
    "#marcador-subcampeon"
  );
  const errorMarcadorSubcampeon = document.querySelector(
    "#error-marcador-subcampeon"
  );

  const inputCantante = document.querySelector("#cantante");
  const errorCantante = document.querySelector("#error-cantante");

  const inputMascota = document.querySelector("#mascota");
  const errorMascota = document.querySelector("#error-mascota");

  const inputTiempoExtra = document.querySelector("#tiempo-extra");
  const errorTiempoExtra = document.querySelector("#error-tiempo-extra");

  const inputPenalesCampeon = document.querySelector("#penales-campeon");
  const errorPenalesCampeon = document.querySelector("#error-penales-campeon");

  const inputPenalesSubcampeon = document.querySelector("#penales-subcampeon");
  const errorPenalesSubcampeon = document.querySelector(
    "#error-penales-subcampeon"
  );

  const inputMuerteSubita = document.querySelector("#muerte-subita");
  const errorMuerteSubita = document.querySelector("#error-muerte-subita");

  const botonLogo = document.querySelector("#btn-cargar-logo-form");
  const inputLogo = document.querySelector("#logo-input");
  const logoImagen = document.querySelector("#logo-imagen");
  const errorlogo = document.querySelector("#error-logo-form");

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
  let logoSeleccionado = "";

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

    // Filtra los paises que coinciden y no esten seleccionados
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

  // <------ ESTADIOS ------>
  function mostrarListaEstadios() {
    const valor = inputEstadios.value.toLowerCase();
    listaEstadios.innerHTML = "";

    // Filtra las sedes que coinciden con lo escrito y no esten seleccionadas
    const filtrados = estadios.filter(
      (estadio) =>
        estadio.toLowerCase().includes(valor) &&
        !estadiosSeleccionadosArray.includes(estadio)
    );

    filtrados.forEach((estadio) => {
      const div = document.createElement("div");
      div.textContent = estadio;
      div.classList.add("item-estadio");

      // Agregar estadio al hacer click
      div.addEventListener("click", (e) => {
        e.stopPropagation(); // evita que document cierre la lista
        estadiosSeleccionadosArray.push(estadio);
        actualizarEstadiosSeleccionados();
        inputEstadios.value = "";
        listaEstadios.innerHTML = "";
      });

      listaEstadios.appendChild(div);
    });
  }

  // Actualizar chips de estadios seleccionados
  function actualizarEstadiosSeleccionados() {
    estadiosSeleccionadas.innerHTML = "";

    if (estadiosSeleccionadosArray.length === 0) {
      errorEstadios.style.display = "block";
    } else {
      errorEstadios.style.display = "none";
    }

    estadiosSeleccionadosArray.forEach((estadio) => {
      const chip = document.createElement("div");
      chip.textContent = estadio;
      chip.classList.add("estadio-chip");

      const btnEliminarEstadio = document.createElement("span");
      btnEliminarEstadio.textContent = "×";
      btnEliminarEstadio.classList.add("remove-chip");

      btnEliminarEstadio.addEventListener("click", () => {
        estadiosSeleccionadosArray = estadiosSeleccionadosArray.filter(
          (e) => e !== estadio
        );
        actualizarEstadiosSeleccionados();
      });

      chip.appendChild(btnEliminarEstadio);
      estadiosSeleccionadas.appendChild(chip);
    });
  }

  // Filtrar lista mientras se escribe
  inputEstadios.addEventListener("input", mostrarListaEstadios);

  // Evitar que click en la lista cierre la lista
  listaEstadios.addEventListener("click", (e) => e.stopPropagation());

  // Cerrar lista si se hace click fuera del contenedor
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".contenedor-estadios")) {
      listaEstadios.innerHTML = "";
    }
  });

  // <------ CAMPEON ------>
  function mostrarListaCampeon() {
    const valor = inputCampeon.value.toLowerCase();
    listaCampeon.innerHTML = "";

    const filtrados = paises.filter((pais) =>
      pais.toLowerCase().includes(valor)
    );

    filtrados.forEach((pais) => {
      const div = document.createElement("div");
      div.textContent = pais;
      div.classList.add("item-pais");
      div.addEventListener("click", () => {
        inputCampeon.value = pais;
        listaCampeon.innerHTML = "";
        errorCampeon.style.display = "none";
      });
      listaCampeon.appendChild(div);
    });
  }
  inputCampeon.addEventListener("input", mostrarListaCampeon);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".contenedor-campeon")) {
      listaCampeon.innerHTML = "";
    }
  });

  // <------ SUBCAMPEON ------>
  function mostrarListaSubcampeon() {
    const valor = inputSubcampeon.value.toLowerCase();
    listaSubcampeon.innerHTML = "";

    const filtrados = paises.filter((pais) =>
      pais.toLowerCase().includes(valor)
    );

    filtrados.forEach((pais) => {
      const div = document.createElement("div");
      div.textContent = pais;
      div.classList.add("item-pais");
      div.addEventListener("click", () => {
        inputSubcampeon.value = pais;
        listaSubcampeon.innerHTML = "";
        errorSubcampeon.style.display = "none";
      });
      listaSubcampeon.appendChild(div);
    });
  }
  inputSubcampeon.addEventListener("input", mostrarListaSubcampeon);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".contenedor-subcampeon")) {
      listaSubcampeon.innerHTML = "";
    }
  });

  // <------ TERCER LUGAR ------>
  function mostrarListaTercer() {
    const valor = inputTercer.value.toLowerCase();
    listaTercer.innerHTML = "";

    const filtrados = paises.filter((pais) =>
      pais.toLowerCase().includes(valor)
    );

    filtrados.forEach((pais) => {
      const div = document.createElement("div");
      div.textContent = pais;
      div.classList.add("item-pais");
      div.addEventListener("click", () => {
        inputTercer.value = pais;
        listaTercer.innerHTML = "";
        errorTercer.style.display = "none";
      });
      listaTercer.appendChild(div);
    });
  }

  inputTercer.addEventListener("input", mostrarListaTercer);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".contenedor-tercer")) {
      listaTercer.innerHTML = "";
    }
  });

  // <------ CUARTO LUGAR ------>
  function mostrarListaCuarto() {
    const valor = inputCuarto.value.toLowerCase();
    listaCuarto.innerHTML = "";

    const filtrados = paises.filter((pais) =>
      pais.toLowerCase().includes(valor)
    );

    filtrados.forEach((pais) => {
      const div = document.createElement("div");
      div.textContent = pais;
      div.classList.add("item-pais");
      div.addEventListener("click", () => {
        inputCuarto.value = pais;
        listaCuarto.innerHTML = "";
        errorCuarto.style.display = "none";
      });
      listaCuarto.appendChild(div);
    });
  }

  inputCuarto.addEventListener("input", mostrarListaCuarto);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".contenedor-cuarto")) {
      listaCuarto.innerHTML = "";
    }
  });

  // <------ SELECCIONAR LOGO ------>
  botonLogo.addEventListener("click", (e) => {
    e.preventDefault();
    inputLogo.click(); // Abre la ventana para seleccionar archivos
  });

  inputLogo.addEventListener("change", function () {
    if (inputLogo.files.length > 0) {
      const archivo = inputLogo.files[0];
      botonLogo.textContent = archivo.name;

      const lector = new FileReader();
      lector.onload = function (e) {
        logoImagen.src = e.target.result; // Cargar imagen
        logoImagen.style.display = "block";
      };
      lector.readAsDataURL(archivo);
    } else {
      botonLogo.textContent = "Cargar logo";
      logoImagen.src = "";
      logoImagen.style.display = "none";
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
    paisesSeleccionadosArray = [];
    actualizarPaisesSeleccionados();
    sedesSeleccionadasArray = [];
    actualizarSedesSeleccionadas();
    estadiosSeleccionadosArray = [];
    actualizarEstadiosSeleccionados();
    inputDescripcion.value = "";
    inputMascota.value = "";
    inputCampeon.value = "";
    inputSubcampeon.value = "";
    inputTercer.value = "";
    inputCuarto.value = "";
    inputLiderGoleo.value = "";
    inputMarcadorCampeon.value = "";
    inputMarcadorSubcampeon.value = "";
    inputCantante.value = "";
    inputTiempoExtra.value = "";
    inputPenalesCampeon.value = "";
    inputPenalesSubcampeon.value = "";
    inputMuerteSubita.value = "";
    inputImagen.value = "";
    avatar.src = "";
    avatar.style.display = "none";
    botonImagen.textContent = "Cargar foto";
    inputLogo.value = "";
    logoImagen.src = "";
    logoImagen.style.display = "none";
    botonLogo.textContent = "Cargar logo";

    // Reset de los errores
    errorNombre.style.display = "none";
    errorAnio.style.display = "none";
    errorPaises.style.display = "none";
    errorSedes.style.display = "none";
    errorEstadios.style.display = "none";
    errorDescripcion.style.display = "none";
    errorMascota.style.display = "none";
    errorCampeon.style.display = "none";
    errorSubcampeon.style.display = "none";
    errorTercer.style.display = "none";
    errorCuarto.style.display = "none";
    errorLiderGoleo.style.display = "none";
    errorMarcadorCampeon.style.display = "none";
    errorMarcadorSubcampeon.style.display = "none";
    errorCantante.style.display = "none";
    errorTiempoExtra.style.display = "none";
    errorPenalesCampeon.style.display = "none";
    errorPenalesSubcampeon.style.display = "none";
    errorMuerteSubita.style.display = "none";
    errorImagen.style.display = "none";
    errorlogo.style.display = "none";

    // Ocultar btn cancelar
    btnCancelarPagina.style.display = "none";

    // Cambiar texto del botón a "Crear Página"
    btnCrearPagina.textContent = "Crear Página";

    // Limpiar ID en edición
    idMundialEnEdicion = null;
    imagenSeleccionada = "";
    logoSeleccionado = "";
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
    if (inputAnio.value.trim() === "") {
      errorAnio.textContent = "Debe llenar este campo.";
      errorAnio.style.display = "block";
      errores = true;
    } else if (inputAnio.value.trim().length !== 4) {
      errorAnio.textContent = "Debe tener 4 dígitos.";
      errorAnio.style.display = "block";
      errores = true;
    } else if (inputAnio.value.trim() < 1930) {
      errorAnio.textContent = "El primer Mundial fue en 1930.";
      errorAnio.style.display = "block";
      errores = true;
    } else if (
      inputAnio.value.trim() == 1942 ||
      inputAnio.value.trim() == 1946
    ) {
      errorAnio.textContent = "En ese año no se realizó el Mundial.";
      errorAnio.style.display = "block";
      errores = true;
    } else if ((inputAnio.value.trim() - 1930) % 4 !== 0) {
      errorAnio.textContent = "Ese año no corresponde a un Mundial.";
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

    // ESTADIOS
    if (estadiosSeleccionadosArray.length === 0) {
      errorEstadios.style.display = "block";
      errores = true;
    } else {
      errorEstadios.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputEstadios.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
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
      inputDescripcion.scrollIntoView({
        behavior: "smooth",
        block: "center",
      }); // Desplaza hacia el campo
      errorScroll = true;
    }

    // MASCOTA
    if (inputMascota.value.trim().length > 250) {
      errorMascota.textContent = "No debe sobrepasar los 250 caracteres.";
      errorMascota.style.display = "block";
      errores = true;
    } else {
      errorMascota.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputCantante.scrollIntoView({
        behavior: "smooth",
        block: "center",
      }); // Desplaza hacia el campo
      errorScroll = true;
    }

    // CANTANTE
    if (inputCantante.value.trim().length > 250) {
      errorCantante.textContent = "Máximo 250 caracteres.";
      errorCantante.style.display = "block";
      errores = true;
    } else {
      errorCantante.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputCantante.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // CAMPEON
    if (inputCampeon.value.trim() === "") {
      errorCampeon.textContent = "Debe ingresar el campeón.";
      errorCampeon.style.display = "block";
      errores = true;
    } else if (!paises.includes(inputCampeon.value.trim())) {
      errorCampeon.textContent = "El campeón debe ser un país válido.";
      errorCampeon.style.display = "block";
      errores = true;
    } else if (inputCampeon.value.trim().length > 250) {
      errorCampeon.textContent = "No debe sobrepasar los 250 caracteres.";
      errorCampeon.style.display = "block";
      errores = true;
    } else {
      errorCampeon.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputCampeon.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // SUBCAMPEON
    if (inputSubcampeon.value.trim() === "") {
      errorSubcampeon.textContent = "Debe ingresar el subcampeón.";
      errorSubcampeon.style.display = "block";
      errores = true;
    } else if (!paises.includes(inputSubcampeon.value.trim())) {
      errorSubcampeon.textContent = "El subcampeón debe ser un país válido.";
      errorSubcampeon.style.display = "block";
      errores = true;
    } else if (inputSubcampeon.value.trim().length > 250) {
      errorSubcampeon.textContent = "No debe sobrepasar los 250 caracteres.";
      errorSubcampeon.style.display = "block";
      errores = true;
    } else if (inputSubcampeon.value.trim() === inputCampeon.value.trim() || inputSubcampeon.value.trim() === inputTercer.value.trim() || inputSubcampeon.value.trim() === inputCuarto.value.trim()) {
      errorSubcampeon.textContent =
        "El subcampeón no puede ser el mismo que los otros lugares.";
      errorSubcampeon.style.display = "block";
      errores = true;
    } else {
      errorSubcampeon.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputSubcampeon.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // TERCER LUGAR
    if (inputTercer.value.trim() === "") {
      errorTercer.textContent = "Debe ingresar el tercer lugar.";
      errorTercer.style.display = "block";
      errores = true;
    } else if (!paises.includes(inputTercer.value.trim())) {
      errorTercer.textContent = "El tercer lugar debe ser un país válido.";
      errorTercer.style.display = "block";
      errores = true;
    } else if (inputTercer.value.trim().length > 250) {
      errorTercer.textContent = "No debe sobrepasar los 250 caracteres.";
      errorTercer.style.display = "block";
      errores = true;
    } else if (inputTercer.value.trim() === inputCampeon.value.trim() || inputTercer.value.trim() === inputSubcampeon.value.trim() || inputTercer.value.trim() === inputCuarto.value.trim()) {
      errorTercer.textContent =
        "El tercer lugar no puede ser el mismo que los otros lugares";
      errorTercer.style.display = "block";
      errores = true;
    } else {
      errorTercer.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputTercer.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // CUARTO LUGAR
    if (inputCuarto.value.trim() === "") {
      errorCuarto.textContent = "Debe ingresar el cuarto lugar.";
      errorCuarto.style.display = "block";
      errores = true;
    } else if (!paises.includes(inputCuarto.value.trim())) {
      errorCuarto.textContent = "El cuarto lugar debe ser un país válido.";
      errorCuarto.style.display = "block";
      errores = true;
    } else if (inputCuarto.value.trim().length > 250) {
      errorCuarto.textContent = "No debe sobrepasar los 250 caracteres.";
      errorCuarto.style.display = "block";
      errores = true;
    } else if (inputCuarto.value.trim() === inputCampeon.value.trim() || inputCuarto.value.trim() === inputSubcampeon.value.trim() || inputCuarto.value.trim() === inputTercer.value.trim()) {
      errorCuarto.textContent =
        "El cuarto lugar no puede ser el mismo que los otros lugares";
      errorCuarto.style.display = "block";
      errores = true;
    } else {
      errorCuarto.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputCuarto.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // LIDER GOLEO
    if (inputLiderGoleo.value.trim() === "") {
      errorLiderGoleo.textContent = "Debe llenar este campo.";
      errorLiderGoleo.style.display = "block";
      errores = true;
    } else if (inputLiderGoleo.value.trim().length > 250) {
      errorLiderGoleo.textContent = "No debe sobrepasar los 250 caracteres.";
      errorLiderGoleo.style.display = "block";
      errores = true;
    } else {
      errorLiderGoleo.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputLiderGoleo.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
      errorScroll = true;
    }

    // MARCADOR CAMPEON
    if (inputMarcadorCampeon.value.trim() === "") {
      errorMarcadorCampeon.textContent =
        "Debe ingresar el marcador del campeón.";
      errorMarcadorCampeon.style.display = "block";
      errores = true;
    } else if (
      isNaN(inputMarcadorCampeon.value) ||
      inputMarcadorCampeon.value < 0 ||
      inputMarcadorCampeon.value > 99
    ) {
      errorMarcadorCampeon.textContent =
        "El marcador del campeón debe ser un número de 1 o 2 digitos que no sea negativo.";
      errorMarcadorCampeon.style.display = "block";
      errores = true;
    } else {
      errorMarcadorCampeon.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputMarcadorCampeon.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // MARCADOR SUBCAMPEON
    if (inputMarcadorSubcampeon.value.trim() === "") {
      errorMarcadorSubcampeon.textContent =
        "Debe ingresar el marcador del subcampeón.";
      errorMarcadorSubcampeon.style.display = "block";
      errores = true;
    } else if (
      isNaN(inputMarcadorSubcampeon.value) ||
      inputMarcadorSubcampeon.value < 0 ||
      inputMarcadorSubcampeon.value > 99
    ) {
      errorMarcadorSubcampeon.textContent =
        "El marcador del subcampeón debe ser un número de 1 o 2 digitos que no sea negativo.";
      errorMarcadorSubcampeon.style.display = "block";
      errores = true;
    } else {
      errorMarcadorSubcampeon.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputMarcadorSubcampeon.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // TIEMPO EXTRA
    if (inputTiempoExtra.value.trim().length > 250) {
      errorTiempoExtra.textContent = "Máximo 250 caracteres.";
      errorTiempoExtra.style.display = "block";
      errores = true;
    } else {
      errorTiempoExtra.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputTiempoExtra.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // PENALES CAMPEÓN
    if (
      isNaN(
        inputPenalesCampeon.value ||
          inputPenalesCampeon.value < 0 ||
          inputPenalesCampeon.value > 99
      )
    ) {
      errorPenalesCampeon.textContent =
        "Los penales del campeón deben ser un número de 1 o 2 dígitos y no puede ser negativo.";
      errorPenalesCampeon.style.display = "block";
      errores = true;
    } else {
      errorPenalesCampeon.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputPenalesCampeon.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // PENALES SUBCAMPEÓN
    if (
      isNaN(
        inputPenalesSubcampeon.valu ||
          inputPenalesSubcampeon.value < 0 ||
          inputPenalesSubcampeon.value > 99
      )
    ) {
      errorPenalesSubcampeon.textContent =
        "Los penales del subcampeón deben ser un número de 1 o 2 dígitos y no puede ser negativo.";
      errorPenalesSubcampeon.style.display = "block";
      errores = true;
    } else {
      errorPenalesSubcampeon.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputPenalesSubcampeon.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // MUERTE SUBITA
    if (inputMuerteSubita.value.trim().length > 250) {
      errorMuerteSubita.textContent = "Máximo 250 caracteres.";
      errorMuerteSubita.style.display = "block";
      errores = true;
    } else {
      errorMuerteSubita.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputMuerteSubita.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // VALIDACIONES EXTRAS PENALES
    if (inputMuerteSubita.value.trim() && !inputPenalesCampeon.value.trim()) {
      errorPenalesCampeon.textContent =
        "Debe llenar los penales si hay muerte súbita.";
      errorPenalesSubcampeon.textContent =
        "Debe llenar los penales si hay muerte súbita.";
      errorPenalesCampeon.style.display = "block";
      errorPenalesSubcampeon.style.display = "block";
      errores = true;
    } else if (
      inputMuerteSubita.value.trim() &&
      inputPenalesCampeon.value !== inputPenalesSubcampeon.value
    ) {
      errorPenalesCampeon.textContent =
        "Los penales deben ser iguales si hay muerte súbita.";
      errorPenalesSubcampeon.textContent =
        "Los penales deben ser iguales si hay muerte súbita.";
      errorPenalesCampeon.style.display = "block";
      errorPenalesSubcampeon.style.display = "block";
      errores = true;
    } else if (
      !inputMuerteSubita.value.trim() &&
      (Number(inputPenalesCampeon.value) <=
        Number(inputPenalesSubcampeon.value) ||
        inputPenalesCampeon.value === inputPenalesSubcampeon.value) &&
      inputPenalesCampeon.value &&
      inputPenalesSubcampeon.value
    ) {
      errorPenalesCampeon.textContent =
        "Penales del campeón deben ser mayores y diferentes si no hay muerte súbita.";
      errorPenalesSubcampeon.textContent =
        "Penales del campeón deben ser mayores y diferentes si no hay muerte súbita.";
      errorPenalesCampeon.style.display = "block";
      errorPenalesSubcampeon.style.display = "block";
      errores = true;
    } else {
      errorPenalesCampeon.style.display = "none";
      errorPenalesSubcampeon.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputPenalesCampeon.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // VALIDACIONES TIEMPO EXTRA Y MARCADORES
    if (
      (inputPenalesCampeon.value || inputPenalesSubcampeon.value) &&
      !inputTiempoExtra.value.trim()
    ) {
      errorTiempoExtra.textContent = "Debe llenar tiempo extra si hay penales.";
      errorTiempoExtra.style.display = "block";
      errores = true;
    } else {
      errorTiempoExtra.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      inputTiempoExtra.scrollIntoView({ behavior: "smooth", block: "center" });
      errorScroll = true;
    }

    // VALIDACIONES MARCADORES
    if (inputTiempoExtra.value.trim()) {
      // Tiempo extra existe: marcadores deben ser iguales
      if (inputMarcadorCampeon.value !== inputMarcadorSubcampeon.value) {
        errorMarcadorCampeon.textContent =
          "Los marcadores deben ser iguales si hay tiempo extra.";
        errorMarcadorSubcampeon.textContent =
          "Los marcadores deben ser iguales si hay tiempo extra.";
        errorMarcadorCampeon.style.display = "block";
        errorMarcadorSubcampeon.style.display = "block";
        errores = true;
      }
    } else {
      // No hay tiempo extra: marcadorCampeon > marcadorSubcampeon
      if (inputMarcadorCampeon.value === inputMarcadorSubcampeon.value) {
        errorMarcadorCampeon.textContent =
          "Los marcadores deben ser diferentes si no hay tiempo extra.";
        errorMarcadorSubcampeon.textContent =
          "Los marcadores deben ser diferentes si no hay tiempo extra.";
        errorMarcadorCampeon.style.display = "block";
        errorMarcadorSubcampeon.style.display = "block";
        errores = true;
      } else if (
        Number(inputMarcadorCampeon.value) <
        Number(inputMarcadorSubcampeon.value)
      ) {
        errorMarcadorCampeon.textContent =
          "Marcador del campeón debe ser mayor si no hay tiempo extra.";
        errorMarcadorSubcampeon.textContent =
          "Marcador del campeón debe ser mayor si no hay tiempo extra.";
        errorMarcadorCampeon.style.display = "block";
        errorMarcadorSubcampeon.style.display = "block";
        errores = true;
      }
    }

    if (errores === true && errorScroll === false) {
      inputMarcadorCampeon.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorScroll = true;
    }

    // Ocultar errores si no hay ninguno
    if (!errores) {
      errorTiempoExtra.style.display = "none";
      errorMarcadorCampeon.style.display = "none";
      errorMarcadorSubcampeon.style.display = "none";
      errorPenalesCampeon.style.display = "none";
      errorPenalesSubcampeon.style.display = "none";
    }

    // LOGO
    if (!logoImagen.src || logoImagen.src === window.location.href) {
      errorlogo.style.display = "block";
      errores = true;
    } else {
      errorlogo.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
      botonLogo.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
      errorScroll = true;
    }

    // FOTO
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
      let logoURL = logoSeleccionado;

      if (inputImagen.files.length > 0) {
        imagenURL = URL.createObjectURL(inputImagen.files[0]);
      }
      if (inputLogo.files.length > 0) {
        logoURL = URL.createObjectURL(inputLogo.files[0]);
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
            estadiosSeleccionadosArray,
            inputDescripcion.value,
            inputMascota.value ? inputMascota.value : "No aplica",
            inputCantante.value ? inputCantante.value : "No aplica",
            inputCampeon.value,
            inputSubcampeon.value,
            inputTercer.value,
            inputCuarto.value,
            inputLiderGoleo.value,
            inputMarcadorCampeon.value,
            inputMarcadorSubcampeon.value,
            inputTiempoExtra.value ? inputTiempoExtra.value : "No aplica",
            inputPenalesCampeon.value ? inputPenalesCampeon.value : "No aplica",
            inputPenalesSubcampeon.value
              ? inputPenalesSubcampeon.value
              : "No aplica",
            inputMuerteSubita.value ? inputMuerteSubita.value : "No aplica",
            imagenURL,
            logoURL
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
          paisesSeleccionadosArray = [];
          actualizarPaisesSeleccionados();
          sedesSeleccionadasArray = [];
          actualizarSedesSeleccionadas();
          estadiosSeleccionadosArray = [];
          actualizarEstadiosSeleccionados();
          inputDescripcion.value = "";
          inputMascota.value = "";
          inputCampeon.value = "";
          inputSubcampeon.value = "";
          inputTercer.value = "";
          inputCuarto.value = "";
          inputLiderGoleo.value = "";
          inputMarcadorCampeon.value = "";
          inputMarcadorSubcampeon.value = "";
          inputCantante.value = "";
          inputTiempoExtra.value = "";
          inputPenalesCampeon.value = "";
          inputPenalesSubcampeon.value = "";
          inputMuerteSubita.value = "";
          inputImagen.value = "";
          avatar.src = "";
          avatar.style.display = "none";
          botonImagen.textContent = "Cargar foto";
          inputLogo.value = "";
          logoImagen.src = "";
          logoImagen.style.display = "none";
          botonLogo.textContent = "Cargar logo";

          // Reset de los errores
          errorNombre.style.display = "none";
          errorAnio.style.display = "none";
          errorPaises.style.display = "none";
          errorSedes.style.display = "none";
          errorEstadios.style.display = "none";
          errorDescripcion.style.display = "none";
          errorMascota.style.display = "none";
          errorCampeon.style.display = "none";
          errorSubcampeon.style.display = "none";
          errorTercer.style.display = "none";
          errorCuarto.style.display = "none";
          errorLiderGoleo.style.display = "none";
          errorMarcadorCampeon.style.display = "none";
          errorMarcadorSubcampeon.style.display = "none";
          errorCantante.style.display = "none";
          errorTiempoExtra.style.display = "none";
          errorPenalesCampeon.style.display = "none";
          errorPenalesSubcampeon.style.display = "none";
          errorMuerteSubita.style.display = "none";
          errorImagen.style.display = "none";
          errorlogo.style.display = "none";

          // Ocultar btn cancelar
          btnCancelarPagina.style.display = "none";

          // Cambiar texto del botón a "Crear Página"
          btnCrearPagina.textContent = "Crear Página";

          // Limpiar ID en edición
          idMundialEnEdicion = null;
          imagenSeleccionada = "";
          logoSeleccionado = "";
        }
      } else {
        // Código para crear un nuevo mundial
        const nuevoMundial = crearMundial(
          mundialesId++,
          inputNombre.value,
          inputAnio.value,
          paisesSeleccionadosArray,
          sedesSeleccionadasArray,
          estadiosSeleccionadosArray,
          inputDescripcion.value,
          inputMascota.value ? inputMascota.value : "No aplica",
          inputCantante.value ? inputCantante.value : "No aplica",
          inputCampeon.value,
          inputSubcampeon.value,
          inputTercer.value,
          inputCuarto.value,
          inputLiderGoleo.value,
          inputMarcadorCampeon.value,
          inputMarcadorSubcampeon.value,
          inputTiempoExtra.value ? inputTiempoExtra.value : "No aplica",
          inputPenalesCampeon.value ? inputPenalesCampeon.value : "No aplica",
          inputPenalesSubcampeon.value
            ? inputPenalesSubcampeon.value
            : "No aplica",
          inputMuerteSubita.value ? inputMuerteSubita.value : "No aplica",
          imagenURL,
          logoURL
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
        paisesSeleccionadosArray = [];
        actualizarPaisesSeleccionados();
        sedesSeleccionadasArray = [];
        actualizarSedesSeleccionadas();
        estadiosSeleccionadosArray = [];
        actualizarEstadiosSeleccionados();
        inputDescripcion.value = "";
        inputMascota.value = "";
        inputCampeon.value = "";
        inputSubcampeon.value = "";
        inputTercer.value = "";
        inputCuarto.value = "";
        inputLiderGoleo.value = "";
        inputMarcadorCampeon.value = "";
        inputMarcadorSubcampeon.value = "";
        inputCantante.value = "";
        inputTiempoExtra.value = "";
        inputPenalesCampeon.value = "";
        inputPenalesSubcampeon.value = "";
        inputMuerteSubita.value = "";
        inputImagen.value = "";
        avatar.src = "";
        avatar.style.display = "none";
        botonImagen.textContent = "Cargar foto";
        inputLogo.value = "";
        logoImagen.src = "";
        logoImagen.style.display = "none";
        botonLogo.textContent = "Cargar logo";

        // Reset de los errores
        errorNombre.style.display = "none";
        errorAnio.style.display = "none";
        errorPaises.style.display = "none";
        errorSedes.style.display = "none";
        errorEstadios.style.display = "none";
        errorDescripcion.style.display = "none";
        errorMascota.style.display = "none";
        errorCampeon.style.display = "none";
        errorSubcampeon.style.display = "none";
        errorTercer.style.display = "none";
        errorCuarto.style.display = "none";
        errorLiderGoleo.style.display = "none";
        errorMarcadorCampeon.style.display = "none";
        errorMarcadorSubcampeon.style.display = "none";
        errorCantante.style.display = "none";
        errorTiempoExtra.style.display = "none";
        errorPenalesCampeon.style.display = "none";
        errorPenalesSubcampeon.style.display = "none";
        errorMuerteSubita.style.display = "none";
        errorImagen.style.display = "none";
        errorlogo.style.display = "none";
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
    estadios,
    descripcion,
    mascota,
    cantante,
    campeon,
    subcampeon,
    tercer,
    cuarto,
    liderGoleo,
    marcadorCampeon,
    marcadorSubcampeon,
    tiempoExtra,
    penalesCampeon,
    penalesSubcampeon,
    muerteSubita,
    imagenURL,
    logoURL
  ) {
    return `
    <div class="mundial">
      <span class="id-mundial">${id}</span>

      <div class="contenedor-imagenes-mundial">
        <div class="portada-contenedor">
          <p class="titulo-imagen">Portada:</p>
          <img class="imagen-portada" src="${imagenURL}" alt="imagen-mundial-${anio}" />
        </div>

        <div class="logo-contenedor">
          <p class="titulo-imagen">Logo:</p>
          <img class="imagen-logo" src="${logoURL}" alt="logo-mundial-${anio}" />
        </div>
      </div>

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

        <p><strong>Estadios:</strong></p>
        <div class="estadios-mundial">
          ${estadios
            .map((e) => `<div class="estadio-mundial">${e}</div>`)
            .join("")}
        </div>

        <p><strong>Descripción:</strong> <span class="descripcion-mundial">${descripcion}</span></p>

        <p><strong>Mascota:</strong> <span class="mascota-mundial">${mascota}</span></p>

        <p><strong>Cantante:</strong> <span class="cantante-mundial">${cantante}</span></p>

        <p><strong>Campeón:</strong> <span class="campeon-mundial">${campeon}</span></p>

        <p><strong>Subcampeón:</strong> <span class="subcampeon-mundial">${subcampeon}</span></p>

        <p><strong>Tercer Lugar:</strong> <span class="tercer-mundial">${tercer}</span></p>

        <p><strong>Cuarto Lugar:</strong> <span class="cuarto-mundial">${cuarto}</span></p>

        <p><strong>Lider Goleo:</strong> <span class="lider-goleo-mundial">${liderGoleo}</span></p>

        <p><strong>Marcador:</strong> 
          <span class="marcador-campeon">${marcadorCampeon}</span> - 
          <span class="marcador-subcampeon">${marcadorSubcampeon}</span>
        </p>

        <p><strong>Tiempo Extra:</strong> <span class="tiempo-extra">${tiempoExtra}</span></p>

        <p><strong>Penales:</strong> 
        <span class="penales-mundial">
            ${
              penalesCampeon === "No aplica" &&
              penalesSubcampeon === "No aplica"
                ? "No aplica"
                : `${penalesCampeon} - ${penalesSubcampeon}`
            }
        </span>
        </p>

        <p><strong>Muerte Subita:</strong> <span class="muerte-subita">${muerteSubita}</span></p>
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
        "Mundial 2022",
        2022,
        ["México", "Estados Unidos", "Canadá"],
        ["Monterrey", "Puebla"],
        ["Azteca"],
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Error voluptas, fugiat fuga nesciunt aspernatur, necessitatibus quasi ratione recusandae, tempora unde ex pariatur eum fugit accusantium deleniti suscipit dolorem aliquam quisquam.",
        "La’eeb",
        "Jungkook (BTS)",
        "Argentina",
        "Francia",
        "Croacia",
        "Marruecos",
        "Kylian Mbappé",
        3,
        3,
        "Sí",
        4,
        2,
        "No",
        `${BASE_PUBLIC_URL}/img/png/fondo-horizontal-copa.png`,
        `${BASE_PUBLIC_URL}/img/png/trofeo.png`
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
      const estadiosDOM = [...card.querySelectorAll(".estadio-mundial")].map(
        (el) => el.textContent.trim()
      );

      const descripcion =
        card.querySelector(".descripcion-mundial")?.textContent || "";

      const mascota = card.querySelector(".mascota-mundial")?.textContent || "";
      const cantante =
        card.querySelector(".cantante-mundial")?.textContent || "";
      const campeon = card.querySelector(".campeon-mundial")?.textContent || "";
      const subcampeon =
        card.querySelector(".subcampeon-mundial")?.textContent || "";
      const tercer =
        card.querySelector(".tercer-mundial")?.textContent || "";
      const cuarto =
        card.querySelector(".cuarto-mundial")?.textContent || "";
      const LiderGoleo =
        card.querySelector(".lider-goleo-mundial")?.textContent || "";
      const marcadorCampeon =
        card.querySelector(".marcador-campeon")?.textContent || "";
      const marcadorSubcampeon =
        card.querySelector(".marcador-subcampeon")?.textContent || "";
      const tiempoExtra =
        card.querySelector(".tiempo-extra")?.textContent || "";
      const penalesTexto =
        card.querySelector(".penales-mundial")?.textContent || "";
      const muerteSubita =
        card.querySelector(".muerte-subita")?.textContent || "";
      const imagen = card.querySelector(".imagen-portada")?.getAttribute("src") || "";
      imagenSeleccionada = imagen;
      avatar.style.display = "block";

      const logo = card.querySelector(".imagen-logo")?.getAttribute("src") || "";
      logoSeleccionado = logo;
      logoImagen.style.display = "block";

      // Rellena el formulario
      inputNombre.value = nombre;
      inputAnio.value = anio;
      paisesSeleccionadosArray = paisesDOM;
      actualizarPaisesSeleccionados();
      sedesSeleccionadasArray = sedesDOM;
      actualizarSedesSeleccionadas();
      estadiosSeleccionadosArray = estadiosDOM;
      actualizarEstadiosSeleccionados();
      inputDescripcion.value = descripcion;
      inputMascota.value = mascota !== "No aplica" ? mascota : "";
      inputCantante.value = cantante !== "No aplica" ? cantante : "";
      inputCampeon.value = campeon;
      inputSubcampeon.value = subcampeon;
      inputTercer.value = tercer;
      inputCuarto.value = cuarto;
      inputLiderGoleo.value = LiderGoleo;
      inputMarcadorCampeon.value = marcadorCampeon;
      inputMarcadorSubcampeon.value = marcadorSubcampeon;
      inputTiempoExtra.value = tiempoExtra !== "No aplica" ? tiempoExtra : "";
      if (penalesTexto === "No aplica") {
        inputPenalesCampeon.value = "";
        inputPenalesSubcampeon.value = "";
      } else {
        const [campeonPenales, subcampeonPenales] = penalesTexto
          .split(" - ")
          .map((s) => s.trim());

        inputPenalesCampeon.value = isNaN(campeonPenales) ? "" : campeonPenales;
        inputPenalesSubcampeon.value = isNaN(subcampeonPenales)
          ? ""
          : subcampeonPenales;
      }
      inputMuerteSubita.value =
        muerteSubita !== "No aplica" ? muerteSubita : "";

      avatar.src = imagen;
      logoImagen.src = logo;

      // Reset de los errores
      errorNombre.style.display = "none";
      errorAnio.style.display = "none";
      errorPaises.style.display = "none";
      errorSedes.style.display = "none";
      errorEstadios.style.display = "none";
      errorDescripcion.style.display = "none";
      errorMascota.style.display = "none";
      errorCampeon.style.display = "none";
      errorSubcampeon.style.display = "none";
      errorTercer.style.display = "none";
      errorCuarto.style.display = "none";
      errorLiderGoleo.style.display = "none";
      errorMarcadorCampeon.style.display = "none";
      errorMarcadorSubcampeon.style.display = "none";
      errorCantante.style.display = "none";
      errorTiempoExtra.style.display = "none";
      errorPenalesCampeon.style.display = "none";
      errorPenalesSubcampeon.style.display = "none";
      errorMuerteSubita.style.display = "none";
      errorImagen.style.display = "none";
      errorlogo.style.display = "none";

      // Guardar ID del mundial editado
      idMundialEnEdicion = id;

      // Se ve btn cancelar
      btnCancelarPagina.style.display = "block";

      // Cambiar texto del boton
      btnCrearPagina.textContent = "Actualizar";

      // Scroll al formulario
      inputNombre.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
});
