// <--------- VARIABLES --------->
const formularioLogin = document.getElementById("formulario-login");

const inputCorreo = document.getElementById("correo");
const errorCorreo = document.querySelector("#error-correo");

const inputContrasena = document.querySelector("#contrasena");
const errorContrasena = document.querySelector("#error-contrasena");

const verCotrasena = document.querySelector("#ver-contrasena");
const ocultarCotrasena = document.querySelector("#ocultar-contrasena");

const errorCuenta = document.querySelector(".error-cuenta");

const botonLogin = document.querySelector(".btn-login");

// <------ Ojos contraseñas (Este código está bien, se mantiene igual) ------>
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

// <--------- LOGIN --------->
function manejarSubmitLogin(event) {
    event.preventDefault();

    let errores = false;
    let errorScroll = false;

    errorCorreo.style.display = "none";
    errorContrasena.style.display = "none";
    errorCuenta.style.display = "none";

    // correo
    if (inputCorreo.value.trim() === "") {
        errorCorreo.style.display = "block";
        errores = true;
    } else if (!/^\S+@\S+\.\S+$/.test(inputCorreo.value.trim())) {
        errorCorreo.textContent = "El formato del correo no es válido";
        errorCorreo.style.display = "block";
        errores = true;
    }

    if (errores === true && errorScroll === false) {
        inputCorreo.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo

        errorScroll = true;
    }

    // contraseña
    if (inputContrasena.value.trim() === "") {
        errorContrasena.style.display = "block";
        errores = true;
    }

    if (errores === true && errorScroll === false) {
        inputCorreo.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo

        errorScroll = true;
    }

    // no hacemos la llamada a la API
    if (errores) {
        return;
    }

    // PREPARAR Y ENVIAR DATOS A LA API
    const correo = inputCorreo.value.trim();
    const contrasena = inputContrasena.value.trim();

    const datosLogin = {
        correo: correo,
        contrasena: contrasena,
    };

    botonLogin.disabled = true;

    fetch(`${BASE_URL}/api/usuario/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(datosLogin),
    })
        .then(async (response) => {
            const data = await response.json();
            if (!response.ok) {
                throw data;
            }
            return data;
        })

        .then((data) => {
            // login exitoso
            if (data.success) {
                localStorage.setItem("rol", data.usuario.rol);
                localStorage.setItem("usuario_id", data.usuario.id);
                window.location.href = data.redirectUrl || `${BASE_URL}/`;
            }
        })
        .catch((error) => {
            // mensaje de error
            if (error.errors) {
                Object.keys(error.errors).forEach((campo) => {
                    // Buscamos el span de error para ese campo (ej. #error-correo)
                    const errorElement = document.querySelector(
                        `#error-${campo}`
                    );
                    if (errorElement) {
                        errorElement.textContent = error.errors[campo];
                        errorElement.style.display = "block";
                    }
                });
            }
            // Si no hay errores específicos, buscamos un mensaje de error general.
            else if (error.mensaje) {
                errorCuenta.textContent = error.mensaje;
                errorCuenta.style.display = "block";
            }
            // Si no hay nada de lo anterior, mostramos un error genérico.
            else {
                errorCuenta.textContent =
                    "Ocurrió un error inesperado. Inténtalo de nuevo.";
                errorCuenta.style.display = "block";
            }
        })
        .finally(() => {
            botonLogin.disabled = false;
        });
}

formularioLogin.addEventListener("submit", manejarSubmitLogin);
