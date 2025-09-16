// Variables
const contenedorComentarios = document.querySelector(
  ".comentarios-publicacion"
);
const comentarios = document.querySelectorAll(".contenedor-comentario");

const btnLikes = document.querySelector(".btn-like-publicacion");
const btnComentarios = document.querySelector(".btn-comentarios-publicacion");

const btnLikesComentarios = document.querySelectorAll(".btn-like-comentario");
const btnEliminarComentarios = document.querySelectorAll(
  ".btn-eliminar-comentario"
);

const contenedorResponder = document.querySelector(".contenedor-responder");
const textarea = document.querySelector("textarea");

const overlay = document.getElementById("overlay");
const mensajeEliminar = document.getElementById("mensajeEliminar");

const rolActual = sessionStorage.getItem("rol"); // "admin", "usuario" o "invitado"

// Funcion para cerrar todo de los mensajes
function cerrarMensajes() {
  overlay.style.display = "none";
  mensajeEliminar.style.display = "none";
  document.documentElement.classList.remove('no-scroll-sidebar');
}


btnLikes.addEventListener("click", (e) => {
  e.preventDefault();
  if (rolActual !== "admin" && rolActual !== "usuario") {
    window.location.href = "/login.html";
  } else {
    btnLikes.classList.toggle("activo");
  }
});

btnComentarios.addEventListener("click", (e) => {
  e.preventDefault();
  if (contenedorComentarios.style.display === "block") {
    contenedorComentarios.style.display = "none";
    btnComentarios.classList.remove("activo");
    if ((rolActual === "usuario" && contenedorResponder) || (rolActual === "admin" && contenedorResponder)) {
      contenedorResponder.style.display = "none";
    }
  } else {
    contenedorComentarios.style.display = "block";
    btnComentarios.classList.add("activo");
    if ((rolActual === "usuario" && contenedorResponder) || (rolActual === "admin" && contenedorResponder)) {
      contenedorResponder.style.display = "flex";
    }
  }
});

btnLikesComentarios.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    btn.classList.toggle("activo");
  });
});

textarea.addEventListener("input", (e) => {
  // Altura mínima base
  const minHeight = 45;

  // Reset para que calcule bien el scrollHeight
  e.target.style.height = `${minHeight}px`;

  const newHeight = e.target.scrollHeight;

  // Ajusta entre el mínimo y el máximo (75px)
  if (newHeight > minHeight) {
    e.target.style.height = `${Math.min(newHeight, 75)}px`;
  } else {
    e.target.style.height = `${minHeight}px`;
  }
});

comentarios.forEach((comentario) => {
  const btnEliminar = comentario.querySelector(".btn-eliminar-comentario");
  const btnResponder = comentario.querySelector(".btn-responder-comentario");
  const btnLikeComentario = comentario.querySelector(".btn-like-comentario");

  if (rolActual === "admin") {
    if (btnEliminar) btnEliminar.style.display = "block";
    if (btnResponder) btnResponder.style.display = "block";
    if (btnLikeComentario) btnLikeComentario.style.display = "flex";
  } else if (rolActual === "usuario") {
    if (btnEliminar) btnEliminar.style.display = "none";
    if (btnResponder) btnResponder.style.display = "block";
    if (btnLikeComentario) btnLikeComentario.style.display = "flex";
  } else {
    if (btnEliminar) btnEliminar.style.display = "none";
    if (btnResponder) btnResponder.style.display = "none";
    if (btnLikeComentario) btnLikeComentario.style.display = "none";
  }
});

btnEliminarComentarios.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    overlay.style.display = "block";
    mensajeEliminar.style.display = "flex";
    document.documentElement.classList.add('no-scroll-sidebar');
  });
});

// Delegacion de eventos
document.addEventListener("click", (e) => {
  // Botones cerrar (X o Cancelar)
  if (
    e.target.closest(".cerrar-mensaje") ||
    (e.target.tagName === "BUTTON" && e.target.textContent === "Cancelar")
  ) {
    cerrarMensajes();
  }

  // Boton eliminar mensaje
  if (
    e.target.closest(".cerrar-mensaje") ||
    (e.target.tagName === "BUTTON" && e.target.textContent === "Eliminar comentario")
  ) {
    cerrarMensajes();
  }

  // Cerrar al hacer clic en overlay
  if (e.target === overlay) {
    cerrarMensajes();
  }
});