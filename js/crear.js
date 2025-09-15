document.querySelector(".btn-publicar").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("overlay").style.display = "block";
  document.documentElement.classList.add('no-scroll-sidebar'); // bloquea el scroll
  document.getElementById("mensajeExito").style.display = "flex";
});

// Cerrar también si se da click en el overlay
document.getElementById("overlay").addEventListener("click", () => {
  document.getElementById("overlay").style.display = "none";
  document.getElementById("mensajeExito").style.display = "none";
  document.documentElement.classList.remove('no-scroll-sidebar'); // permite el scroll otra vez
  window.location.href = "/perfil.html"
});
