// <--------- VARIABLES --------->
const inputCorreo = document.getElementById("correo");
const errorCorreo = document.querySelector("#error-correo");

const bordeContrasena = document.querySelector("#contenedor-contrasena");
const inputContrasena = document.querySelector("#contrasena");
const errorContrasena = document.querySelector("#error-contrasena");

const verCotrasena = document.querySelector("#ver-contrasena");
const ocultarCotrasena = document.querySelector("#ocultar-contrasena");

const errorCuenta = document.querySelector(".error-cuenta");

const botonLogin = document.querySelector(".btn-login");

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

// <--------- LOGIN --------->
botonLogin.addEventListener("click", (e) => {
  e.preventDefault();

  let errores = false;
  let errorScroll = false;

  // CORREO
  if (inputCorreo.value.trim() === "") {
    inputCorreo.classList.add("borde-error");
    errorCorreo.style.display = "block";
    errores = true;
  } else {
    inputCorreo.classList.remove("borde-error");
    errorCorreo.style.display = "none";
  }

  if (errores === true && errorScroll === false) {
    inputCorreo.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
    errorScroll = true;
  }

  // CONTRASENA
  if (inputContrasena.value.trim() === "") {
    bordeContrasena.classList.add("borde-error");
    errorContrasena.style.display = "block";
    errores = true;
  } else {
    bordeContrasena.classList.remove("borde-error");
    errorContrasena.style.display = "none";
  }

  if (errores === true && errorScroll === false) {
    inputContrasena.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
    errorScroll = true;
  }

  if (errores === false) {
    const valorCorreo = inputCorreo.value.trim().toLowerCase();
    const valorContrasena = inputContrasena.value.trim().toLowerCase();

    if (valorCorreo === "admin" && valorContrasena === "admin") {
      sessionStorage.setItem("rol", "admin");
      window.location.href = "/index.html";
    } else if (valorCorreo === "usuario" && valorContrasena === "usuario") {
      sessionStorage.setItem("rol", "usuario");
      window.location.href = "/index.html";
    } else {
      sessionStorage.setItem("rol", "invitado");
      errorCuenta.style.display = "block";
    }
  }
});
