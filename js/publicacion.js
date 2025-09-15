// Variables
const btnLikes = document.querySelector(".btn-like-publicacion");
const btnComentarios = document.querySelector(".btn-comentarios-publicacion");

const contenedorComentarios = document.querySelector(".comentarios-publicacion");
const btnLikesComentarios = document.querySelectorAll(".btn-like-comentario");

const contenedorResponder = document.querySelector(".contenedor-responder");
const textarea = document.querySelector("textarea");

const rolActual = sessionStorage.getItem("rol"); // "admin", "usuario" o "invitado"

btnLikes.addEventListener('click', (e) => {
    e.preventDefault();
    if (rolActual !== "admin" && rolActual !== "usuario") {
        window.location.href = "/login.html";
    } else {
        btnLikes.classList.toggle("activo");
    }
})

btnComentarios.addEventListener('click', (e) => {
    e.preventDefault();
    if(contenedorComentarios.style.display === 'block') {
        contenedorComentarios.style.display = 'none';
        btnComentarios.classList.remove("activo");
        contenedorResponder.style.display = 'none';
    } else {
        contenedorComentarios.style.display = 'block';
        btnComentarios.classList.add("activo");
        contenedorResponder.style.display = 'flex';
    }
})

btnLikesComentarios.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        if (rolActual !== "admin" && rolActual !== "usuario") {
            window.location.href = "/login.html";
        } else {
            btn.classList.toggle("activo");
        }
    });
});

textarea.addEventListener('input', e => {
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
