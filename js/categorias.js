// Elementos comunes
const overlay = document.getElementById("overlay");
const mensajeEditar = document.getElementById("mensajeEditar");
const mensajeEliminar = document.getElementById("mensajeEliminar");

// Cerrar todos los mensajes
function cerrarMensajes() {
  overlay.style.display = "none";
  mensajeEditar.style.display = "none";
  mensajeEliminar.style.display = "none";
}

// Delegación de eventos (escucha clicks en todo el documento)
document.addEventListener("click", (e) => {
  // Botón editar
  if (e.target.closest(".btn-editar-categoria")) {
    const categoria = e.target.closest(".categoria").querySelector("input").value;
    mensajeEditar.querySelector("span").textContent = categoria;
    overlay.style.display = "block";
    mensajeEditar.style.display = "flex";
  }

  // Botón eliminar
  if (e.target.closest(".btn-eliminar-categoria")) {
    const categoria = e.target.closest(".categoria").querySelector("input").value;
    mensajeEliminar.querySelector("span").textContent = categoria;
    overlay.style.display = "block";
    mensajeEliminar.style.display = "flex";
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
