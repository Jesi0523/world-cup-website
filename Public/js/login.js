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
async function manejarSubmitLogin(event) {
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
    const formData = new FormData();

    formData.append("correo", correo);
    formData.append("contrasena", contrasena);

    botonLogin.disabled = true;

    try {
        const respuesta = await fetch(`${BASE_URL}/api/usuario/login`, {
            method: "POST",
            body: formData,
        });

        const data = await respuesta.json();

        if (!respuesta.ok || !data.success) throw data;

        localStorage.setItem("rol", data.usuario.rol);
        localStorage.setItem("usuario_id", data.usuario.id);
        window.location.href = data.redirectUrl || `${BASE_URL}/`;
    } catch (error) {
        if (error.errors) {
            Object.keys(error.errors).forEach((campo) => {
                const errorElement = document.querySelector(`#error-${campo}`);
                if (errorElement) {
                    errorElement.textContent = error.errors[campo];
                    errorElement.style.display = "block";
                }
            });
        } else if (error.mensaje) {
            errorCuenta.textContent = error.mensaje;
            errorCuenta.style.display = "block";
        } else {
            errorCuenta.textContent =
                "Ocurrió un error inesperado. Inténtalo de nuevo.";
            errorCuenta.style.display = "block";
        }
    } finally {
        botonLogin.disabled = false;
    }
}

formularioLogin.addEventListener("submit", manejarSubmitLogin);
