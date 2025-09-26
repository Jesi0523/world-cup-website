// <------- Variables ------->

const inputCorreo = document.querySelector("#correo");
const errorCorreo = document.querySelector("#error-correo");

const bordeContrasena = document.querySelector("#contenedor-contrasena");
const inputContrasena = document.querySelector("#contrasena");
const errorContrasena = document.querySelector("#error-contrasena");

const bordeConfirmarContrasena = document.querySelector(
  "#contenedor-confirmar-contrasena"
);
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
botonRegistrar.addEventListener("click", (e) => {
  e.preventDefault();

  let errores = false;
  let errorScroll = false;

  let mayuscula = false;
  let minuscula = false;
  let numero = false;
  let signo = false;

  // CORREO
  if (inputCorreo.value.trim() === "") {
    inputCorreo.classList.add("borde-error");
    errorCorreo.textContent = "Debe llenar este campo";
    errorCorreo.style.display = "block";
    errores = true;
  } else if (!inputCorreo.value.includes("@")) {
    inputCorreo.classList.add("borde-error");
    errorCorreo.textContent = "Debe escribir un correo electrónico válido";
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
    errorContrasena.textContent = "Debe llenar este campo";
    errorContrasena.style.display = "block";
    errores = true;
  } else {
    const contrasena = inputContrasena.value.trim();

    for (let i = 0; i < contrasena.length; i++) {
      const caracteresContrasena = contrasena[i];

      if (caracteresContrasena >= "A" && caracteresContrasena <= "Z") {
        mayuscula = true;
      }

      if (caracteresContrasena >= "a" && caracteresContrasena <= "z") {
        minuscula = true;
      }

      if (caracteresContrasena >= "0" && caracteresContrasena <= "9") {
        numero = true;
      }

      // Valida si es un signo de puntuación
      if (/[^a-zA-Z0-9\s]/.test(caracteresContrasena)) {
        signo = true;
      }
    }

    if (contrasena.length < 8) {
      bordeContrasena.classList.add("borde-error");
      errorContrasena.textContent =
        "La contraseña debe tener al menos 8 caracteres";
      errorContrasena.style.display = "block";
      errores = true;
    } else if (!mayuscula || !minuscula || !numero || !signo) {
      bordeContrasena.classList.add("borde-error");
      errorContrasena.textContent =
        "La contraseña debe tener una mayúscula, una minúscula, un número y un signo de puntuación";
      errorContrasena.style.display = "block";
      errores = true;
    } else {
      bordeContrasena.classList.remove("borde-error");
      errorContrasena.style.display = "none";
    }
  }

  if (errores === true && errorScroll === false) {
    inputContrasena.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
    errorScroll = true;
  }

  // CONFIRMAR CONTRASENA
  if (inputConfirmarContrasena.value.trim() === "") {
    event.preventDefault();
    bordeConfirmarContrasena.classList.add("borde-error");
    errorConfirmarContrasena.style.display = "block";
    errores = true;
  } else if (
    inputContrasena.value.trim() !== inputConfirmarContrasena.value.trim()
  ) {
    bordeConfirmarContrasena.classList.add("borde-error");
    errorConfirmarContrasena.textContent = "Las contraseñas no coinciden";
    errorConfirmarContrasena.style.display = "block";
    errores = true;
  } else {
    bordeConfirmarContrasena.classList.remove("borde-error");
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
    inputNombre.classList.add("borde-error");
    errorNombre.textContent = "Debe llenar este campo";
    errorNombre.style.display = "block";
    errores = true;
  } else if (!caracteresAlfabeto.test(inputNombre.value.trim())) {
    inputNombre.classList.add("borde-error");
    errorNombre.textContent = "Solo se aceptan letras, acentos y espacios";
    errorNombre.style.display = "block";
    errores = true;
  } else {
    inputNombre.classList.remove("borde-error");
    errorNombre.style.display = "none";
  }

  if (errores === true && errorScroll === false) {
    inputNombre.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
    errorScroll = true;
  }

  // APELLIDO PATERNO
  if (inputApellidoPaterno.value.trim() === "") {
    inputApellidoPaterno.classList.add("borde-error");
    errorApellidoPaterno.textContent = "Debe llenar este campo";
    errorApellidoPaterno.style.display = "block";
    errores = true;
  } else if (!caracteresAlfabeto.test(inputApellidoPaterno.value.trim())) {
    inputApellidoPaterno.classList.add("borde-error");
    errorApellidoPaterno.textContent =
      "Solo se aceptan letras, acentos y espacios";
    errorApellidoPaterno.style.display = "block";
    errores = true;
  } else {
    inputApellidoPaterno.classList.remove("borde-error");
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
    inputApellidoMaterno.classList.add("borde-error");
    errorApellidoMaterno.textContent = "Debe llenar este campo";
    errorApellidoMaterno.style.display = "block";
    errores = true;
  } else if (!caracteresAlfabeto.test(inputApellidoMaterno.value.trim())) {
    inputApellidoMaterno.classList.add("borde-error");
    errorApellidoMaterno.textContent =
      "Solo se aceptan letras, acentos y espacios";
    errorApellidoMaterno.style.display = "block";
    errores = true;
  } else {
    inputApellidoMaterno.classList.remove("borde-error");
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
    inputNacimiento.classList.add("borde-error");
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

    if (fechaSeleccionada > fechaActual || fechaSeleccionada < fechaLimite) {
      inputNacimiento.classList.add("borde-error");
      errorNacimiento.textContent = "Seleccione una fecha válida";
      errorNacimiento.style.display = "block";
      errores = true;
    } else if (edad < 12) {
      inputNacimiento.classList.add("borde-error");
      errorNacimiento.textContent = "Debe tener al menos 12 años";
      errorNacimiento.style.display = "block";
      errores = true;
    } else {
      inputNacimiento.classList.remove("borde-error");
      errorNacimiento.style.display = "none";
    }
  }

  if (errores === true && errorScroll === false) {
    inputNacimiento.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
    errorScroll = true;
  }

  // GENERO
  if (!inputGenero.value) {
    inputGenero.classList.add("borde-error");
    errorGenero.style.display = "block";
    errores = true;
  } else {
    inputGenero.classList.remove("borde-error");
    errorGenero.style.display = "none";
  }

  if (errores === true && errorScroll === false) {
    inputGenero.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
    errorScroll = true;
  }

  // PAIS
  if (!inputPais.value) {
    inputPais.classList.add("borde-error");
    errorPais.style.display = "block";
    errores = true;
  } else {
    inputPais.classList.remove("borde-error");
    errorPais.style.display = "none";
  }

  if (errores === true && errorScroll === false) {
    inputPais.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
    errorScroll = true;
  }

  // Nacionalidad
  if (!inputNacionalidad.value) {
    inputNacionalidad.classList.add("borde-error");
    errorNacionalidad.style.display = "block";
    errores = true;
  } else {
    inputNacionalidad.classList.remove("borde-error");
    errorNacionalidad.style.display = "none";
  }

  if (errores === true && errorScroll === false) {
    inputNacionalidad.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
    errorScroll = true;
  }

  // FOTO
    if (inputImagen.files.length === 0) {
        botonImagen.classList.add('borde-error');
        errorImagen.style.display = 'block';
        errores = true;
    } else {
        botonImagen.classList.remove('borde-error');
        errorImagen.style.display = 'none';
    }

    if (errores === true && errorScroll === false) {
        botonImagen.scrollIntoView({ behavior: 'smooth', block: 'center' });  // Desplaza hacia el campo
        errorScroll = true;
    }

  // SI SE CUMPLE TODO
  if (!errores) {
    document.getElementById("overlay").style.display = "block";
    document.documentElement.classList.add("no-scroll-sidebar");
    document.getElementById("mensajeExito").style.display = "flex";
  }
});

// Si se le da click al overlay oculta el mensaje
document.getElementById("overlay").addEventListener("click", () => {
  document.getElementById("overlay").style.display = "none";
  document.getElementById("mensajeExito").style.display = "none";
  window.location.href = "/login.html";
});
