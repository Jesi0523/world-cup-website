document.querySelector(".btn-logout").addEventListener("click", (e) => {
    e.preventDefault();
    sessionStorage.setItem("rol", "invitado");
    window.location.href = "/index.html";
});