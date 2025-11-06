// <------- Variables ------->
const botonImagen = document.querySelector("#btn-cargar-foto");
const inputImagen = document.querySelector("#foto");
const errorImagen = document.querySelector("#error-imagen");
const avatar = document.querySelector("#avatar");

const inputNombre = document.querySelector("#nombre");
const errorNombre = document.querySelector("#error-nombre");

const inputApellidoPaterno = document.querySelector("#apellido-paterno");
const errorApellidoPaterno = document.querySelector("#error-apellido-paterno");

const inputApellidoMaterno = document.querySelector("#apellido-materno");
const errorApellidoMaterno = document.querySelector("#error-apellido-materno");

const inputCorreo = document.querySelector("#correo");
const errorCorreo = document.querySelector("#error-correo");

const contenedorContrasena = document.querySelector(".contenedor-contrasena");
const inputContrasena = document.querySelector("#contrasena-actual");
const errorContrasena = document.querySelector("#error-contrasena-actual");

const contenedorNuevaContrasena = document.querySelector(
    ".contenedor-nueva-contrasena"
);
const inputNuevaContrasena = document.querySelector("#contrasena-nueva");
const errorNuevaContrasena = document.querySelector("#error-contrasena-nueva");

const contenedorConfirmarContrasena = document.querySelector(
    ".contenedor-confirmar-contrasena"
);
const inputConfirmarContrasena = document.querySelector("#confirmar-nueva");
const errorConfirmarContrasena = document.querySelector(
    "#error-confirmar-nueva"
);

const inputNacimiento = document.querySelector("#nacimiento");
const errorNacimiento = document.querySelector("#error-nacimiento");

const inputGenero = document.querySelector("#genero");
const errorGenero = document.querySelector("#error-genero");

const inputPais = document.querySelector("#pais");
const errorPais = document.querySelector("#error-pais");

const inputNacionalidad = document.querySelector("#nacionalidad");
const errorNacionalidad = document.querySelector("#error-nacionalidad");

// Botones para contrasenas
const verCotrasena = document.querySelector("#ver-contrasena");
const ocultarCotrasena = document.querySelector("#ocultar-contrasena");

const verConfirmarCotrasena = document.querySelector(
    "#ver-contrasena-confirmar"
);
const ocultarConfirmarCotrasena = document.querySelector(
    "#ocultar-contrasena-confirmar"
);

const verNuevaContrasena = document.querySelector("#ver-contrasena-nueva");
const ocultarNuevaContrasena = document.querySelector(
    "#ocultar-contrasena-nueva"
);

const btnEditar = document.querySelector(".btn-actualizar");
const btnEliminarCuenta = document.querySelector(".btn-eliminar-cuenta");
const btnCancelar = document.querySelector(".btn-cancelar");
const btnGuardar = document.querySelector(".btn-guardar");
const botonMostrarPassword = document.getElementById("mostrar-campos-password");
const contenedorPassword = document.getElementById("contenedor-password");

const overlay = document.getElementById("overlay");
const mensajeAprobar = document.getElementById("mensajeAprobar");
const textoMensaje = document.querySelector("#mensajeAprobar h2");
const btnAceptar = document.getElementById("btn-aceptar-accion");
const btnCancelarOverlay = document.getElementById("btn-cancelar-accion");
const btnCerrarX = document.querySelector("#mensajeAprobar .cerrar-mensaje");
// Contiene caracteres permitidos
const caracteresAlfabeto = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

// <------ Se ejecuta solamente al iniciar la pagina ------>
document.addEventListener("DOMContentLoaded", function () {
    inputNombre.setAttribute("readonly", true);

    inputApellidoPaterno.setAttribute("readonly", true);

    inputApellidoMaterno.setAttribute("readonly", true);

    inputCorreo.setAttribute("readonly", true);

    inputContrasena.setAttribute("readonly", true);

    inputConfirmarContrasena.setAttribute("readonly", true);

    inputNacimiento.disabled = true;

    inputGenero.disabled = true;

    inputPais.disabled = true;

    inputNacionalidad.disabled = true;
});

