document.querySelector(".btn-signup").addEventListener("click", (e) => {
  e.preventDefault();
  document.getElementById("overlay").style.display = "block";
  document.documentElement.classList.add('no-scroll-sidebar');
  document.getElementById("mensajeExito").style.display = "flex";
});

// Opcional: cerrar también si se da clic en el overlay
document.getElementById("overlay").addEventListener("click", () => {
  document.getElementById("overlay").style.display = "none";
  document.getElementById("mensajeExito").style.display = "none";
  window.location.href = "/login.html";
});
