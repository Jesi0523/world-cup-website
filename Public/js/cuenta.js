// <------- Variables ------->
const BASE_URL = "/world-cup-website";
const BASE_PUBLIC_IMG_URL = `${BASE_URL}/Public/img`;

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
const inputContrasena = document.querySelector("#contrasena");
const errorContrasena = document.querySelector("#error-contrasena");

const contenedorConfirmarContrasena = document.querySelector(
    ".contenedor-confirmar-contrasena"
);
const inputConfirmarContrasena = document.querySelector(
    "#confirmar-contrasena"
);
const errorConfirmarContrasena = document.querySelector(
    "#error-confirmar-contrasena"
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
    "#ver-confirmar-contrasena"
);
const ocultarConfirmarCotrasena = document.querySelector(
    "#ocultar-confirmar-contrasena"
);

const btnEditar = document.querySelector(".btn-actualizar");
const btnCancelar = document.querySelector(".btn-cancelar");
const btnGuardar = document.querySelector(".btn-guardar");

const overlay = document.getElementById("overlay");
const mensajeAprobar = document.getElementById("mensajeAprobar");

// Contiene caracteres permitidos
const caracteresAlfabeto = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

// <------ Se ejecuta solamente al iniciar la pagina ------>
document.addEventListener("DOMContentLoaded", function () {
    inputNombre.value = "Emma";
    inputNombre.setAttribute("readonly", true);

    inputApellidoPaterno.value = "Flores";
    inputApellidoPaterno.setAttribute("readonly", true);

    inputApellidoMaterno.value = "De León";
    inputApellidoMaterno.setAttribute("readonly", true);

    inputCorreo.value = "emma@gmail.com";
    inputCorreo.setAttribute("readonly", true);

    inputContrasena.value = "Emma-123";
    inputContrasena.setAttribute("readonly", true);

    inputConfirmarContrasena.value = "Emma-123";
    inputConfirmarContrasena.setAttribute("readonly", true);

    inputNacimiento.value = "1995-09-17"; // Año, mes y dia
    inputNacimiento.disabled = true;

    inputGenero.value = "mujer";
    inputGenero.disabled = true;

    inputPais.value = "mexico";
    inputPais.disabled = true;

    inputNacionalidad.value = "mexicano";
    inputNacionalidad.disabled = true;
});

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

    contenedorContrasena.style.display = "none";
    contenedorConfirmarContrasena.style.display = "none";

    btnCancelar.style.display = "none";
    btnGuardar.style.display = "none";

    // Renderiza
    btnEditar.style.display = "block";
}

// Funcion para cerrar todo de los mensajes
function cerrarMensajes() {
    overlay.style.display = "none";
    mensajeAprobar.style.display = "none";
    document.documentElement.classList.remove("no-scroll-sidebar");
}