btnEliminarCuenta.addEventListener("click", (e) => {
    e.preventDefault();

    textoMensaje.textContent =
        "¿Estás seguro de que deseas eliminar tu cuenta? Esta acción no se puede deshacer.";

    mensajeAprobar.dataset.action = "eliminar";

    overlay.style.display = "block";
    mensajeAprobar.style.display = "flex";
    document.documentElement.classList.add("no-scroll-sidebar");
});

btnAceptar.addEventListener("click", () => {
    const accion = mensajeAprobar.dataset.action;
    if (accion === "eliminar") {
        btnAceptar.disabled = true;

        fetch(`${BASE_URL}/api/usuario/eliminarCuenta`, {
            method: "PATCH",
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.success) {
                    localStorage.clear();
                    sessionStorage.clear();

                    window.location.href = BASE_URL + "/";
                } else {
                    alert(data.mensaje || "No se pudo eliminar la cuenta.");
                }
            })
            .catch((error) => {
                console.error("Error al eliminar la cuenta:", error);
            })
            .finally(() => {
                btnAceptar.disabled = false;
                cerrarModalConfirmacion();
            });
    } else {
        cerrarModalConfirmacion();
    }

    cerrarModalConfirmacion();
});

btnCancelarOverlay.addEventListener("click", cerrarModalConfirmacion);

function cerrarModalConfirmacion() {
    overlay.style.display = "none";
    mensajeAprobar.style.display = "none";
    document.documentElement.classList.remove("no-scroll-sidebar");

    textoMensaje.textContent = "¿Estás seguro?";
    delete mensajeAprobar.dataset.action;
}

// <------ Ojos contrasenas ------>
verCotrasena.addEventListener("click", (e) => {
    e.preventDefault();
    inputContrasena.type = "password";
    verCotrasena.style.display = "none";
    ocultarCotrasena.style.display = "flex";
});

ocultarCotrasena.addEventListener("click", (e) => {
    e.preventDefault();
    inputContrasena.type = "text";
    ocultarCotrasena.style.display = "none";
    verCotrasena.style.display = "flex";
});

verNuevaContrasena.addEventListener("click", (e) => {
    e.preventDefault();
    inputNuevaContrasena.type = "password";
    verNuevaContrasena.style.display = "none";
    ocultarNuevaContrasena.style.display = "flex";
});

ocultarNuevaContrasena.addEventListener("click", (e) => {
    e.preventDefault();
    inputNuevaContrasena.type = "text";
    ocultarNuevaContrasena.style.display = "none";
    verNuevaContrasena.style.display = "flex";
});

verConfirmarCotrasena.addEventListener("click", (e) => {
    e.preventDefault();
    inputConfirmarContrasena.type = "password";
    verConfirmarCotrasena.style.display = "none";
    ocultarConfirmarCotrasena.style.display = "flex";
});

