// <------- Variables ------->

const inputCorreo = document.querySelector("#correo");
const errorCorreo = document.querySelector("#error-correo");

const inputContrasena = document.querySelector("#contrasena");
const errorContrasena = document.querySelector("#error-contrasena");

const inputConfirmarContrasena = document.querySelector(
    "#confirmar-contrasena"
);
const errorConfirmarContrasena = document.querySelector(
    "#error-confirmar-contrasena"
);

const inputNombre = document.querySelector("#nombre");
const errorNombre = document.querySelector("#error-nombre");

const inputApellidoPaterno = document.querySelector("#apellido-paterno");
const errorApellidoPaterno = document.querySelector("#error-apellido-paterno");

const inputApellidoMaterno = document.querySelector("#apellido-materno");
const errorApellidoMaterno = document.querySelector("#error-apellido-materno");

const inputNacimiento = document.querySelector("#nacimiento");
const errorNacimiento = document.querySelector("#error-nacimiento");

const inputGenero = document.querySelector("#genero");
const errorGenero = document.querySelector("#error-genero");

const inputPais = document.querySelector("#pais");
const errorPais = document.querySelector("#error-pais");

const inputNacionalidad = document.querySelector("#nacionalidad");
const errorNacionalidad = document.querySelector("#error-nacionalidad");

const botonImagen = document.querySelector("#btn-cargar-foto");
const inputImagen = document.querySelector("#foto");
const errorImagen = document.querySelector("#error-imagen");

// Botones para contrasenas
const verCotrasena = document.querySelector("#ver-contrasena");
const ocultarCotrasena = document.querySelector("#ocultar-contrasena");

const verConfirmarCotrasena = document.querySelector(
    "#ver-confirmar-contrasena"
);
const ocultarConfirmarCotrasena = document.querySelector(
    "#ocultar-confirmar-contrasena"
);

const botonRegistrar = document.querySelector(".btn-signup");
const formularioRegistro = document.getElementById("registroForm");

// Contiene caracteres permitidos
const caracteresAlfabeto = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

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

// <------ Boton Registrar ------>
formularioRegistro.addEventListener("submit", (e) => {
    e.preventDefault();

    let errores = false;
    let errorScroll = false;

    let mayuscula = false;
    let minuscula = false;
    let numero = false;
    let signo = false;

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

    // SI SE CUMPLE TODO
    if (!errores) {
        botonRegistrar.disabled = true;
        const datosFormulario = new FormData(formularioRegistro);

        fetch(`${BASE_URL}/api/usuario/registrar-nuevo`, {
            method: "POST",
            body: datosFormulario,
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.success) {
                    document.getElementById("overlay").style.display = "block";
                    document.documentElement.classList.add("no-scroll-sidebar");
                    document.getElementById("mensajeExito").style.display =
                        "flex";
                } else {
                    if (data.errors) {
                        let primerErrorEncontrado = false;
                        document
                            .querySelectorAll(".error")
                            .forEach((p) => (p.style.display = "none"));

                        Object.keys(data.errors).forEach((campo) => {
                            const errorElement = document.querySelector(
                                `#error-${campo}`
                            );
                            if (errorElement) {
                                errorElement.textContent = data.errors[campo];
                                errorElement.style.display = "block";
                                if (!primerErrorEncontrado) {
                                    errorElement.scrollIntoView({
                                        behavior: "smooth",
                                        block: "center",
                                    });
                                    primerErrorEncontrado = true;
                                }
                            }
                        });
                    } else {
                        alert(data.mensaje || "Ocurrió un error inesperado.");
                    }
                }
            })
            .catch((error) => {
                console.error("Error fetch:", error);
            })
            .finally(() => {
                botonRegistrar.disabled = false;
            });
    }
});

// Si se le da click al overlay oculta el mensaje
document.getElementById("overlay").addEventListener("click", () => {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("mensajeExito").style.display = "none";
    window.location.href = `${BASE_URL}/login`;
});

// cargar Paises y Nacionalidades desde el API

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
            } else {
                console.error("Error reportado por la API:", respuesta.mensaje);
            }
        })
        .catch((error) => {
            console.error("Error al procesar la petición de países:", error);
        });
}

document.addEventListener("DOMContentLoaded", cargarPaises);
 */
