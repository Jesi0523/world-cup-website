document.addEventListener("DOMContentLoaded", function () {
    const logos = document.querySelectorAll('.logo');
    const botonAbrirSidebar = document.querySelectorAll('.menu-hamburguesa');
    const botonCerrarSidebar = document.querySelectorAll('.cerrar-sidebar');
    const sidebars = document.querySelectorAll('.sidebar');
    const asides = document.querySelectorAll('aside');
    const overlaySidebar = document.getElementById('overlay-sidebar');
  
    // NUEVO
    function abrirSidebar() {
        sidebars.forEach(sidebar => sidebar.classList.add('mostrar'));
        overlaySidebar.classList.add('mostrar');
        document.documentElement.classList.add('no-scroll-sidebar');
    }

    // NUEVO
    function cerrarSidebar() {
        sidebars.forEach(sidebar => sidebar.classList.remove('mostrar'));
        overlaySidebar.classList.remove('mostrar');
        document.documentElement.classList.remove('no-scroll-sidebar');
    }

    // Abre el sidebar
    botonAbrirSidebar.forEach(boton => boton.addEventListener('click', abrirSidebar));

    
    // Cierra el sidebar
    botonCerrarSidebar.forEach(boton => boton.addEventListener('click', cerrarSidebar));

    overlaySidebar.addEventListener('click', cerrarSidebar);

    
    botonCerrarSidebar.forEach(boton => boton.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') { // ' ' es la tecla de espacio
            event.preventDefault(); 
            sidebars.forEach(sidebar => sidebar.classList.remove('mostrar'));
        }
    }));

    document.querySelector("#busquedaCel").addEventListener("click", (e) => {
        e.preventDefault();
        window.location.href = "/busqueda.html";
    });
});