btnEditar.addEventListener("click", (e) => {
    e.preventDefault();

    // Oculta
    btnEditar.style.display = "none";

    // Renderiza
    botonImagen.style.display = "block";

    contenedorContrasena.style.display = "flex";
    contenedorConfirmarContrasena.style.display = "flex";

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

    inputImagen.value = "";
    avatar.src = "${BASE_PUBLIC_IMG_URL}/png/invitado.png";
    errorImagen.style.display = "none";
    botonImagen.textContent = "Cargar foto";

    inputNombre.value = "Emma";
    inputNombre.setAttribute("readonly", true);
    errorNombre.style.display = "none";

    inputApellidoPaterno.value = "Flores";
    inputApellidoPaterno.setAttribute("readonly", true);
    errorApellidoPaterno.style.display = "none";

    inputApellidoMaterno.value = "De León";
    inputApellidoMaterno.setAttribute("readonly", true);
    errorApellidoMaterno.style.display = "none";

    inputCorreo.value = "emma@gmail.com";
    inputCorreo.setAttribute("readonly", true);
    errorCorreo.style.display = "none";

    inputContrasena.value = "Emma-123";
    inputContrasena.setAttribute("readonly", true);
    errorContrasena.style.display = "none";
    inputContrasena.type = "password";
    verCotrasena.style.display = "none";
    ocultarCotrasena.style.display = "flex";

    inputConfirmarContrasena.value = "Emma-123";
    inputConfirmarContrasena.setAttribute("readonly", true);
    errorConfirmarContrasena.style.display = "none";
    inputConfirmarContrasena.type = "password";
    verConfirmarCotrasena.style.display = "none";
    ocultarConfirmarCotrasena.style.display = "flex";

    inputNacimiento.value = "1995-09-17"; // Año, mes y dia
    inputNacimiento.disabled = true;
    errorNacimiento.style.display = "none";

    inputGenero.value = "mujer";
    inputGenero.disabled = true;
    errorGenero.style.display = "none";

    inputPais.value = "mexico";
    inputPais.disabled = true;
    errorPais.style.display = "none";

    inputNacionalidad.value = "mexicano";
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

    // CONTRASENA
    if (inputContrasena.value.trim() === "") {
        errorContrasena.textContent = "Debe llenar este campo";
        errorContrasena.style.display = "block";
        errores = true;
    } else {
        const contrasena = inputContrasena.value.trim();

        if (contrasena.length > 250) {
            errorContrasena.textContent =
                "No debe sobrepasar los 250 caracteres";
            errorContrasena.style.display = "block";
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
                errorContrasena.textContent =
                    "La contraseña debe tener al menos 8 caracteres";
                errorContrasena.style.display = "block";
                errores = true;
            } else if (!mayuscula || !minuscula || !numero || !signo) {
                errorContrasena.textContent =
                    "La contraseña debe tener una mayúscula, una minúscula, un número y un signo de puntuación";
                errorContrasena.style.display = "block";
                errores = true;
            } else {
                errorContrasena.style.display = "none";
            }
        }
    }

    if (errores === true && errorScroll === false) {
        inputContrasena.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // CONFIRMAR CONTRASENA
    if (inputConfirmarContrasena.value.trim() === "") {
        errorConfirmarContrasena.style.display = "block";
        errores = true;
    } else if (
        inputContrasena.value.trim() !== inputConfirmarContrasena.value.trim()
    ) {
        errorConfirmarContrasena.textContent = "Las contraseñas no coinciden";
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
        // Deshabilita los campos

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

        inputNacimiento.disabled = true;

        inputGenero.disabled = true;

        inputPais.disabled = true;

        inputNacionalidad.disabled = true;

        // Aparece mensaje de confirmacion
        overlay.style.display = "block";
        mensajeAprobar.style.display = "flex";
        document.documentElement.classList.add("no-scroll-sidebar");
    }
});

// Delegacion de eventos para el mensaje
document.addEventListener("click", (e) => {
    // Botones cerrar (X o Cancelar)
    if (
        e.target.closest(".cerrar-mensaje") ||
        (e.target.tagName === "BUTTON" && e.target.textContent === "Cancelar")
    ) {
        // Se regresan los datos originales

        inputImagen.value = "";
        avatar.src = "${BASE_PUBLIC_IMG_URL}/png/invitado.png";
        errorImagen.style.display = "none";
        botonImagen.textContent = "Cargar foto";

        inputNombre.value = "Emma";
        inputNombre.setAttribute("readonly", true);
        errorNombre.style.display = "none";

        inputApellidoPaterno.value = "Flores";
        inputApellidoPaterno.setAttribute("readonly", true);
        errorApellidoPaterno.style.display = "none";

        inputApellidoMaterno.value = "De León";
        inputApellidoMaterno.setAttribute("readonly", true);
        errorApellidoMaterno.style.display = "none";

        inputCorreo.value = "emma@gmail.com";
        inputCorreo.setAttribute("readonly", true);
        errorCorreo.style.display = "none";

        inputContrasena.value = "Emma-123";
        inputContrasena.setAttribute("readonly", true);
        errorContrasena.style.display = "none";
        inputContrasena.type = "password";
        verCotrasena.style.display = "none";
        ocultarCotrasena.style.display = "flex";

        inputConfirmarContrasena.value = "Emma-123";
        inputConfirmarContrasena.setAttribute("readonly", true);
        errorConfirmarContrasena.style.display = "none";
        inputConfirmarContrasena.type = "password";
        verConfirmarCotrasena.style.display = "none";
        ocultarConfirmarCotrasena.style.display = "flex";

        inputNacimiento.value = "1995-09-17"; // Año, mes y dia
        inputNacimiento.disabled = true;
        errorNacimiento.style.display = "none";

        inputGenero.value = "mujer";
        inputGenero.disabled = true;
        errorGenero.style.display = "none";

        inputPais.value = "mexico";
        inputPais.disabled = true;
        errorPais.style.display = "none";

        inputNacionalidad.value = "mexicano";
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
