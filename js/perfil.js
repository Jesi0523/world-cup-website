// Selecciona todas las publicaciones
const publicaciones = document.querySelectorAll(".contenedor-publicacion");

publicaciones.forEach((publicacion) => {
  const btnLikes = publicacion.querySelector(".btn-like-publicacion");
  const btnComentarios = publicacion.querySelector(".btn-comentarios-publicacion");
  const btnVistas = publicacion.querySelector(".btn-vistas-publicacion");
  const contenedorPersonas = publicacion.querySelector(".personas-publicacion");

  const botones = [btnLikes, btnComentarios, btnVistas];

  botones.forEach((boton) => {
    boton.addEventListener("click", (e) => {
      e.preventDefault();

      // Toggle del boton
      if (boton.classList.contains("activo")) {
        boton.classList.remove("activo");
        contenedorPersonas.style.display = "none";
      } else {
        // Quita activo de los demas botones dentro de la misma publicacion
        botones.forEach((b) => b.classList.remove("activo"));

        boton.classList.add("activo");
        contenedorPersonas.style.display = "flex";
      }
    });
  });
});