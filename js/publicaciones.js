// Variables
const botonesCategorias = document.querySelectorAll(".secciones button");

// Funcion de seleccion de categorias
botonesCategorias.forEach(boton => {
  boton.addEventListener("click", (e) => {
    e.preventDefault();

    botonesCategorias.forEach(btn => {
        btn.classList.remove("actualCategoria")
    });

    // Agrega la clase al boton clickeado
    boton.classList.add("actualCategoria");
  });
});
