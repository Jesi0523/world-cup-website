function inicializarEventosSidebar() {
    const botonAbrirSidebar = document.querySelectorAll(".menu-hamburguesa");
    const botonCerrarSidebar = document.querySelectorAll(".cerrar-sidebar");
    const sidebars = document.querySelectorAll(".sidebar");
    const overlaySidebar = document.getElementById("overlay-sidebar");

    if (!overlaySidebar) return;

    function abrirSidebar() {
        sidebars.forEach((sidebar) => sidebar.classList.add("mostrar"));
        overlaySidebar.classList.add("mostrar");
        document.documentElement.classList.add("no-scroll-sidebar");
    }

    function cerrarSidebar() {
        sidebars.forEach((sidebar) => sidebar.classList.remove("mostrar"));
        overlaySidebar.classList.remove("mostrar");
        document.documentElement.classList.remove("no-scroll-sidebar");
    }

    botonAbrirSidebar.forEach((boton) =>
        boton.addEventListener("click", abrirSidebar)
    );

    botonCerrarSidebar.forEach((boton) =>
        boton.addEventListener("click", cerrarSidebar)
    );
    overlaySidebar.addEventListener("click", cerrarSidebar);

    const busquedaCel = document.querySelector("#busquedaCel");
    if (busquedaCel) {
        busquedaCel.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = `${BASE_URL}/busqueda`;
        });
    }
}
