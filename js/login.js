// Seleccionar el formulario y el input
const formulario = document.querySelector("form"); // Asegúrate de que tu input esté dentro de un <form>
const inputCorreo = document.getElementById("correo");

formulario.addEventListener("submit", (e) => {
  e.preventDefault(); // Evita que la página se recargue

  const valor = inputCorreo.value.trim().toLowerCase();

  if (valor === "admin") {
    sessionStorage.setItem("rol", "admin");
    window.location.href = "/index.html";
  } else if (valor === "usuario") {
    sessionStorage.setItem("rol", "usuario");
    window.location.href = "/index.html";
  } else {
    sessionStorage.setItem("rol", "invitado");
  }
});
