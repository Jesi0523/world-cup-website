// PARA LAS NOTIFICACIONES FLOTANTES
let notificacionActiva = null;
let temporizadorCierre = null;
let contenedorNotificaciones = document.getElementById("notificaciones-ui");
let DURACION_MS = 4000;
document.addEventListener("DOMContentLoaded", () => {
    // Variables
    const inputCategoria = document.querySelector("#categoria");
    const errorCategoria = document.querySelector("#error-categoria");
    const btnCrearCategoria = document.querySelector(".btn-crear-categoria");

    const contenedorCategorias = document.querySelector("#categorias");
    const btnAnterior = document.querySelector(".btn-categorias-anterior");
    const btnSiguiente = document.querySelector(".btn-categorias-siguiente");
    const textoPaginacion = document.querySelector(".paginacion > span");

    const maxPorPagina = 6; // Máximo de categorias por página
    let paginaActual = 1;

    let categoriaSeleccionada = null;
    let categoriaEditandoMensaje = null;

    const overlay = document.getElementById("overlay");
    const mensajeEditar = document.getElementById("mensajeEditar");
    const mensajeEliminar = document.getElementById("mensajeEliminar");

    const modalExito = document.getElementById("mensajeExito");
    const mensajeExito = document.getElementById("mensajeExitoError");

    let categoriasArray = [];

    // flag para saber si se cerro el mensaje por exito o error externo
    let flagCatExt = false;

    btnCrearCategoria.addEventListener("click", async (e) => {
        e.preventDefault();

        let errores = false;
        let errorScroll = false;

        // CATEGORIA
        if (inputCategoria.value.trim() === "") {
            errorCategoria.style.display = "block";
            errores = true;
        } else if (inputCategoria.value.length > 30) {
            errorCategoria.textContent =
                "No debe sobrepasar los 30 caracteres.";
            errorCategoria.style.display = "block";
            errores = true;
        } else {
            errorCategoria.style.display = "none";
        }

        // scroll al primer error
        if (errores === true && errorScroll === false) {
            inputCategoria.scrollIntoView({
                behavior: "smooth",
                block: "center",
            }); // Desplaza hacia el campo
            errorScroll = true;
        }

        if (!errores) {
            // si esta todo bien, se envian los datos
            try {
                const response = await fetch(`${BASE_URL}/api/categoria`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" }, // Indica que se envía JSON
                    body: JSON.stringify({
                        // Transforma el objeto a json
                        nombre: inputCategoria.value,
                    }),
                });

                const respuesta = await response.json();

                // se verifica la respuesta y se lanza error si es necesario
                if (!response.ok || !respuesta.exito) throw respuesta.mensaje;

                // si todo sale bien
                modalExito.style.display = "block";
                mensajeExito.textContent = respuesta.mensaje;
                document.getElementById("overlay").style.display = "block";
                document.documentElement.classList.add("no-scroll-sidebar");
                modalExito.style.display = "flex";
                btnCrearCategoria.disabled = true;

                inputCategoria.value = "";

                mostrarMensajeUI(respuesta.mensaje, "success");
                await cargarCategoria();
                paginaActual = Math.ceil(categoriasArray.length / maxPorPagina);
                renderPagina(paginaActual);
            } catch (error) {
                console.log(error);
                modalExito.style.display = "block";
                mensajeExito.textContent = error;
                document.getElementById("overlay").style.display = "block";
                document.documentElement.classList.add("no-scroll-sidebar");
                modalExito.style.display = "flex";
            } /* finally {
                inputCategoria.value = "";
                paginaActual = Math.ceil(categoriasArray.length / maxPorPagina);
                cargarCategoria();
            } */
        }
    });

    // Funcion para crear cada categoria
    function crearCategoria(categoria) {
        return `
      <div class="categoria">
                <span class="id-categoria">${categoria.categoria_id}</span>
                <input type="text" value="${categoria.nombre}" disabled />
                <button class="btn-editar-categoria">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"
                    />
                    <path
                      d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"
                    />
                    <path d="M16 5l3 3" />
                  </svg>
                </button>
                <button class="btn-eliminar-categoria">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M4 7l16 0" />
                    <path d="M10 11l0 6" />
                    <path d="M14 11l0 6" />
                    <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                    <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                  </svg>
                </button>

                <button class="btn-cancelar-cambio">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    <path d="M10 10l4 4m0 -4l-4 4" />
                  </svg>
                </button>
                <button class="btn-confirmar-cambio">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                    <path d="M9 12l2 2l4 -4" />
                  </svg>

                </button>
              </div>
    `;
    }

    /**
     *  funcion para cargar las categorias desde la API
     */
    async function cargarCategoria() {
        try {
            const response = await fetch(`${BASE_URL}/api/categoria`);

            categoriasArray = [];
            const data = await response.json();

            if (!response.ok || !data.exito) throw data.mensaje;
            const datos = data.datos;

            mostrarMensajeUI("Categorías cargadas correctamente", "success");

            if (datos.length > 0) {
                datos.forEach((categoria) => {
                    const categoriaHtml = crearCategoria(categoria);
                    categoriasArray.push(categoriaHtml);
                    //console.log(categoriaHtml);
                });
            } else {
                categoriasArray = [];
            }
        } catch (error) {
            mostrarMensajeUI("Las categorias no se pudieron cargar", "error");
            console.log(error);
        } finally {
            renderPagina(paginaActual);
        }
    }

    /**
     * Funcion para el acomodo de las categorias en el grid
     */
    function acomodoCategorias() {
        // Logica para el acomodo de las tarjetas de las categorias
        const totalCategorias =
            contenedorCategorias.querySelectorAll(".categoria");
        const maxPorFila = 3; // máximo de publicaciones por fila

        totalCategorias.forEach((item, i) => {
            // Posicion dentro de la fila (1, 2 o 3)
            const posicionEnFila = (i % maxPorFila) + 1;

            // Numero de fila en la que esta esta publicacion
            const filaActual = Math.floor(i / maxPorFila);

            // Calcula cuantas tarjetas hay en esta fila
            const inicioFila = filaActual * maxPorFila;
            const finFila = Math.min(
                inicioFila + maxPorFila,
                totalCategorias.length
            );
            const totalEnFila = finFila - inicioFila;

            // Reset columna
            item.style.gridColumn = "span 2";

            // Solo 1 categoria en la fila → centrada (columan 3 y 4)
            if (totalEnFila === 1) {
                item.style.gridColumn = "3 / span 2";
            }
            // 2 categorias en la fila → una en columnas 2 y 3, otra en columnas 4 y 5
            if (totalEnFila === 2) {
                if (posicionEnFila === 1) {
                    item.style.gridColumn = "2 / span 2";
                }
                if (posicionEnFila === 2) {
                    item.style.gridColumn = "4 / span 2";
                }
            }

            // si son 3, se quedan normales (span 2 cada uno → 1-2, 3-4, 5-6)
        });
    }

    // Funcion para renderizar una pagina
    function renderPagina(pagina) {
        const paginacion = document.querySelector(".paginacion");

        if (categoriasArray.length === 0) {
            paginacion.classList.add("ocultar");

            // Mensaje de no hay categorias
            contenedorCategorias.innerHTML = `
                <p class="datos-vacios">
                    <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
                        <path d="M12 9v4" />
                        <path d="M12 16v.01" />
                    </svg>
                    No hay categorias registradas
                </p>`;
            if (textoPaginacion && textoPaginacion.parentElement) {
                textoPaginacion.parentElement.style.display = "none";
            }
            return;
        }

        paginacion.classList.remove("ocultar");

        const inicio = (pagina - 1) * maxPorPagina;
        const fin = inicio + maxPorPagina;
        const mostrar = categoriasArray.slice(inicio, fin);

        // Se agregan al contenedor de las categorias
        contenedorCategorias.innerHTML = mostrar.join("");

        let totalPaginas = Math.ceil(categoriasArray.length / maxPorPagina);
        textoPaginacion.textContent = `Página ${pagina} de ${totalPaginas}`;
        textoPaginacion.parentElement.style.display = "flex";

        acomodoCategorias();
    }

    // Eventos de los botones de paginacion
    if (btnAnterior) {
        btnAnterior.addEventListener("click", () => {
            if (paginaActual > 1) {
                paginaActual--;
                renderPagina(paginaActual);
            }
        });
    }

    if (btnSiguiente) {
        btnSiguiente.addEventListener("click", () => {
            const totalPaginas = Math.ceil(
                categoriasArray.length / maxPorPagina
            );
            if (paginaActual < totalPaginas) {
                paginaActual++;
                renderPagina(paginaActual);
            }
        });
    }

    // Render inicial
    //renderPagina(paginaActual);

    // Cerrar todos los mensajes
    function cerrarMensajes() {
        if (flagCatExt) {
            //overlay.style.display = "none";
            mensajeEditar.style.display = "none";
            mensajeEliminar.style.display = "none";
            //document.documentElement.classList.remove("no-scroll-sidebar");
            return;
        }
        overlay.style.display = "none";
        mensajeEditar.style.display = "none";
        mensajeEliminar.style.display = "none";

        modalExito.style.display = "none";
        document.documentElement.classList.remove("no-scroll-sidebar");
        btnCrearCategoria.disabled = false;
    }

    function regresarEstiloInput(categoria) {
        const input = categoria.querySelector("input");
        input.disabled = true;

        const todasLasTarjetas = document.querySelectorAll(".categoria");
        todasLasTarjetas.forEach((tarjeta) => {
            const btnEditar = tarjeta.querySelector(".btn-editar-categoria");
            const btnEliminar = tarjeta.querySelector(
                ".btn-eliminar-categoria"
            );

            const btnCancelar = tarjeta.querySelector(".btn-cancelar-cambio");
            const btnConfirmar = tarjeta.querySelector(".btn-confirmar-cambio");

            if (btnEditar) {
                btnEditar.disabled = false;
                btnEditar.classList.remove("deshabilitado");
                btnEditar.style.display = "block";
            }
            if (btnEliminar) {
                btnEliminar.disabled = false;
                btnEliminar.classList.remove("deshabilitado");
                btnEliminar.style.display = "block";
            }

            if (btnCancelar) {
                btnCancelar.style.display = "none";
                btnCancelar.classList.remove("editar");
            }
            if (btnConfirmar) {
                btnConfirmar.style.display = "none";
                btnConfirmar.classList.remove("editar");
            }
        });
        // ====================================================================

        // quitar estilos de la tarjeta activa
        categoria.classList.remove("editar");
        input.classList.remove("editar");
    }

    // Delegación de eventos (escucha clicks en todo el documento)
    document.addEventListener("click", async (e) => {
        // Boton editar
        if (e.target.closest(".btn-editar-categoria")) {
            const categoria = e.target.closest(".categoria");
            const input = categoria.querySelector("input");
            const todasLasTarjetas = document.querySelectorAll(".categoria");
            0;

            // Se guarda el texto original en la tarjeta
            categoria.dataset.textoOriginal = input.value;

            input.disabled = false;
            input.focus();

            // Ocultar editar y eliminar
            categoria.querySelector(".btn-editar-categoria").style.display =
                "none";
            categoria.querySelector(".btn-eliminar-categoria").style.display =
                "none";

            todasLasTarjetas.forEach((tarjeta) => {
                if (tarjeta !== categoria) {
                    const btnEditar = tarjeta.querySelector(
                        ".btn-editar-categoria"
                    );
                    const btnEliminar = tarjeta.querySelector(
                        ".btn-eliminar-categoria"
                    );

                    if (btnEditar) {
                        btnEditar.disabled = true;
                        btnEditar.classList.add("deshabilitado");
                    }
                    if (btnEliminar) {
                        btnEliminar.disabled = true;
                        btnEliminar.classList.add("deshabilitado");
                    }
                }
            });

            // Mostrar cancelar y confirmar
            categoria.querySelector(".btn-cancelar-cambio").style.display =
                "block";
            categoria.querySelector(".btn-confirmar-cambio").style.display =
                "block";

            // Estilos
            categoria.classList.add("editar");
            input.classList.add("editar");
            categoria
                .querySelector(".btn-cancelar-cambio")
                .classList.add("editar");
            categoria
                .querySelector(".btn-confirmar-cambio")
                .classList.add("editar");
        }

        // Boton cancelar cambio
        if (e.target.closest(".btn-cancelar-cambio")) {
            const categoria = e.target.closest(".categoria");
            const input = categoria.querySelector("input");

            // Se restaura el texto original desde el atributo
            input.value = categoria.dataset.textoOriginal;

            regresarEstiloInput(categoria);
        }

        // Boton confirmar cambio
        if (e.target.closest(".btn-confirmar-cambio")) {
            const categoria = e.target.closest(".categoria");
            categoriaEditandoMensaje = categoria;

            const nombre = categoria.querySelector("input").value;
            mensajeEditar.querySelector("span").textContent = nombre;

            overlay.style.display = "block";
            mensajeEditar.style.display = "flex";
            document.documentElement.classList.add("no-scroll-sidebar");
        }

        // Botones cerrar (X o Cancelar)
        if (
            e.target.closest(".cerrar-mensaje") ||
            (e.target.tagName === "BUTTON" &&
                e.target.textContent === "Cancelar")
        ) {
            flagCatExt = false;
            cerrarMensajes();

            if (categoriaEditandoMensaje) {
                const input = categoriaEditandoMensaje.querySelector("input");
                input.value = categoriaEditandoMensaje.dataset.textoOriginal;
                regresarEstiloInput(categoriaEditandoMensaje);
                categoriaEditandoMensaje = null;
            }
        }

        // Boton editar mensaje
        if (
            e.target.tagName === "BUTTON" &&
            e.target.textContent === "Editar"
        ) {
            flagCatExt = false;
            cerrarMensajes();
            const categoria = document.querySelector(".categoria.editar");
            if (categoria) {
                const categoria = categoriaEditandoMensaje;

                if (!categoria) {
                    flagCatExt = false;
                    cerrarMensajes();
                    return;
                }

                // id y nombre del input
                const id = parseInt(
                    categoria.querySelector(".id-categoria").textContent,
                    10
                );
                const nuevoNombre = categoria
                    .querySelector("input")
                    .value.trim();

                flagCatExt = false;
                cerrarMensajes();

                try {
                    const respuesta = await fetch(
                        `${BASE_URL}/api/categoria/${id}`,
                        {
                            method: "PATCH",
                            headers: {
                                // Indica que se envía JSON
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                                nombre: nuevoNombre,
                            }),
                        }
                    );

                    const data = await respuesta.json();

                    if (!respuesta.ok || !data.exito) {
                        throw data;
                    }

                    mensajeExito.textContent =
                        data.mensaje || "¡Categoría renombrada!";

                    modalExito.style.display = "flex";
                    overlay.style.display = "block";

                    categoria.dataset.textoOriginal = nuevoNombre;

                    await cargarCategoria();
                    regresarEstiloInput(categoria);
                    categoriaEditandoMensaje = null;
                    paginaActual = Math.ceil(
                        categoriasArray.length / maxPorPagina
                    );
                    renderPagina(paginaActual);
                } catch (error) {
                    console.error("Error al renombrar:", error);

                    mensajeExito.textContent =
                        (error && error.mensaje) ||
                        "No se pudo renombrar la categoría.";
                    modalExito.style.display = "flex";
                    overlay.style.display = "block";

                    categoria.querySelector("input").value =
                        categoria.dataset.textoOriginal;
                } /* finally {
                    regresarEstiloInput(categoria);
                    categoriaEditandoMensaje = null;
                } */
            }
        }

        // Boton eliminar
        if (e.target.closest(".btn-eliminar-categoria")) {
            const categoria = e.target.closest(".categoria");
            categoriaSeleccionada = categoria;

            const nombre = categoria.querySelector("input").value;
            mensajeEliminar.querySelector("span").textContent = nombre;

            overlay.style.display = "block";
            mensajeEliminar.style.display = "flex";
            document.documentElement.classList.add("no-scroll-sidebar");
        }

        // Boton eliminar mensaje
        if (
            e.target.closest(".cerrar-mensaje") ||
            (e.target.tagName === "BUTTON" &&
                e.target.textContent === "Eliminar")
        ) {
            if (categoriaSeleccionada) {
                // parseInt para asegurar que es un numero
                const id = parseInt(
                    categoriaSeleccionada.querySelector(".id-categoria")
                        .textContent,
                    10
                );

                try {
                    const respuesta = await fetch(
                        `${BASE_URL}/api/categoria/${id}`,
                        {
                            method: "DELETE",
                        }
                    );

                    const resultado = await respuesta.json();

                    if (!respuesta.ok || !resultado.exito)
                        throw new Error(
                            resultado.mensaje ||
                                "No se pudo desactivar la categoría"
                        );

                    mensajeExito.textContent =
                        resultado.mensaje || "¡Categoría desactivada!";

                    modalExito.style.display = "flex";
                    overlay.style.display = "block";
                    flagCatExt = true;

                    await cargarCategoria();
                    paginaActual = 1;
                    categoriaSeleccionada = null;
                    renderPagina(paginaActual);
                } catch (error) {
                    flagCatExt = true;

                    modalExito.style.display = "block";
                    mensajeExito.textContent =
                        error.message || "No se pudo desactivar la categoría.";
                    document.getElementById("overlay").style.display = "block";
                    document.documentElement.classList.add("no-scroll-sidebar");
                    modalExito.style.display = "flex";
                    btnCrearCategoria.disabled = true;
                }
            }

            cerrarMensajes();
        }

        // Cerrar al hacer click en el overlay
        if (e.target === overlay) {
            flagCatExt = false;
            cerrarMensajes();
        }
    });

    // Carga inicial de categorias
    cargarCategoria();
});

