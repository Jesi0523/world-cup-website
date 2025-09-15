// Variables
const btnCargarFoto = document.querySelector("#btn-cargar-foto");

const contenedorContrasena = document.querySelector(".contenedor-contrasena");
const contenedorConfirmarContrasena = document.querySelector(
  ".contenedor-confirmar-contrasena"
);

const btnEditar = document.querySelector(".btn-actualizar");
const btnLogout = document.querySelector(".btn-logout");
const btnCancelar = document.querySelector(".btn-cancelar");
const btnGuardar = document.querySelector(".btn-guardar");

const overlay = document.getElementById("overlay");
const mensajeAprobar = document.getElementById("mensajeAprobar");


function ocultarElementosEditar() {
  // Oculta
  btnCargarFoto.style.display = "none";

  contenedorContrasena.style.display = "none";
  contenedorConfirmarContrasena.style.display = "none";

  btnCancelar.style.display = "none";
  btnGuardar.style.display = "none";

  // Renderiza
  btnEditar.style.display = "block";
  btnLogout.style.display = "block";
}

// Funcion para cerrar todo de los mensajes
function cerrarMensajes() {
  overlay.style.display = "none";
  mensajeAprobar.style.display = "none";
  document.documentElement.classList.remove('no-scroll-sidebar');
}

btnEditar.addEventListener("click", (e) => {
  e.preventDefault();

  // Oculta
  btnEditar.style.display = "none";
  btnLogout.style.display = "none";

  // Renderiza
  btnCargarFoto.style.display = "block";

  contenedorContrasena.style.display = "flex";
  contenedorConfirmarContrasena.style.display = "flex";

  btnCancelar.style.display = "block";
  btnGuardar.style.display = "block";
  
});

btnCancelar.addEventListener("click", (e) => {
  e.preventDefault();

  ocultarElementosEditar();
});

btnGuardar.addEventListener("click", (e) => {
  e.preventDefault();

  overlay.style.display = "block";
  mensajeAprobar.style.display = "flex";
  document.documentElement.classList.add('no-scroll-sidebar');
});

// Delegacion de eventos
document.addEventListener("click", (e) => {
  // Botones cerrar (X o Cancelar)
  if (
    e.target.closest(".cerrar-mensaje") ||
    (e.target.tagName === "BUTTON" && e.target.textContent === "Cancelar")
  ) {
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

btnLogout.addEventListener("click", (e) => {
  e.preventDefault();
  sessionStorage.setItem("rol", "invitado");
  window.location.href = "/index.html";
});
