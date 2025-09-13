// Elementos comunes
const overlay = document.getElementById("overlay");
const mensajeAprobar = document.getElementById("mensajeAprobar");
const mensajeRechazar = document.getElementById("mensajeRechazar");

// Función para cerrar todo
function cerrarMensajes() {
  overlay.style.display = "none";
  mensajeAprobar.style.display = "none";
  mensajeRechazar.style.display = "none";
}

// Delegación de eventos
document.addEventListener("click", (e) => {
  // Botón aprobar
  if (e.target.closest(".btn-aprobar-publicacion")) {
    overlay.style.display = "block";
    mensajeAprobar.style.display = "flex";
  }

  // Botón rechazar
  if (e.target.closest(".btn-rechazar-publicacion")) {
    overlay.style.display = "block";
    mensajeRechazar.style.display = "flex";
  }

  // Botones cerrar (X o Cancelar)
  if (
    e.target.closest(".cerrar-mensaje") ||
    (e.target.tagName === "BUTTON" && e.target.textContent === "Cancelar")
  ) {
    cerrarMensajes();
  }

  // Cerrar al hacer clic en overlay
  if (e.target === overlay) {
    cerrarMensajes();
  }
});
