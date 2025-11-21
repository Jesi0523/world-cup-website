// PARA LAS NOTIFICACIONES FLOTANTES
let notificacionActiva = null;
let temporizadorCierre = null;
let contenedorNotificaciones = document.getElementById("notificaciones-ui");
let DURACION_MS = 4000;
document.addEventListener("DOMContentLoaded", () => {
    // <------ Variables ------>
    /* const mensajeWaitCiudades = document.querySelector("#mensajeWait-ciudades");
    const mensajeWaitEstadios = document.querySelector("#mensajeWait-estadios"); */

    // Formulario
    const inputNombre = document.querySelector("#nombre");
    const errorNombre = document.querySelector("#error-nombre");

    const inputAnio = document.querySelector("#anio");
    const errorAnio = document.querySelector("#error-anio");

    const paisesDropdown = document.querySelector("#paises");
    const paisesSeleccionadas = document.querySelector("#paises-seleccionadas");
    const errorPaises = document.querySelector("#error-paises");
    let paisesSeleccionadosArray = [];

    const ciudadesDropdown = document.querySelector("#sedes");
    const listaSedes = document.querySelector("#lista-sedes");
    const sedesSeleccionadas = document.querySelector("#sedes-seleccionadas");
    const errorSedes = document.querySelector("#error-sedes");
    let sedesSeleccionadasArray = [];

    const dropdownEstadios = document.querySelector("#estadios");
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
    const errorPenalesCampeon = document.querySelector(
        "#error-penales-campeon"
    );

    const inputPenalesSubcampeon = document.querySelector(
        "#penales-subcampeon"
    );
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

    let DATOS_INICIALES_MUNDIAL = null;
    let estaEditando = false;

    const btnAnterior = document.querySelector(".btn-mundiales-anterior");
    const btnSiguiente = document.querySelector(".btn-mundiales-siguiente");

    const textoPaginacion = document.querySelector(".paginacion > span");
    const postsMundiales = 4; // Numero de publicaciones que quiero que se muestren
    const maxPorPagina = 4; // Maximo de publicaciones por pagina
    let paginaActual = 1;

    const campo_sedes = document.querySelector("#campo-sedes");
    const campo_estadios = document.querySelector("#campo-estadios");

    /**
     * activa o desactiva el estado de "cargando" para la cascada de dropdowns
     */
    function setCargaCascada(isLoading) {
        ciudadesDropdown.disabled = isLoading;
        dropdownEstadios.disabled = isLoading;

        btnCrearPagina.disabled = isLoading;
    }

    // <!-------- PAIS ------>
    /*
     * Sirve para actualizar el array que tiene los paises seleccionados
     * Se dispara cuando se selecciona un pais en el dropdown
     *   - manda a llamar despues la funcion actualizarPaisesSeleccionados
     *   -
     */

    paisesDropdown.addEventListener("change", () => {
        // se agarra el option
        const opcionSeleccionada =
            paisesDropdown.options[paisesDropdown.selectedIndex];

        // se agarra el valor = MX|Mexico y el texto = Mexico
        const valor = opcionSeleccionada.value;
        const texto = opcionSeleccionada.text;

        // si el valor ta vacio no hacemos nada
        if (!valor) {
            return;
        }

        // evitamos duplicados
        // el some devuelve true si ya existe un item con ese valor
        const yaExiste = paisesSeleccionadosArray.some(
            (item) => item.valor === valor
        );

        if (!yaExiste) {
            // se mete al array como un objeto
            paisesSeleccionadosArray.push({
                valor: valor,
                texto: texto,
            });

            // se actualiza la lista en el ui
            actualizarPaisesSeleccionados();
        }

        // se recetea el dropwdown a la opcion por defecto
        paisesDropdown.selectedIndex = 0;
    });

    /**
     * funcion que se encarga de crear los chips de los paises
     *   - verifica que no haya duplicados
     *   - verifica que no este vacio el array
     *   - verifica que no haya duplicados
     *   - agrega el evento de eliminar chip a cada chip
     *      - Se manda a llamar la misma funcion para actualizar la lista
     *  - Al terminar, dispara la actualizacion de ciudades
     */

    function actualizarPaisesSeleccionados() {
        paisesSeleccionadas.innerHTML = "";

        if (paisesSeleccionadosArray.length === 0) {
            errorPaises.style.display = "block";
        } else {
            errorPaises.style.display = "none";
        }

        paisesSeleccionadosArray.forEach((pais) => {
            // se crea el div para el chip y se le pone la clase del chip
            const opcionPais = document.createElement("div");
            opcionPais.classList.add("pais-chip");

            // se le pone el texto y el valor como data attribute
            opcionPais.textContent = pais.texto;
            opcionPais.dataset.valor = pais.valor;

            // se crea su boton para eliminar
            const btnEliminarPais = document.createElement("span");
            btnEliminarPais.textContent = "×";
            btnEliminarPais.classList.add("remove-chip");

            // se le pone al boton su evento para eliminar
            btnEliminarPais.addEventListener("click", () => {
                paisesSeleccionadosArray = paisesSeleccionadosArray.filter(
                    (p) => p.valor !== pais.valor
                );
                actualizarPaisesSeleccionados();
                dispararActualizacionCiudades();
            });

            opcionPais.appendChild(btnEliminarPais);
            paisesSeleccionadas.appendChild(opcionPais);
        });

        dispararActualizacionCiudades();
    }

    // <------ SEDES ------>
    /**
     * Función principal que llama al backend para obtener la lista de ciudades segun los paises seleccionados
     * se obtiene primero el array con los puros nombres de los paises
     * se hace el fetch al controllador de mundiales y de ahi se manda al service del apifootball
     *
     */
    async function dispararActualizacionCiudades() {
        // agarramos los nombres de los paises seleccionados
        const nombresPaises = paisesSeleccionadosArray.map(
            (pais) => pais.texto
        );

        // si no hay paises se resetea el dropdown de ciudades
        if (nombresPaises.length === 0) {
            ciudadesDropdown.innerHTML =
                '<option value="">Selecciona un país primero</option>';
            ciudadesDropdown.disabled = true;

            sedesSeleccionadasArray = [];
            actualizarSedesSeleccionadas();
            return;
        }

        ciudadesDropdown.innerHTML =
            '<option value="">Cargando ciudades...</option>';
        ciudadesDropdown.disabled = false;

        /* mensajeWaitCiudades.textContent = "Actualizando sedes disponibles...";
        mensajeWaitCiudades.style.display = "block"; */

        // deshabilitar el el div de sedes mientras carga
        campo_sedes.disabled = true;
        campo_sedes.style.pointerEvents = "none";
        campo_sedes.style.opacity = "0.6";

        campo_estadios.disabled = true;
        campo_estadios.style.pointerEvents = "none";
        campo_estadios.style.opacity = "0.6";

        // traer las ciudades desde el api de football por pais
        try {
            const params = new URLSearchParams();

            nombresPaises.forEach((pais) => {
                params.append("paises[]", pais);
            });
            const response = await fetch(
                `${BASE_URL}/api/mundial/ciudades?${params.toString()}`
            );

            const data = await response.json();
            if (!response.ok || !data.exito) {
                throw data.mensaje || "Error en API de ciudades";
            }

            const ciudades = data.datos;
            const valoresSedeValidos = ciudades.map(
                // ciudad|pais
                (c) => `${c.ciudad}|${c.pais}`
            );

            sedesSeleccionadasArray = sedesSeleccionadasArray.filter(
                (chipSede) => valoresSedeValidos.includes(chipSede.valor) // ciudad|pais
            );

            actualizarSedesSeleccionadas();
            popularDropdownCiudades(ciudades);
        } catch (error) {
            console.error("Error al obtener ciudades:", error);
            ciudadesDropdown.innerHTML =
                '<option value="">Error al cargar ciudades</option>';
            ciudadesDropdown.disabled = true;
        } finally {
            campo_sedes.disabled = false;
            campo_sedes.style.pointerEvents = "auto";
            campo_sedes.style.opacity = "1";
        }
    }

    function popularDropdownCiudades(ciudades) {
        ciudadesDropdown.innerHTML = "";

        if (ciudades.length === 0) {
            ciudadesDropdown.innerHTML =
                '<option value="">No hay ciudades para ese país</option>';
            ciudadesDropdown.disabled = true;
            return;
        }

        // opción por defecto
        ciudadesDropdown.innerHTML =
            '<option value="" disabled selected>Selecciona una ciudad</option>';

        ciudades.sort((a, b) => {
            // compara por pais primero
            const comparacionPais = a.pais.localeCompare(b.pais);

            if (comparacionPais !== 0) {
                return comparacionPais;
            }

            // si los paises son iguales compara por ciudad
            return a.ciudad.localeCompare(b.ciudad);
        });

        // llenar con las ciudades
        ciudades.forEach((ciudad) => {
            const opcion = document.createElement("option");
            opcion.value = `${ciudad.ciudad}|${ciudad.pais}`;
            opcion.textContent = `${ciudad.ciudad} (${ciudad.pais})`;
            ciudadesDropdown.appendChild(opcion);
        });

        ciudadesDropdown.disabled = false;
    }

    if (ciudadesDropdown) {
        ciudadesDropdown.addEventListener("change", () => {
            const opcionSeleccionada =
                ciudadesDropdown.options[ciudadesDropdown.selectedIndex];
            const valor = opcionSeleccionada.value;
            const texto = opcionSeleccionada.text;

            if (!valor) return;

            const yaExiste = sedesSeleccionadasArray.some(
                (item) => item.valor === valor
            );

            if (!yaExiste) {
                sedesSeleccionadasArray.push({
                    valor: valor,
                    texto: texto,
                });

                actualizarSedesSeleccionadas();
            }
            ciudadesDropdown.selectedIndex = 0;
        });
    }

    function actualizarSedesSeleccionadas() {
        sedesSeleccionadas.innerHTML = "";

        // Muestra y oculta error
        if (
            sedesSeleccionadasArray.length === 0 &&
            !ciudadesDropdown.disabled
        ) {
            errorSedes.style.display = "block";
        } else {
            errorSedes.style.display = "none";
        }

        sedesSeleccionadasArray.forEach((sede) => {
            const opcionSede = document.createElement("div");
            opcionSede.textContent = sede.texto;
            opcionSede.classList.add("sede-chip");

            const btnEliminar = document.createElement("span");
            btnEliminar.textContent = "×";
            btnEliminar.classList.add("remove-chip");

            btnEliminar.addEventListener("click", () => {
                sedesSeleccionadasArray = sedesSeleccionadasArray.filter(
                    (s) => s.valor !== sede.valor
                );
                actualizarSedesSeleccionadas();
                dispararActualizacionEstadios();
            });

            opcionSede.appendChild(btnEliminar);
            sedesSeleccionadas.appendChild(opcionSede);
        });

        /* mensajeWaitCiudades.style.display = "none"; */
        dispararActualizacionEstadios();
    }

    // <------ ESTADIOS ------>
    /**
     * Función principal que llama al backend
     * para obtener la lista de estadios.
     */
    async function dispararActualizacionEstadios() {
        // agarrar valores de las ciudades seleccionadas
        const valoresSedes = sedesSeleccionadasArray.map((sede) => sede.valor);

        // si no hay sedes
        if (valoresSedes.length === 0) {
            if (dropdownEstadios) {
                dropdownEstadios.innerHTML =
                    '<option value="">Selecciona una sede primero</option>';
                dropdownEstadios.disabled = true;
            }
            estadiosSeleccionadosArray = [];
            actualizarEstadiosSeleccionados();
            return;
        }

        if (!dropdownEstadios) {
            return;
        }

        dropdownEstadios.innerHTML =
            '<option value="">Cargando estadios...</option>';
        dropdownEstadios.disabled = false;

        /* mensajeWaitEstadios.textContent =
            "Actualizando estadios disponibles...";
        mensajeWaitEstadios.style.display = "block"; */

        // deshabilitar el el div de estadios mientras carga
        campo_estadios.disabled = true;
        campo_estadios.style.pointerEvents = "none";
        campo_estadios.style.opacity = "0.6";

        try {
            const params = new URLSearchParams();

            valoresSedes.forEach((sede) => {
                params.append("ciudades[]", sede);
            });
            const response = await fetch(
                `${BASE_URL}/api/mundial/estadios?${params.toString()}`
            );

            const data = await response.json();
            if (!response.ok || !data.exito)
                throw data.mensaje || "Error en API de estadios";

            // [{id, nombre, pais, ciudad},]
            const ciudades = data.datos;
            const valoresEstadioValidos = ciudades.map(
                (e) => `${e.id}|${e.nombre}|${e.ciudad}|${e.pais}`
            );

            estadiosSeleccionadosArray = estadiosSeleccionadosArray.filter(
                (chipEstadio) =>
                    valoresEstadioValidos.includes(chipEstadio.valor)
            );

            actualizarEstadiosSeleccionados();
            popularDropdownEstadios(ciudades);
        } catch (error) {
            console.error("Error al obtener estadios:", error);
            dropdownEstadios.innerHTML =
                '<option value="">Error al cargar estadios</option>';
        } finally {
            campo_estadios.disabled = false;
            campo_estadios.style.pointerEvents = "auto";
            campo_estadios.style.opacity = "1";
        }
    }

    /**
     * llena el dropdown de estadios con la lista
     */
    function popularDropdownEstadios(estadios) {
        dropdownEstadios.innerHTML = "";

        if (estadios.length === 0) {
            dropdownEstadios.innerHTML =
                '<option value="">No hay estadios para esas sedes</option>';
            dropdownEstadios.disabled = true;
            return;
        }

        dropdownEstadios.innerHTML =
            '<option value="" disabled selected>Selecciona un estadio</option>';

        estadios.sort((a, b) => {
            const comparacionCiudad = a.ciudad.localeCompare(b.ciudad);

            if (comparacionCiudad !== 0) {
                return comparacionCiudad;
            }

            return a.nombre.localeCompare(b.nombre);
        });

        estadios.forEach((estadio) => {
            const opcion = document.createElement("option");

            // valor compuesto con toda la info que necesita el PHP para el sp
            // id|nombre|ciudad|pais
            opcion.value = `${estadio.id}|${estadio.nombre}|${estadio.ciudad}|${estadio.pais}`;
            opcion.textContent = `${estadio.nombre} (${estadio.ciudad})`;
            dropdownEstadios.appendChild(opcion);
        });

        dropdownEstadios.disabled = false;
    }

    // crear chips estadios
    if (dropdownEstadios) {
        dropdownEstadios.addEventListener("change", () => {
            const opcion =
                dropdownEstadios.options[dropdownEstadios.selectedIndex];
            const valor = opcion.value;
            const texto = opcion.text;

            if (!valor) return;

            const yaExiste = estadiosSeleccionadosArray.some(
                (e) => e.valor === valor
            );
            if (!yaExiste) {
                estadiosSeleccionadosArray.push({
                    valor: valor,
                    texto: texto,
                });
                actualizarEstadiosSeleccionados();
            }
            dropdownEstadios.selectedIndex = 0;
        });
    }

    // ui de estadios
    function actualizarEstadiosSeleccionados() {
        estadiosSeleccionadas.innerHTML = "";

        estadiosSeleccionadosArray.forEach((estadio) => {
            const opcionEstadio = document.createElement("div");
            opcionEstadio.textContent = estadio.texto;
            opcionEstadio.classList.add("estadio-chip");
            opcionEstadio.dataset.valor = estadio.valor;

            const btnEliminar = document.createElement("span");
            btnEliminar.textContent = "×";
            btnEliminar.classList.add("remove-chip");

            btnEliminar.addEventListener("click", () => {
                estadiosSeleccionadosArray = estadiosSeleccionadosArray.filter(
                    (e) => e.valor !== estadio.valor
                );
                actualizarEstadiosSeleccionados();
            });

            opcionEstadio.appendChild(btnEliminar);
            estadiosSeleccionadas.appendChild(opcionEstadio);
        });
    }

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
        estaEditando = false;
        // Reset formulario
        inputNombre.value = "";
        inputAnio.value = "";
        paisesSeleccionadosArray = [];
        actualizarPaisesSeleccionados();
        /* sedesSeleccionadasArray = [];
        actualizarSedesSeleccionadas();
        estadiosSeleccionadosArray = [];
        actualizarEstadiosSeleccionados(); */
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

    function arraysDeChipsSonIguales(arrA, arrB) {
        if (arrA.length !== arrB.length) return false;

        // saca el valor de cada array y los ordena
        const valoresA = arrA.map((item) => item.valor).sort();
        const valoresB = arrB.map((item) => item.valor).sort();

        // compara cada valor
        return valoresA.every((val, index) => val === valoresB[index]);
    }

    // <------ CREAR MUNDIAL ------>
    btnCrearPagina.addEventListener("click", async (e) => {
        e.preventDefault();

        // --- VALIDACIONES ---
        let errores = false;
        let errorScroll = false;

        // NOMBRE
        if (inputNombre.value.trim() === "") {
            errorNombre.textContent = "Debe llenar este campo.";
            errorNombre.style.display = "block";
            errores = true;
        } else if (inputNombre.value.trim().length > 150) {
            errorNombre.textContent = "No debe sobrepasar los 150 caracteres.";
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
            paisesDropdown.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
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
            ciudadesDropdown.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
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
            dropdownEstadios.scrollIntoView({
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
        } else if (inputDescripcion.value.trim().length > 1500) {
            errorDescripcion.textContent =
                "No debe sobrepasar los 1,500 caracteres.";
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
        if (inputMascota.value.trim().length > 50) {
            errorMascota.textContent = "No debe sobrepasar los 50 caracteres.";
            errorMascota.style.display = "block";
            errores = true;
            if (errorScroll === false) {
                inputMascota.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
                errorScroll = true;
            }
        } else {
            errorMascota.style.display = "none";
        }

        // CANTANTE
        if (inputCantante.value.trim().length > 100) {
            errorCantante.textContent = "Máximo 100 caracteres.";
            errorCantante.style.display = "block";
            errores = true;
            if (errorScroll === false) {
                inputCantante.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
                errorScroll = true;
            }
        } else {
            errorCantante.style.display = "none";
        }

        // values
        let valueCampeon =
            inputCampeon.options[inputCampeon.selectedIndex].value;
        let valueSubcampeon =
            inputSubcampeon.options[inputSubcampeon.selectedIndex].value;
        let valueTercer = inputTercer.options[inputTercer.selectedIndex].value;
        let valueCuarto = inputCuarto.options[inputCuarto.selectedIndex].value;

        // CAMPEON
        if (valueCampeon === "") {
            errorCampeon.textContent = "Debe ingresar el campeón.";
            errorCampeon.style.display = "block";
            errores = true;
            if (errorScroll === false) {
                inputCampeon.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
                errorScroll = true;
            }
        } else {
            errorCampeon.style.display = "none";
        }

        // SUBCAMPEON
        if (valueSubcampeon === "") {
            errorSubcampeon.textContent = "Debe ingresar el subcampeón.";
            errorSubcampeon.style.display = "block";
            errores = true;
        } else if (
            valueSubcampeon === valueCampeon ||
            valueSubcampeon === valueTercer ||
            valueSubcampeon === valueCuarto
        ) {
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
        /* 
        // TERCER LUGAR
        if (valueTercer === "") {
            errorTercer.textContent = "Debe ingresar el tercer lugar.";
            errorTercer.style.display = "block";
            errores = true;
        } else if (
            valueTercer === valueCampeon ||
            valueTercer === valueSubcampeon ||
            valueTercer === valueCuarto
        ) {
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
        if (valueCuarto === "") {
            errorCuarto.textContent = "Debe ingresar el cuarto lugar.";
            errorCuarto.style.display = "block";
            errores = true;
        } else if (
            valueCuarto === valueCampeon ||
            valueCuarto === valueSubcampeon ||
            valueCuarto === valueTercer
        ) {
            errorCuarto.textContent =
                "El cuarto lugar no puede ser el mismo que los otros lugares";
            errorCuarto.style.display = "block";
            errores = true;
        } else {
            errorCuarto.style.display = "none";
        } */

        if (errores === true && errorScroll === false) {
            inputCuarto.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
            errorScroll = true;
        }

        // LIDER GOLEO
        /* if (inputLiderGoleo.value.trim() === "") {
            errorLiderGoleo.textContent = "Debe llenar este campo.";
            errorLiderGoleo.style.display = "block";
            errores = true;
        } else if (inputLiderGoleo.value.trim().length > 100) {
            errorLiderGoleo.textContent =
                "No debe sobrepasar los 100 caracteres.";
            errorLiderGoleo.style.display = "block";
            errores = true;
        } else {
            errorLiderGoleo.style.display = "none";
        } */

        if (errores === true && errorScroll === false) {
            inputLiderGoleo.scrollIntoView({
                behavior: "smooth",
                block: "center",
            }); // Desplaza hacia el campo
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
        if (inputTiempoExtra.value.trim().length > 1500) {
            errorTiempoExtra.textContent = "Máximo 1,500 caracteres.";
            errorTiempoExtra.style.display = "block";
            errores = true;

            if (errorScroll === false) {
                inputTiempoExtra.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
                errorScroll = true;
            }
        } else if (
            (inputPenalesCampeon.value || inputPenalesSubcampeon.value) &&
            !inputTiempoExtra.value.trim()
        ) {
            errorTiempoExtra.textContent =
                "Debe llenar tiempo extra si hay penales.";
            errorTiempoExtra.style.display = "block";
            errores = true;

            if (errorScroll === false) {
                inputTiempoExtra.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
                errorScroll = true;
            }
        } else {
            errorTiempoExtra.style.display = "none";
        }

        // PENALES CAMPEÓN
        if (
            inputPenalesCampeon.value.trim() !== "" &&
            (isNaN(inputPenalesCampeon.value) ||
                inputPenalesCampeon.value < 0 ||
                inputPenalesCampeon.value > 99)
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
            inputPenalesSubcampeon.value.trim() !== "" &&
            (isNaN(inputPenalesSubcampeon.value) ||
                inputPenalesSubcampeon.value < 0 ||
                inputPenalesSubcampeon.value > 99)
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
        if (inputMuerteSubita.value.trim().length > 1500) {
            errorMuerteSubita.textContent = "Máximo 1,500 caracteres.";
            errorMuerteSubita.style.display = "block";
            errores = true;
            if (errorScroll === false) {
                inputMuerteSubita.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
                errorScroll = true;
            }
        } else {
            errorMuerteSubita.style.display = "none";
        }

        // VALIDACIONES EXTRAS PENALES
        if (
            inputMuerteSubita.value.trim() &&
            (!inputPenalesCampeon.value.trim() ||
                !inputPenalesSubcampeon.value.trim())
        ) {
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
            inputPenalesCampeon.value &&
            inputPenalesSubcampeon.value &&
            Number(inputPenalesCampeon.value) <=
                Number(inputPenalesSubcampeon.value)
        ) {
            errorPenalesCampeon.textContent =
                "Penales del campeón deben ser mayores si no hay muerte súbita.";
            errorPenalesSubcampeon.textContent =
                "Penales del campeón deben ser mayores si no hay muerte súbita.";
            errorPenalesCampeon.style.display = "block";
            errorPenalesSubcampeon.style.display = "block";
            errores = true;
        } else if (errores === false) {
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

        // VALIDACIONES MARCADORES
        if (inputTiempoExtra.value.trim()) {
            // Tiempo extra existe = marcadores deben ser iguales
            if (inputMarcadorCampeon.value !== inputMarcadorSubcampeon.value) {
                errorMarcadorCampeon.textContent =
                    "Los marcadores deben ser iguales si hay tiempo extra.";
                errorMarcadorSubcampeon.textContent =
                    "Los marcadores deben ser iguales si hay tiempo extra.";
                errorMarcadorCampeon.style.display = "block";
                errorMarcadorSubcampeon.style.display = "block";
                errores = true;
            }
        } else if (
            inputMarcadorCampeon.value &&
            inputMarcadorSubcampeon.value
        ) {
            // Solo si ambos tienen valor
            // No hay tiempo extra = marcadorCampeon > marcadorSubcampeon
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
        if (
            !logoImagen.src ||
            logoImagen.src.endsWith(window.location.pathname)
        ) {
            // Mejorado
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
        if (!avatar.src || avatar.src.endsWith(window.location.pathname)) {
            // Mejorado
            errorImagen.style.display = "block";
            errores = true;
        } else {
            errorImagen.style.display = "none";
        }

        if (errores === true && errorScroll === false) {
            botonImagen.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
            errorScroll = true;
        }

        // ENVIAR DATOS
        if (!errores) {
            btnCrearPagina.disabled = true; // evita doble click

            // CREAR MUNDIAL ---
            if (idMundialEnEdicion === null) {
                const formData = new FormData();

                // Añadir campos de texto
                formData.append("nombre", inputNombre.value);
                formData.append("anio", inputAnio.value);
                formData.append("descripcion", inputDescripcion.value);
                formData.append("mascota", inputMascota.value);
                formData.append("cantante", inputCantante.value);
                formData.append("campeon", valueCampeon);
                formData.append("subcampeon", valueSubcampeon);
                formData.append("tercer_lugar", valueTercer);
                formData.append("cuarto_lugar", valueCuarto);
                formData.append("lider_goleo", inputLiderGoleo.value);
                formData.append("marcador_campeon", inputMarcadorCampeon.value);
                formData.append(
                    "marcador_subcampeon",
                    inputMarcadorSubcampeon.value
                );
                formData.append("tiempo_extra", inputTiempoExtra.value);
                formData.append("penales_campeon", inputPenalesCampeon.value);
                formData.append(
                    "penales_subcampeon",
                    inputPenalesSubcampeon.value
                );
                formData.append("muerte_subita", inputMuerteSubita.value);

                // mandar los archivos tmb
                if (inputLogo.files.length > 0) {
                    formData.append("logo", inputLogo.files[0]);
                }
                if (inputImagen.files.length > 0) {
                    formData.append("portada", inputImagen.files[0]);
                }

                // mandar chips de paises
                paisesSeleccionadosArray.forEach((pais) => {
                    formData.append("paises[]", pais.valor); // pais|codigo
                });

                // mandar solo el chip de estadios
                estadiosSeleccionadosArray.forEach((estadio) => {
                    formData.append("estadios[]", estadio.valor); // id|nombre|ciudad|pais
                });

                try {
                    //URL
                    let url = `${BASE_URL}/api/mundial/`;

                    const respuesta = await fetch(url, {
                        method: "POST",
                        body: formData,
                    });

                    const data = await respuesta.json();
                    if (!respuesta.ok || !data.exito) {
                        throw data;
                    }

                    // esperamos a que los mundiales se recarguen
                    await cargarMundiales();
                    // y ya luego renderiza la página
                    renderPagina(paginaActual);

                    // mensaje de éxito
                    textoMensajeExito.textContent =
                        data.mensaje || "¡Página creada con éxito!";
                    document.getElementById("overlay").style.display = "block";
                    document.documentElement.classList.add("no-scroll-sidebar");
                    document.getElementById("mensajeExito").style.display =
                        "flex";

                    // Reset
                    btnCancelarPagina.click();
                } catch (error) {
                    console.error("Error:", error.mensaje || error);

                    if (error && error.errors && error.errors.anio) {
                        errorAnio.textContent = error.errors.anio;
                        errorAnio.style.display = "block";
                        inputAnio.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                        });
                    } else if (error && error.mensaje) {
                        mostrarMensajeUI(error.mensaje, "error", 3000);
                    } else {
                        mostrarMensajeUI(
                            "Error de red. No se pudo conectar.",
                            "error",
                            3000
                        );
                    }
                } finally {
                    btnCrearPagina.disabled = false;
                }
                // --- PARA ACTUALIZAR ---
            } else {
                let datosModificados = {};
                let algoCambio = false;

                // checar si las imágenes cambiaron
                const logoCambiado = inputLogo.files.length > 0;
                const portadaCambiada = inputImagen.files.length > 0;
                if (logoCambiado || portadaCambiada) algoCambio = true;
                // checar campos de texto
                if (
                    inputNombre.value.trim() !== DATOS_INICIALES_MUNDIAL.titulo
                ) {
                    datosModificados.nombre = inputNombre.value.trim();
                    algoCambio = true;
                }

                if (
                    inputAnio.value.trim() !==
                    (DATOS_INICIALES_MUNDIAL.anio ?? "").toString()
                ) {
                    datosModificados.anio = inputAnio.value.trim();
                    algoCambio = true;
                }

                if (
                    inputDescripcion.value.trim() !==
                    (DATOS_INICIALES_MUNDIAL.descripcion || "")
                ) {
                    datosModificados.descripcion =
                        inputDescripcion.value.trim();
                    algoCambio = true;
                }

                if (
                    inputMascota.value.trim() !==
                    (DATOS_INICIALES_MUNDIAL.mascota || "")
                ) {
                    datosModificados.mascota = inputMascota.value.trim();
                    algoCambio = true;
                }

                if (
                    inputLiderGoleo.value.trim() !==
                    (DATOS_INICIALES_MUNDIAL.lider_goleo || "")
                ) {
                    datosModificados.lider_goleo = inputLiderGoleo.value.trim();
                    algoCambio = true;
                }

                if (
                    inputMarcadorCampeon.value.trim() !==
                    (DATOS_INICIALES_MUNDIAL.marcador_campeon ?? "").toString()
                ) {
                    datosModificados.marcador_campeon =
                        inputMarcadorCampeon.value.trim();
                    algoCambio = true;
                }

                if (
                    inputMarcadorSubcampeon.value.trim() !==
                    (
                        DATOS_INICIALES_MUNDIAL.marcador_subcampeon ?? ""
                    ).toString()
                ) {
                    datosModificados.marcador_subcampeon =
                        inputMarcadorSubcampeon.value.trim();
                    algoCambio = true;
                }

                if (
                    inputCantante.value.trim() !==
                    (DATOS_INICIALES_MUNDIAL.cantante || "")
                ) {
                    datosModificados.cantante = inputCantante.value.trim();
                    algoCambio = true;
                }

                if (
                    inputTiempoExtra.value.trim() !==
                    (DATOS_INICIALES_MUNDIAL.tiempo_extra ?? "")
                ) {
                    datosModificados.tiempo_extra =
                        inputTiempoExtra.value.trim();
                    algoCambio = true;
                }

                if (
                    inputPenalesCampeon.value.trim() !==
                    (DATOS_INICIALES_MUNDIAL.penales_campeon ?? "").toString()
                ) {
                    datosModificados.penales_campeon =
                        inputPenalesCampeon.value.trim();
                    algoCambio = true;
                }

                if (
                    inputPenalesSubcampeon.value.trim() !==
                    (
                        DATOS_INICIALES_MUNDIAL.penales_subcampeon ?? ""
                    ).toString()
                ) {
                    datosModificados.penales_subcampeon =
                        inputPenalesSubcampeon.value.trim();
                    algoCambio = true;
                }

                if (
                    inputMuerteSubita.value.trim() !==
                    (DATOS_INICIALES_MUNDIAL.muerte_subita ?? "")
                ) {
                    datosModificados.muerte_subita =
                        inputMuerteSubita.value.trim();
                    algoCambio = true;
                }

                // checar Dropdowns de Campeones
                if (
                    valueCampeon !==
                    (DATOS_INICIALES_MUNDIAL.campeon_valor_compuesto || "")
                ) {
                    datosModificados.campeon = valueCampeon;
                    algoCambio = true;
                }
                if (
                    valueSubcampeon !==
                    (DATOS_INICIALES_MUNDIAL.subcampeon_valor_compuesto || "")
                ) {
                    datosModificados.subcampeon = valueSubcampeon;
                    algoCambio = true;
                }
                if (
                    valueTercer !==
                    (DATOS_INICIALES_MUNDIAL.tercer_lugar_valor_compuesto || "")
                ) {
                    datosModificados.tercer_lugar = valueTercer;
                    algoCambio = true;
                }
                if (
                    valueCuarto !==
                    (DATOS_INICIALES_MUNDIAL.cuarto_lugar_valor_compuesto || "")
                ) {
                    datosModificados.cuarto_lugar = valueCuarto;
                    algoCambio = true;
                }

                // checar Arrays de Chips
                if (
                    !arraysDeChipsSonIguales(
                        paisesSeleccionadosArray,
                        DATOS_INICIALES_MUNDIAL.paises || []
                    )
                ) {
                    datosModificados.paises = paisesSeleccionadosArray.map(
                        (p) => p.valor
                    );
                    algoCambio = true;
                }

                if (
                    !arraysDeChipsSonIguales(
                        sedesSeleccionadasArray,
                        DATOS_INICIALES_MUNDIAL.sedes || []
                    )
                ) {
                    datosModificados.sedes = sedesSeleccionadasArray.map(
                        (s) => s.valor
                    );
                    datosModificados.paises = paisesSeleccionadosArray.map(
                        (p) => p.valor
                    );
                    algoCambio = true;
                }

                if (
                    !arraysDeChipsSonIguales(
                        estadiosSeleccionadosArray,
                        DATOS_INICIALES_MUNDIAL.estadios || []
                    )
                ) {
                    datosModificados.estadios = estadiosSeleccionadosArray.map(
                        (e) => e.valor
                    );
                    datosModificados.paises = paisesSeleccionadosArray.map(
                        (p) => p.valor
                    );
                    algoCambio = true;
                }

                // checar si algo cambió
                if (!algoCambio && Object.keys(datosModificados).length === 0) {
                    textoMensajeExito.textContent =
                        "No se ha realizado ningún cambio.";
                    document.getElementById("overlay").style.display = "block";
                    document.documentElement.classList.add("no-scroll-sidebar");
                    document.getElementById("mensajeExito").style.display =
                        "flex";
                    btnCrearPagina.disabled = false;
                    btnCancelarPagina.click();
                    return;
                }

                // PREPARAR PARA EL ENVIO ----
                let bodyParaFetch;
                let fetchOptions = {};
                const url = `${BASE_URL}/api/mundial/${idMundialEnEdicion}`;

                if (logoCambiado || portadaCambiada) {
                    fetchOptions.method = "POST";
                    bodyParaFetch = new FormData();

                    for (const key in datosModificados) {
                        if (Array.isArray(datosModificados[key])) {
                            datosModificados[key].forEach((val) =>
                                bodyParaFetch.append(`${key}[]`, val)
                            );
                        } else {
                            bodyParaFetch.append(key, datosModificados[key]);
                        }
                    }

                    if (logoCambiado)
                        bodyParaFetch.append("logo", inputLogo.files[0]);
                    if (portadaCambiada)
                        bodyParaFetch.append("portada", inputImagen.files[0]);

                    bodyParaFetch.append("logo_actual_url", logoSeleccionado);
                    bodyParaFetch.append(
                        "portada_actual_url",
                        imagenSeleccionada
                    );

                    fetchOptions.body = bodyParaFetch;
                } else {
                    fetchOptions.method = "PATCH";
                    fetchOptions.headers = {
                        "Content-Type": "application/json", // Indica que se envía JSON
                    };
                    datosModificados.mundial_id = idMundialEnEdicion;
                    fetchOptions.body = JSON.stringify(datosModificados); // objeto a json
                }

                // enviar Fetch
                try {
                    const response = await fetch(url, fetchOptions);
                    const resultado = await response.json();
                    if (!response.ok || !resultado.exito) throw resultado;

                    textoMensajeExito.textContent =
                        resultado.mensaje || "¡Página actualizada con éxito!";
                    document.getElementById("overlay").style.display = "block";
                    document.documentElement.classList.add("no-scroll-sidebar");
                    document.getElementById("mensajeExito").style.display =
                        "flex";

                    console.log(datosModificados);
                    btnCancelarPagina.click();
                    cargarMundiales();
                } catch (error) {
                    console.error("Error:", error);
                    if (
                        error &&
                        error.errors &&
                        Object.keys(error.errors).length > 0
                    ) {
                        const primeraLlaveError = Object.keys(error.errors)[0];
                        errorAnio.textContent = error.errors[primeraLlaveError];
                        errorAnio.style.display = "block";
                        inputAnio.scrollIntoView({
                            behavior: "smooth",
                            block: "center",
                        });
                    } else if (error && error.mensaje) {
                        if (
                            error.mensaje.includes(
                                "Ya existe un mundial registrado con ese año"
                            )
                        ) {
                            errorAnio.textContent = error.mensaje;
                            errorAnio.style.display = "block";
                            inputAnio.scrollIntoView({
                                behavior: "smooth",
                                block: "center",
                            });
                            return;
                        }
                        mostrarMensajeUI(error.mensaje, "error", 3000);
                    } else {
                        mostrarMensajeUI(
                            "Error de red. No se pudo conectar.",
                            "error",
                            3000
                        );
                    }
                } finally {
                    btnCrearPagina.disabled = false;
                }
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

    let mundialesArray = [];

    async function cargarMundiales() {
        try {
            /* const respuesta = await fetch(`${BASE_URL}/api/mundial`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ // Transforma el objeto a json
                    vista: "todos_completo",
                    mundial_id: null,
                    ordenar_por: "cronologia",
                    p_filtro_pais: null,
                }),
            }); */

            const params = new URLSearchParams();
            params.append("vista", "todos_completo");
            /* params.append("mundial_id", null); */
            params.append("ordenar_por", "cronologia");
            /* params.append("p_filtro_pais", null); */

            const respuesta = await fetch(
                `${BASE_URL}/api/mundial?${params.toString()}`
            );
            const resultado = await respuesta.json();

            if (!respuesta.ok || !resultado.exito) {
                throw resultado.mensaje || "Error al obtener los mundiales.";
            }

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
    cargarMundiales();

    /**
     * Toma un objeto mundial de la bd y devuelve el string HTML para la tarjeta
     */

    function crearMundial(mundial) {
        const logoMime = mundial.logo_mime || "image/png";
        const portadaMime = mundial.portada_mime || "image/png";

        const logoURL = `data:${logoMime};base64,${mundial.logo}`;
        const portadaURL = `data:${portadaMime};base64,${mundial.portada}`;

        let paisesAnfitriones = ["No registrados"];
        let sedes = ["No registradas"];
        let estadiosTextos = ["No registrados"];

        const estadiosArray = mundial.estadios
            ? Object.values(mundial.estadios)
            : [];

        if (estadiosArray.length > 0) {
            const paisesSet = new Set();
            const sedesSet = new Set();
            const textosSet = new Set();

            estadiosArray.forEach((estadio) => {
                const partes = estadio.valor.split("|"); // [id, nombre, ciudad, pais]
                sedesSet.add(partes[2]); // ciudad
                paisesSet.add(partes[3]); // país
                textosSet.add(estadio.texto);
            });

            paisesAnfitriones = [...paisesSet];
            sedes = [...sedesSet];
            estadiosTextos = [...textosSet];
        }

        // agarrar los nombres de los campeones
        const campeonNombre = mundial.campeon_valor_compuesto
            ? mundial.campeon_valor_compuesto.split("|")[1]
            : "N/A";
        const subcampeonNombre = mundial.subcampeon_valor_compuesto
            ? mundial.subcampeon_valor_compuesto.split("|")[1]
            : "N/A";
        const tercerNombre = mundial.tercer_lugar_valor_compuesto
            ? mundial.tercer_lugar_valor_compuesto.split("|")[1]
            : "No Aplica";
        const cuartoNombre = mundial.cuarto_lugar_valor_compuesto
            ? mundial.cuarto_lugar_valor_compuesto.split("|")[1]
            : "No Aplica";

        return `
        <div class="mundial">
        <span class="id-mundial">${mundial.mundial_id}</span>

        <div class="contenedor-imagenes-mundial">
            <div class="portada-contenedor">
            <p class="titulo-imagen">Portada:</p>
            <img class="imagen-portada" src="${portadaURL}" alt="imagen-mundial-${
            mundial.anio
        }" />
            </div>
            <div class="logo-contenedor">
            <p class="titulo-imagen">Logo:</p>
            <img class="imagen-logo" src="${logoURL}" alt="logo-mundial-${
            mundial.anio
        }" />
            </div>
        </div>

        <div class="texto-mundial">
            <h1>${mundial.titulo}</h1>
            <p><strong>Año:</strong> ${mundial.anio}</p>

            <p><strong>Países:</strong></p>
            <div class="paises-mundial">
            ${paisesAnfitriones
                .map((p) => `<div class="pais-mundial">${p}</div>`)
                .join("")}
            </div>

            <p><strong>Sedes:</strong></p>
            <div class="sedes-mundial">
            ${sedes.map((s) => `<div class="sede-mundial">${s}</div>`).join("")}
            </div>

            <p><strong>Estadios:</strong></p>
            <div class="estadios-mundial">
            ${estadiosTextos
                .map((e) => `<div class="estadio-mundial">${e}</div>`)
                .join("")}
            </div>

            <p><strong>Descripción:</strong> <span class="descripcion-mundial">${
                mundial.descripcion
            }</span></p>
            <p><strong>Mascota:</strong> <span class="mascota-mundial">${
                mundial.mascota || "No aplica"
            }</span></p>
            <p><strong>Cantante:</strong> <span class="cantante-mundial">${
                mundial.cantante || "No aplica"
            }</span></p>
            <p><strong>Campeón:</strong> <span class="campeon-mundial">${campeonNombre}</span></p>
            <p><strong>Subcampeón:</strong> <span class="subcampeon-mundial">${subcampeonNombre}</span></p>
            <p><strong>Tercer Lugar:</strong> <span class="tercer-mundial">${tercerNombre}</span></p>
            <p><strong>Cuarto Lugar:</strong> <span class="cuarto-mundial">${cuartoNombre}</span></p>
            <p><strong>Lider Goleo:</strong> <span class="lider-goleo-mundial">${
                mundial.lider_goleo
            }</span></p>
            <p><strong>Marcador:</strong> 
            <span class="marcador-campeon">${mundial.marcador_campeon}</span> - 
            <span class="marcador-subcampeon">${
                mundial.marcador_subcampeon
            }</span>
            </p>
            <p><strong>Tiempo Extra:</strong> <span class="tiempo-extra">${
                mundial.tiempo_extra || "No aplica"
            }</span></p>
            <p><strong>Penales:</strong> 
            <span class="penales-mundial">
                ${
                    mundial.penales_campeon === null &&
                    mundial.penales_subcampeon === null
                        ? "No aplica"
                        : `${mundial.penales_campeon} - ${mundial.penales_subcampeon}`
                }
            </span>
            </p>
            <p><strong>Muerte Subita:</strong> <span class="muerte-subita">${
                mundial.muerte_subita || "No aplica"
            }</span></p>
        </div>
        <button class="btn-editar-mundial">
            <p>Editar</p>
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
            <path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1" />
            <path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z" />
            <path d="M16 5l3 3" />
            </svg>
        </button>
        </div>
    `;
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
            const finFila = Math.min(
                inicioFila + maxPorFila,
                totalMundiales.length
            );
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
        const paginacion = document.querySelector(".paginacion");

        if (mundialesArray.length === 0) {
            paginacion.classList.add("ocultar");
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

        paginacion.classList.remove("ocultar");

        const inicio = (pagina - 1) * maxPorPagina;
        const fin = inicio + maxPorPagina;
        const mostrar = mundialesArray.slice(inicio, fin);

        // Se agregan al contenedor de los mundiales
        contenedorMundiales.innerHTML = mostrar.join("");

        let totalPaginas = Math.ceil(mundialesArray.length / maxPorPagina);
        textoPaginacion.textContent = `Página ${pagina} de ${totalPaginas}`;
        textoPaginacion.parentElement.style.display = "flex";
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
            const totalPaginas = Math.ceil(
                mundialesArray.length / maxPorPagina
            );
            if (paginaActual < totalPaginas) {
                paginaActual++;
                renderPagina(paginaActual);
            }
        });
    }

    // Render inicial
    renderPagina(paginaActual);

    // <-------- BOTON EDITAR PAGINA -------->
    document.addEventListener("click", async (e) => {
        if (e.target.closest(".btn-editar-mundial")) {
            const card = e.target.closest(".mundial");
            const id = card.querySelector(".id-mundial")?.textContent || "";

            if (!id) return;
            if (id === idMundialEnEdicion) return; // ya está en modo edición
            btnCancelarPagina.click(); // Resetea el formulario antes de cargar nuevos datos
            estaEditando = true;

            try {
                /* const respuesta = await fetch(
                    `${BASE_URL}/api/mundial`,
                    {
                        method: "GET",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ // Transforma el objeto a json
                            vista: "id",
                            mundial_id: id,
                            ordenar_por: "cronologia",
                            filtrar_por: null,
                        }),
                    }
                ); */

                const params = new URLSearchParams();
                params.append("vista", "id");
                params.append("mundial_id", id);
                params.append("ordenar_por", "cronologia");
                /* params.append("filtrar_por", null); */

                const respuesta = await fetch(
                    `${BASE_URL}/api/mundial?${params.toString()}`
                );

                const resultado = await respuesta.json();

                if (!respuesta.ok || !resultado.exito) {
                    throw resultado.mensaje || "Error al obtener el mundial.";
                }

                DATOS_INICIALES_MUNDIAL = resultado.datos;
                idMundialEnEdicion = id;
                const mundial = DATOS_INICIALES_MUNDIAL;

                inputNombre.value = mundial.titulo || "";
                inputAnio.value = mundial.anio || "";
                inputDescripcion.value = mundial.descripcion || "";
                inputMascota.value = mundial.mascota || "";
                inputCantante.value = mundial.cantante || "";
                inputLiderGoleo.value = mundial.lider_goleo || "";
                inputMarcadorCampeon.value = mundial.marcador_campeon ?? "";
                inputMarcadorSubcampeon.value =
                    mundial.marcador_subcampeon ?? "";
                inputTiempoExtra.value = mundial.tiempo_extra || "";

                inputMuerteSubita.value = mundial.muerte_subita || "";

                // PENALES
                if (
                    mundial.penales_campeon === null &&
                    mundial.penales_subcampeon === null
                ) {
                    inputPenalesCampeon.value = "";
                    inputPenalesSubcampeon.value = "";
                } else {
                    inputPenalesCampeon.value = mundial.penales_campeon;
                    inputPenalesSubcampeon.value = mundial.penales_subcampeon;
                }

                //  DROPDOWNS DE PODIOS
                inputCampeon.value = mundial.campeon_valor_compuesto || "";
                inputSubcampeon.value =
                    mundial.subcampeon_valor_compuesto || "";
                inputTercer.value = mundial.tercer_lugar_valor_compuesto || "";
                inputCuarto.value = mundial.cuarto_lugar_valor_compuesto || "";

                // RELLENAR LAS IMAGENES
                const logoMime = mundial.logo_mime || "image/png";
                const portadaMime = mundial.portada_mime || "image/png";
                const logoURL = `data:${logoMime};base64,${mundial.logo}`;
                const portadaURL = `data:${portadaMime};base64,${mundial.portada}`;

                avatar.src = portadaURL;
                logoImagen.src = logoURL;
                imagenSeleccionada = portadaURL; // URL base64
                logoSeleccionado = logoURL; // URL base64
                avatar.style.display = "block";
                logoImagen.style.display = "block";

                // RELLENAR CHIPS
                const paisesSet = new Set();
                const sedesSet = new Set();

                const estadiosArray = mundial.estadios
                    ? Object.values(mundial.estadios)
                    : [];

                estadiosSeleccionadosArray = estadiosArray; // Chips de estadios

                if (estadiosArray.length > 0) {
                    estadiosArray.forEach((estadio) => {
                        const partes = estadio.valor.split("|"); // [id, nombre, ciudad, pais]
                        const pais_codigo = estadio.pais_codigo;

                        const valorPais = `${pais_codigo}|${partes[3]}`; // MX|Mexico
                        const textoPais = partes[3];

                        const valorSede = `${partes[2]}|${partes[3]}`; // Guadalajara|Mexico
                        const textoSede = `${partes[2]} (${partes[3]})`;

                        paisesSet.add(
                            JSON.stringify({
                                // Transforma el objeto a json
                                valor: valorPais,
                                texto: textoPais,
                            })
                        );
                        sedesSet.add(
                            JSON.stringify({
                                // Transforma el objeto a json
                                valor: valorSede,
                                texto: textoSede,
                            })
                        );
                    });
                }

                paisesSeleccionadosArray = [...paisesSet].map((s) =>
                    JSON.parse(s)
                );
                sedesSeleccionadasArray = [...sedesSet].map((s) =>
                    JSON.parse(s)
                );

                DATOS_INICIALES_MUNDIAL.paises = paisesSeleccionadosArray;
                DATOS_INICIALES_MUNDIAL.sedes = sedesSeleccionadasArray;
                DATOS_INICIALES_MUNDIAL.estadios = estadiosSeleccionadosArray;

                // RELLENAR CHIPS Y DROPWDOWNS
                actualizarPaisesSeleccionados();
                /* actualizarSedesSeleccionadas(); // chips de sede
                actualizarEstadiosSeleccionados(); // chips de estadio */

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
                inputNombre.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
            } catch (err) {
                console.error("Error al editar el mundial:", err);
            }
        }
    });
});

function mostrarMensajeUI(mensaje, tipo = "info", duracionMs = DURACION_MS) {
    if (notificacionActiva) {
        // detiene el temporizador de cierre para que no se elimine sola
        clearTimeout(temporizadorCierre);
        temporizadorCierre = null;

        // elimina inmediatamente la notificación anterior
        notificacionActiva.remove();
        notificacionActiva = null;
    }

    if (!contenedorNotificaciones) {
        console.error(
            "Contenedor de notificaciones no encontrado en el DOM (#notificaciones-ui)."
        );
        return;
    }

    const notificacion = document.createElement("div");
    notificacion.classList.add(
        "notificacion-flotante",
        "notificacion-inicial",
        `tipo-${tipo}`
    );

    notificacion.innerHTML = `
        <span class="icono">${obtenerIcono(tipo)}</span>
        <p>${mensaje}</p>
    `;

    notificacionActiva = notificacion;
    contenedorNotificaciones.appendChild(notificacion);

    // se activa la animacion de entrada
    setTimeout(() => {
        // solo se quita la clase si la notificacion sigue siendo la misma
        if (notificacionActiva === notificacion) {
            notificacion.classList.remove("notificacion-inicial");
        }
    }, 0);

    // se activa la eliminacion despues de X tiempo
    const duracionAnimacion = 300; // Duración de la animación en css
    const tiempoEliminar = duracionAnimacion + 50;

    const nuevoCierre = setTimeout(() => {
        // animacion de salida
        notificacion.classList.add("ocultando");

        setTimeout(() => {
            // eliminar del DOM
            notificacion.remove();

            // limpiar referencia si sigue siendo la misma notificacion
            if (notificacionActiva === notificacion) {
                notificacionActiva = null;
                temporizadorCierre = null;
            }
        }, tiempoEliminar);
    }, duracionMs);
    temporizadorCierre = nuevoCierre;
}

// Funcion para obtener el icono SVG según el tipo de mensaje
function obtenerIcono(tipo) {
    const svgNormalizado =
        'fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"';

    switch (tipo) {
        case "success":
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
            `;
        case "error":
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>

            `;
        case "warning":
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
            `;
        case "info":
        default:
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                </svg>

            `;
    }
}