function mostrarMensajeUI(mensaje, tipo = "info", duracionMs = DURACION_MS) {
    if (notificacionActiva) {
        // detiene el temporizador de cierre para que no se elimine sola
        clearTimeout(temporizadorCierre);
        temporizadorCierre = null;

        // elimina inmediatamente la notificación anterior
        notificacionActiva.remove();
        notificacionActiva = null;
    }

    if (!contenedorNotificaciones) {
        console.error(
            "Contenedor de notificaciones no encontrado en el DOM (#notificaciones-ui)."
        );
        return;
    }

    const notificacion = document.createElement("div");
    notificacion.classList.add(
        "notificacion-flotante",
        "notificacion-inicial",
        `tipo-${tipo}`
    );

    notificacion.innerHTML = `
        <span class="icono">${obtenerIcono(tipo)}</span>
        <p>${mensaje}</p>
    `;

    notificacionActiva = notificacion;
    contenedorNotificaciones.appendChild(notificacion);

    // se activa la animacion de entrada
    setTimeout(() => {
        // solo se quita la clase si la notificacion sigue siendo la misma
        if (notificacionActiva === notificacion) {
            notificacion.classList.remove("notificacion-inicial");
        }
    }, 0);

    // se activa la eliminacion despues de X tiempo
    const duracionAnimacion = 300; // Duración de la animación en css
    const tiempoEliminar = duracionAnimacion + 50;

    const nuevoCierre = setTimeout(() => {
        // animacion de salida
        notificacion.classList.add("ocultando");

        setTimeout(() => {
            // eliminar del DOM
            notificacion.remove();

            // limpiar referencia si sigue siendo la misma notificacion
            if (notificacionActiva === notificacion) {
                notificacionActiva = null;
                temporizadorCierre = null;
            }
        }, tiempoEliminar);
    }, duracionMs);
    temporizadorCierre = nuevoCierre;
}

// Funcion para obtener el icono SVG según el tipo de mensaje
function obtenerIcono(tipo) {
    const svgNormalizado =
        'fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"';

    switch (tipo) {
        case "success":
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
            `;
        case "error":
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>

            `;
        case "warning":
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
            `;
        case "info":
        default:
            return `
                <svg xmlns="http://www.w3.org/2000/svg" ${svgNormalizado}>
                    <path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                </svg>

            `;
    }
}