ocultarConfirmarCotrasena.addEventListener("click", (e) => {
    e.preventDefault();
    inputConfirmarContrasena.type = "text";
    ocultarConfirmarCotrasena.style.display = "none";
    verConfirmarCotrasena.style.display = "flex";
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

function ocultarElementosEditar() {
    // Oculta
    botonImagen.style.display = "none";

    contenedorPassword.style.display = "none";
    /* contenedorContrasena.style.display = "none";
    contenedorConfirmarContrasena.style.display = "none";
    contenedorNuevaContrasena.style.display = "none"; */

    btnCancelar.style.display = "none";
    btnGuardar.style.display = "none";

    // Renderiza
    btnEditar.style.display = "block";
    btnEliminarCuenta.style.display = "block";
    botonMostrarPassword.style.display = "none";

    botonMostrarPassword.textContent = "Cambiar Contraseña";
    botonMostrarPassword.classList.remove("cancelar");
    document.getElementById("contrasena-actual").value = "";
    document.getElementById("contrasena-nueva").value = "";
    document.getElementById("confirmar-nueva").value = "";
}

// Funcion para cerrar todo de los mensajes
function cerrarMensajes() {
    window.location.reload();
    overlay.style.display = "none";
    mensajeAprobar.style.display = "none";
    document.documentElement.classList.remove("no-scroll-sidebar");
}

botonMostrarPassword.addEventListener("click", () => {
    if (
        contenedorPassword.style.display === "none" ||
        contenedorPassword.style.display === ""
    ) {
        contenedorPassword.style.display = "block";
        botonMostrarPassword.textContent = "Cancelar cambio de contraseña";
        botonMostrarPassword.classList.add("cancelar");
    } else {
        contenedorPassword.style.display = "none";
        botonMostrarPassword.textContent = "Cambiar Contraseña";
        botonMostrarPassword.classList.remove("cancelar");
        document.getElementById("contrasena-actual").value = "";
        document.getElementById("contrasena-nueva").value = "";
        document.getElementById("confirmar-nueva").value = "";
    }
});

btnEditar.addEventListener("click", (e) => {
    e.preventDefault();

    // Oculta
    btnEditar.style.display = "none";
    btnEliminarCuenta.style.display = "none";

    // Renderiza
    botonImagen.style.display = "block";

    botonMostrarPassword.style.display = "block";
    /* contenedorContrasena.style.display = "flex";
    contenedorConfirmarContrasena.style.display = "flex";
    contenedorNuevaContrasena.style.display = "flex"; */

    btnCancelar.style.display = "block";
    btnGuardar.style.display = "block";

    // Habilita los campos
    inputNombre.removeAttribute("readonly");

    inputApellidoPaterno.removeAttribute("readonly");

    inputApellidoMaterno.removeAttribute("readonly");

    inputCorreo.removeAttribute("readonly");

    inputContrasena.removeAttribute("readonly");

    inputConfirmarContrasena.removeAttribute("readonly");

    inputNacimiento.disabled = false;

    inputGenero.disabled = false;

    inputPais.disabled = false;

    inputNacionalidad.disabled = false;

    // Scroll
    inputNombre.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
});

btnCancelar.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.reload();
    contenedorPassword.style.display = "none";
    botonMostrarPassword.style.display = "none";
    botonMostrarPassword.classList.remove("cancelar");

    document.getElementById("contrasena-actual").value = "";
    document.getElementById("contrasena-nueva").value = "";
    document.getElementById("confirmar-nueva").value = "";

    inputImagen.value = "";
    errorImagen.style.display = "none";
    botonImagen.textContent = "Cargar foto";

    inputNombre.setAttribute("readonly", true);
    errorNombre.style.display = "none";

    inputApellidoPaterno.setAttribute("readonly", true);
    errorApellidoPaterno.style.display = "none";

    inputApellidoMaterno.setAttribute("readonly", true);
    errorApellidoMaterno.style.display = "none";

    inputCorreo.setAttribute("readonly", true);
    errorCorreo.style.display = "none";

    /* inputContrasena.setAttribute("readonly", true);
    errorContrasena.style.display = "none";
    inputContrasena.type = "password";
    verCotrasena.style.display = "none";
    ocultarCotrasena.style.display = "flex";

    inputConfirmarContrasena.setAttribute("readonly", true);
    errorConfirmarContrasena.style.display = "none";
    inputConfirmarContrasena.type = "password";
    verConfirmarCotrasena.style.display = "none";
    ocultarConfirmarCotrasena.style.display = "flex"; */

    inputNacimiento.disabled = true;
    errorNacimiento.style.display = "none";

    inputGenero.disabled = true;
    errorGenero.style.display = "none";

    inputPais.disabled = true;
    errorPais.style.display = "none";

    inputNacionalidad.disabled = true;
    errorNacionalidad.style.display = "none";

    ocultarElementosEditar();
});

btnGuardar.addEventListener("click", (e) => {
    e.preventDefault();

    let errores = false;
    let errorScroll = false;

    let mayuscula = false;
    let minuscula = false;
    let numero = false;
    let signo = false;

    // FOTO
    if (!avatar.src) {
        // No hay imagen cargada
        errorImagen.style.display = "block";
        errores = true;
    } else {
        errorImagen.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        botonImagen.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // NOMBRE
    if (inputNombre.value.trim() === "") {
        errorNombre.textContent = "Debe llenar este campo";
        errorNombre.style.display = "block";
        errores = true;
    } else if (inputNombre.value.trim().length > 250) {
        errorNombre.textContent = "No debe sobrepasar los 250 caracteres";
        errorNombre.style.display = "block";
        errores = true;
    } else if (!caracteresAlfabeto.test(inputNombre.value.trim())) {
        errorNombre.textContent = "Solo se aceptan letras, acentos y espacios";
        errorNombre.style.display = "block";
        errores = true;
    } else {
        errorNombre.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputNombre.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // APELLIDO PATERNO
    if (inputApellidoPaterno.value.trim() === "") {
        errorApellidoPaterno.textContent = "Debe llenar este campo";
        errorApellidoPaterno.style.display = "block";
        errores = true;
    } else if (inputApellidoPaterno.value.trim().length > 250) {
        errorApellidoPaterno.textContent =
            "No debe sobrepasar los 250 caracteres";
        errorApellidoPaterno.style.display = "block";
        errores = true;
    } else if (!caracteresAlfabeto.test(inputApellidoPaterno.value.trim())) {
        errorApellidoPaterno.textContent =
            "Solo se aceptan letras, acentos y espacios";
        errorApellidoPaterno.style.display = "block";
        errores = true;
    } else {
        errorApellidoPaterno.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputApellidoPaterno.scrollIntoView({
            behavior: "smooth",
            block: "center",
        }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // APELLIDO MATERNO
    if (inputApellidoMaterno.value.trim() === "") {
        errorApellidoMaterno.textContent = "Debe llenar este campo";
        errorApellidoMaterno.style.display = "block";
        errores = true;
    } else if (inputApellidoMaterno.value.trim().length > 250) {
        errorApellidoMaterno.textContent =
            "No debe sobrepasar los 250 caracteres";
        errorApellidoMaterno.style.display = "block";
        errores = true;
    } else if (!caracteresAlfabeto.test(inputApellidoMaterno.value.trim())) {
        errorApellidoMaterno.textContent =
            "Solo se aceptan letras, acentos y espacios";
        errorApellidoMaterno.style.display = "block";
        errores = true;
    } else {
        errorApellidoMaterno.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputApellidoMaterno.scrollIntoView({
            behavior: "smooth",
            block: "center",
        }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // CORREO
    if (inputCorreo.value.trim() === "") {
        errorCorreo.textContent = "Debe llenar este campo";
        errorCorreo.style.display = "block";
        errores = true;
    } else if (inputCorreo.value.trim().length > 250) {
        errorCorreo.textContent = "No debe sobrepasar los 250 caracteres";
        errorCorreo.style.display = "block";
        errores = true;
    } else if (!inputCorreo.value.includes("@")) {
        errorCorreo.textContent = "Debe escribir un correo electrónico válido";
        errorCorreo.style.display = "block";
        errores = true;
    } else {
        errorCorreo.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputCorreo.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    if (contenedorPassword.style.display === "block") {
        // CONTRASENA
        if (inputContrasena.value.trim() === "") {
            errorContrasena.textContent = "Debe llenar este campo";
            errorContrasena.style.display = "block";
            errores = true;
        }
        /* Mínimo 8 caracteres, con mayúscula, minúscula, número y símbolo. */
        if (errores === true && errorScroll === false) {
            inputContrasena.scrollIntoView({
                behavior: "smooth",
                block: "center",
            }); // Desplaza hacia el campo
            errorScroll = true;
        }

        // NUEVA CONTRASENA
        if (inputNuevaContrasena.value.trim() === "") {
            errorNuevaContrasena.textContent = "Debe llenar este campo";
            errorNuevaContrasena.style.display = "block";
            errores = true;
        } else {
            const contrasena = inputNuevaContrasena.value.trim();

            if (contrasena.length > 250) {
                errorNuevaContrasena.textContent =
                    "No debe sobrepasar los 250 caracteres";
                errorNuevaContrasena.style.display = "block";
                errores = true;
            } else {
                for (let i = 0; i < contrasena.length; i++) {
                    const caracteresContrasena = contrasena[i];

                    if (
                        caracteresContrasena >= "A" &&
                        caracteresContrasena <= "Z"
                    ) {
                        mayuscula = true;
                    }

                    if (
                        caracteresContrasena >= "a" &&
                        caracteresContrasena <= "z"
                    ) {
                        minuscula = true;
                    }

                    if (
                        caracteresContrasena >= "0" &&
                        caracteresContrasena <= "9"
                    ) {
                        numero = true;
                    }

                    // Valida si es un signo de puntuación
                    if (/[^a-zA-Z0-9\s]/.test(caracteresContrasena)) {
                        signo = true;
                    }
                }

                if (contrasena.length < 8) {
                    errorNuevaContrasena.textContent =
                        "La contraseña debe tener al menos 8 caracteres";
                    errorNuevaContrasena.style.display = "block";
                    errores = true;
                } else if (!mayuscula || !minuscula || !numero || !signo) {
                    errorNuevaContrasena.textContent =
                        "La contraseña debe tener una mayúscula, una minúscula, un número y un signo de puntuación";
                    errorNuevaContrasena.style.display = "block";
                    errores = true;
                } else {
                    errorNuevaContrasena.style.display = "none";
                }
            }
        }

        if (errores === true && errorScroll === false) {
            inputNuevaContrasena.scrollIntoView({
                behavior: "smooth",
                block: "center",
            }); // Desplaza hacia el campo
            errorScroll = true;
        }

        // CONFIRMAR CONTRASENA
        if (inputConfirmarContrasena.value.trim() === "") {
            errorConfirmarContrasena.textContent = "Debe llenar este campo";
            errorConfirmarContrasena.style.display = "block";
            errores = true;
        } else if (
            inputConfirmarContrasena.value.trim() !==
            inputNuevaContrasena.value.trim()
        ) {
            errorConfirmarContrasena.textContent =
                "Las contraseñas no coinciden";
            errorConfirmarContrasena.style.display = "block";
            errores = true;
        } else {
            errorConfirmarContrasena.style.display = "none";
        }

        if (errores === true && errorScroll === false) {
            inputConfirmarContrasena.scrollIntoView({
                behavior: "smooth",
                block: "center",
            }); // Desplaza hacia el campo
            errorScroll = true;
        }
    }

    // FECHA NACIMIENTO
    if (inputNacimiento.value.trim() === "") {
        errorNacimiento.textContent = "Debe llenar este campo";
        errorNacimiento.style.display = "block";
        errores = true;
    } else {
        // Evita efectos de zona horaria:
        const [year, month, day] = inputNacimiento.value.split("-").map(Number);
        const fechaSeleccionada = new Date(year, month - 1, day);
        const fechaActual = new Date();

        const fechaLimite = new Date();
        fechaLimite.setFullYear(fechaActual.getFullYear() - 150);

        // Calcula la edad exacta
        let edad = fechaActual.getFullYear() - fechaSeleccionada.getFullYear();
        const mes = fechaActual.getMonth() - fechaSeleccionada.getMonth();
        if (
            mes < 0 ||
            (mes === 0 && fechaActual.getDate() < fechaSeleccionada.getDate())
        ) {
            edad--;
        }

        if (
            fechaSeleccionada > fechaActual ||
            fechaSeleccionada < fechaLimite
        ) {
            errorNacimiento.textContent = "Seleccione una fecha válida";
            errorNacimiento.style.display = "block";
            errores = true;
        } else if (edad < 12) {
            errorNacimiento.textContent = "Debe tener al menos 12 años";
            errorNacimiento.style.display = "block";
            errores = true;
        } else {
            errorNacimiento.style.display = "none";
        }
    }

    if (errores === true && errorScroll === false) {
        inputNacimiento.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // GENERO
    if (!inputGenero.value) {
        errorGenero.style.display = "block";
        errores = true;
    } else {
        errorGenero.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputGenero.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // PAIS
    if (!inputPais.value) {
        errorPais.style.display = "block";
        errores = true;
    } else {
        errorPais.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputPais.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // NACIONALIDAD
    if (!inputNacionalidad.value) {
        errorNacionalidad.style.display = "block";
        errores = true;
    } else {
        errorNacionalidad.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputNacionalidad.scrollIntoView({
            behavior: "smooth",
            block: "center",
        }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // SI SE CUMPLE TODO
    if (!errores) {
        /*         // Deshabilita los campos

        // inputImagen.value = "";
        botonImagen.textContent = "Cargar foto";

        inputNombre.setAttribute("readonly", true);

        inputApellidoPaterno.setAttribute("readonly", true);

        inputApellidoMaterno.setAttribute("readonly", true);

        inputCorreo.setAttribute("readonly", true);

        inputContrasena.setAttribute("readonly", true);
        inputContrasena.type = "password";
        verCotrasena.style.display = "none";
        ocultarCotrasena.style.display = "flex";

        inputConfirmarContrasena.setAttribute("readonly", true);
        inputConfirmarContrasena.type = "password";
        verConfirmarCotrasena.style.display = "none";
        ocultarConfirmarCotrasena.style.display = "flex";
        verNuevaContrasena.style.display = "none";
        ocultarNuevaContrasena.style.display = "flex";

        inputNacimiento.disabled = true;

        inputGenero.disabled = true;

        inputPais.disabled = true;

        inputNacionalidad.disabled = true;
 */
        const datosModificados = {};

        /* Nombre */
        if (inputNombre.value.trim() !== DATOS_INICIALES_USUARIO.nombre) {
            datosModificados.nombre = inputNombre.value.trim();
        }

        /* Apellido Paterno */
        if (
            inputApellidoPaterno.value.trim() !==
            DATOS_INICIALES_USUARIO.apellido_paterno
        ) {
            datosModificados.apellido_paterno =
                inputApellidoPaterno.value.trim();
        }
        /* Apellido Materno */
        if (
            inputApellidoMaterno.value.trim() !==
            DATOS_INICIALES_USUARIO.apellido_materno
        ) {
            datosModificados.apellido_materno =
                inputApellidoMaterno.value.trim();
        }
        /* Correo */
        if (inputCorreo.value.trim() !== DATOS_INICIALES_USUARIO.email) {
            datosModificados.email = inputCorreo.value.trim();
        }
        /* Nacimiento */
        if (
            inputNacimiento.value !== DATOS_INICIALES_USUARIO.fecha_nacimiento
        ) {
            datosModificados.fecha_nacimiento = inputNacimiento.value;
        }
        /* Genero */
        if (inputGenero.value !== DATOS_INICIALES_USUARIO.genero) {
            datosModificados.genero = inputGenero.value;
        }

        /* Pais */
        if (
            inputPais.value !==
            DATOS_INICIALES_USUARIO.pais_nacimiento_id.toString()
        ) {
            datosModificados.pais_nacimiento_id = inputPais.value;
        }
        /* Nacionalidad */
        if (
            inputNacionalidad.value !==
            DATOS_INICIALES_USUARIO.nacionalidad_id.toString()
        ) {
            datosModificados.nacionalidad_id = inputNacionalidad.value;
        }
        /* Contrasena */
        if (
            contenedorPassword.style.display === "block" &&
            inputNuevaContrasena.value !== ""
        ) {
            datosModificados.contrasena_actual = inputContrasena.value;
            datosModificados.contrasena_nueva = inputNuevaContrasena.value;
        }

        const avatarCambiado = inputImagen.files.length > 0;

        if (
            Object.keys(datosModificados).length === 0 &&
            avatarCambiado === false
        ) {
            const textoMensaje = document.querySelector("#mensajeAprobar h2");
            const botonesMensaje = document.querySelector(
                ".botones-mensaje-aprobar"
            );

            textoMensaje.textContent = "No se ha realizado ningún cambio.";
            botonesMensaje.style.display = "none";

            mensajeAprobar.dataset.status = "info";

            overlay.style.display = "block";
            mensajeAprobar.style.display = "flex";
            document.documentElement.classList.add("no-scroll-sidebar");

            return;
        }

        btnGuardar.disabled = true;
        let bodyParaFetch;
        let headersParaFetch = {
            "X-Requested-With": "XMLHttpRequest",
        };

        if (avatarCambiado) {
            // si se cambio el avatar, se usa FormData pq permite enviar archivos, el navegador pone el content-type automatiamcamente
            bodyParaFetch = new FormData();
            for (const key in datosModificados) {
                bodyParaFetch.append(key, datosModificados[key]);
            }
            bodyParaFetch.append("avatar", inputImagen.files[0]);
        } else {
            // sino se cambio el avatar se usa JSON
            headersParaFetch["Content-Type"] = "application/json";
            bodyParaFetch = JSON.stringify(datosModificados);
        }

        const fetchOptions = {
            method: avatarCambiado ? "POST" : "PATCH", // si hay avatar, el metodo es post para q php lo entienda. si no, es patch.
            body: bodyParaFetch,
        };
        if (!avatarCambiado) {
            fetchOptions.headers = headersParaFetch;
        }

        // api
        fetch(`${BASE_URL}/api/usuario/actualizarPerfil`, fetchOptions)
            .then(async (response) => {
                const data = await response.json();
                if (!response.ok) throw data;
                return data;
            })
            .then((data) => {
                const textoMensaje =
                    document.querySelector("#mensajeAprobar h2");
                const botonesMensaje = document.querySelector(
                    ".botones-mensaje-aprobar"
                );

                textoMensaje.textContent =
                    data.mensaje || "¡Perfil actualizado con éxito!";
                botonesMensaje.style.display = "none";
                mensajeAprobar.dataset.status = "success";

                overlay.style.display = "block";
                mensajeAprobar.style.display = "flex";
                document.documentElement.classList.add("no-scroll-sidebar");
            })
            .catch((error) => {
                console.error("Error al guardar:", error);
                const textoMensaje =
                    document.querySelector("#mensajeAprobar h2");
                const botonesMensaje = document.querySelector(
                    ".botones-mensaje-aprobar"
                );

                textoMensaje.textContent =
                    error.mensaje || "Ocurrió un error inesperado al guardar.";
                botonesMensaje.style.display = "none";

                mensajeAprobar.dataset.status = "error";

                overlay.style.display = "block";
                mensajeAprobar.style.display = "flex";
                document.documentElement.classList.add("no-scroll-sidebar");
            })
            .finally(() => {
                btnGuardar.disabled = false;
            });
    }
});

// Delegacion de eventos para el mensaje
/* document.addEventListener("click", (e) => {
    // Botones cerrar (X o Cancelar)
    if (
        e.target.closest(".cerrar-mensaje") ||
        (e.target.tagName === "BUTTON" && e.target.textContent === "Cancelar")
    ) {
        // Se regresan los datos originales

        inputImagen.value = "";
        avatar.src = "${BASE_URL}/api/usuario/avatar";
        errorImagen.style.display = "none";
        botonImagen.textContent = "Cargar foto";

        inputNombre.setAttribute("readonly", true);
        errorNombre.style.display = "none";

        inputApellidoPaterno.setAttribute("readonly", true);
        errorApellidoPaterno.style.display = "none";

        inputApellidoMaterno.setAttribute("readonly", true);
        errorApellidoMaterno.style.display = "none";

        inputCorreo.setAttribute("readonly", true);
        errorCorreo.style.display = "none";

        inputContrasena.setAttribute("readonly", true);
        errorContrasena.style.display = "none";
        inputContrasena.type = "password";
        verCotrasena.style.display = "none";
        ocultarCotrasena.style.display = "flex";

        inputConfirmarContrasena.setAttribute("readonly", true);
        errorConfirmarContrasena.style.display = "none";
        inputConfirmarContrasena.type = "password";
        verConfirmarCotrasena.style.display = "none";
        ocultarConfirmarCotrasena.style.display = "flex";
        verNuevaContrasena.style.display = "none";
        ocultarNuevaContrasena.style.display = "flex";

        inputNacimiento.disabled = true;
        errorNacimiento.style.display = "none";

        inputGenero.disabled = true;
        errorGenero.style.display = "none";

        inputPais.disabled = true;
        errorPais.style.display = "none";

        inputNacionalidad.disabled = true;
        errorNacionalidad.style.display = "none";

        cerrarMensajes();
        ocultarElementosEditar();
    }

    // Boton aprobar mensaje
    if (
        e.target.closest(".cerrar-mensaje") ||
        (e.target.tagName === "BUTTON" && e.target.textContent === "Aceptar")
    ) {
        cerrarMensajes();
        ocultarElementosEditar();
    }

    // Boton rechazar mensaje
    if (
        e.target.closest(".cerrar-mensaje") ||
        (e.target.tagName === "BUTTON" && e.target.textContent === "Rechazar")
    ) {
        cerrarMensajes();
        ocultarElementosEditar();
    }

    // Cerrar al hacer clic en overlay
    if (e.target === overlay) {
        cerrarMensajes();
        ocultarElementosEditar();
    }
});
 */

function manejarCierreMensajeFinal() {
    const status = mensajeAprobar.dataset.status;

    overlay.style.display = "none";
    mensajeAprobar.style.display = "none";
    document.documentElement.classList.remove("no-scroll-sidebar");

    document.querySelector("#mensajeAprobar h2").textContent =
        "¿Estás seguro de que deseas editar tus datos?";
    document.querySelector(".botones-mensaje-aprobar").style.display = "flex";

    if (status === "success") {
        window.location.reload();
    } else if (status === "info") {
        inputImagen.value = "";
        avatar.src = "${BASE_URL}/api/usuario/avatar";
        errorImagen.style.display = "none";
        botonImagen.textContent = "Cargar foto";

        inputNombre.setAttribute("readonly", true);
        errorNombre.style.display = "none";

        inputApellidoPaterno.setAttribute("readonly", true);
        errorApellidoPaterno.style.display = "none";

        inputApellidoMaterno.setAttribute("readonly", true);
        errorApellidoMaterno.style.display = "none";

        inputCorreo.setAttribute("readonly", true);
        errorCorreo.style.display = "none";

        inputContrasena.setAttribute("readonly", true);
        errorContrasena.style.display = "none";
        inputContrasena.type = "password";
        verCotrasena.style.display = "none";
        ocultarCotrasena.style.display = "flex";

        inputConfirmarContrasena.setAttribute("readonly", true);
        errorConfirmarContrasena.style.display = "none";
        inputConfirmarContrasena.type = "password";
        verConfirmarCotrasena.style.display = "none";
        ocultarConfirmarCotrasena.style.display = "flex";
        verNuevaContrasena.style.display = "none";
        ocultarNuevaContrasena.style.display = "flex";

        inputNacimiento.disabled = true;
        errorNacimiento.style.display = "none";

        inputGenero.disabled = true;
        errorGenero.style.display = "none";

        inputPais.disabled = true;
        errorPais.style.display = "none";

        inputNacionalidad.disabled = true;
        errorNacionalidad.style.display = "none";
        cerrarMensajes();
        ocultarElementosEditar();
    } else if (status === "error") {
    }
}

overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
        manejarCierreMensajeFinal();
    }
});

const btnCerrarMensaje = document.querySelector(".cerrar-mensaje");
if (btnCerrarMensaje) {
    btnCerrarMensaje.addEventListener("click", manejarCierreMensajeFinal);
}

/* function cargarPaises() {
    const dropdownPais = document.querySelector("#pais");
    const dropdownNacionalidad = document.querySelector("#nacionalidad");
    fetch(`${BASE_URL}/api/paises/obtener-todos`, {
        method: "GET",
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error("La respuesta de la red no fue exitosa.");
            }
            return response.json();
        })
        .then((respuesta) => {
            /*
                {
                "exito": 1,
                "mensaje": "Paises obtenidos con exito",
                "datos": [{\"nombre\": \"Albania\", \"pais_id\": 1}]
                }
            /

            if (respuesta.exito) {
                // limpiar los dropdowns

                dropdownPais.innerHTML =
                    '<option value="" disabled selected>Selecciona un país</option>';
                dropdownNacionalidad.innerHTML =
                    '<option value="" disabled selected>Selecciona una nacionalidad</option>';

                // se itera sobre el array de paises q es el de datos
                respuesta.datos.forEach((pais) => {
                    const option = document.createElement("option");
                    option.value = pais.pais_id;
                    option.textContent = pais.nombre;

                    dropdownPais.appendChild(option);
                    dropdownNacionalidad.appendChild(option.cloneNode(true));
                });

                if (DATOS_INICIALES_USUARIO.pais_nacimiento_id) {
                    for (let i = 0; i < dropdownPais.options.length; i++) {
                        if (
                            dropdownPais.options[i].value ===
                            DATOS_INICIALES_USUARIO.pais_nacimiento_id.toString()
                        ) {
                            dropdownPais.options[i].selected = true;
                            break;
                        }
                    }
                }

                if (DATOS_INICIALES_USUARIO.nacionalidad_id) {
                    for (
                        let i = 0;
                        i < dropdownNacionalidad.options.length;
                        i++
                    ) {
                        if (
                            dropdownNacionalidad.options[i].value ===
                            DATOS_INICIALES_USUARIO.nacionalidad_id.toString()
                        ) {
                            dropdownNacionalidad.options[i].selected = true;
                            break;
                        }
                    }
                }
            } else {
                console.error("Error reportado por la API:", respuesta.mensaje);
            }
        })
        .catch((error) => {
            console.error("Error al procesar la petición de países:", error);
        });
}

document.addEventListener("DOMContentLoaded", () => {
    cargarPaises();
}); */
