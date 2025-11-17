// <------ Variables ------>
const inputTitulo = document.querySelector("#titulo");
const errorTitulo = document.querySelector("#error-titulo");

const inputMundial = document.querySelector("#mundial");
const errorMundial = document.querySelector("#error-mundial");

const inputSeleccion = document.querySelector("#seleccion");
const errorSeleccion = document.querySelector("#error-seleccion");

const pCategoria = document.querySelector("#pCategoria");
const categorias = document.querySelectorAll('input[name="categoria[]"]');
const errorCategoria = document.querySelector("#error-categoria");

const inputDescripcion = document.querySelector("#descripcion");
const errorDescripcion = document.querySelector("#error-descripcion");

const inputMultimedia = document.getElementById("multimedia");
const btnCargar = document.getElementById("btn-cargar-multimedia");
const espacioMultimedia = document.getElementById("espacio-multimedia");
const paginacion = document.querySelector(".paginacion");
const btnAnterior = document.querySelector(".btn-multimedia-anterior");
const btnSiguiente = document.querySelector(".btn-multimedia-siguiente");
const pagina = document.querySelector("#pagina");
let archivos = []; // Se guardan los archivos multimedia
let indiceActual = 0; // Para la paginacion

const botonRegistrar = document.querySelector(".btn-publicar");

// <------ MULTIMEDIA ------>

btnCargar.addEventListener("click", (e) => {
    e.preventDefault();
    inputMultimedia.click();
});

inputMultimedia.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Valida que solo sean imagenes o videos
    const esImagen = file.type.startsWith("image/");
    const esVideo = file.type.startsWith("video/");

    if (!esImagen && !esVideo) {
        alert("Solo se permiten imágenes o videos.");
        inputMultimedia.value = "";
        return;
    }

    // Valida que sean maximo 3 archivos
    if (archivos.length >= 3) {
        alert("Solo puedes cargar un máximo de 3 archivos multimedia.");
        inputMultimedia.value = "";
        return;
    }

    archivos.push(file);
    indiceActual = archivos.length - 1;
    mostrarMultimedia();

    inputMultimedia.value = "";
});

function mostrarMultimedia() {
    if (archivos.length === 0) {
        espacioMultimedia.innerHTML = "<p>No hay archivos cargados</p>";
        pagina.textContent = "0";
        paginacion.style.display = "none";
        return;
    }

    const file = archivos[indiceActual];
    const url = URL.createObjectURL(file);

    let contenido = "";

    if (file.type.startsWith("image/")) {
        contenido = `
      <img src="${url}" alt="imagen">
    `;
    } else if (file.type.startsWith("video/")) {
        contenido = `
      <video controls>
        <source src="${url}" type="${file.type}">
      </video>`;
    }

    // Boton eliminar multimedia
    contenido += `
    <button class="btn-eliminar">
      Eliminar
    </button>
  `;

    espacioMultimedia.innerHTML = contenido;

    // Actualiza la paginacion
    pagina.textContent = `${indiceActual + 1} / ${archivos.length}`;
    document.querySelector(".paginacion").style.display = "flex";

    // Elimina el archivo actual
    document.querySelector(".btn-eliminar").addEventListener("click", () => {
        archivos.splice(indiceActual, 1);

        if (indiceActual >= archivos.length) {
            indiceActual = archivos.length - 1;
        }

        mostrarMultimedia();
    });
}

btnAnterior.addEventListener("click", (e) => {
    e.preventDefault();
    if (archivos.length > 0) {
        indiceActual = (indiceActual - 1 + archivos.length) % archivos.length;
        mostrarMultimedia();
    }
});

btnSiguiente.addEventListener("click", (e) => {
    e.preventDefault();
    if (archivos.length > 0) {
        indiceActual = (indiceActual + 1) % archivos.length;
        mostrarMultimedia();
    }
});

// <------ PUBLICAR ------>

botonRegistrar.addEventListener("click", async (e) => {
    e.preventDefault();

    let errores = false;
    let errorScroll = false;

    let categoriaSeleccionada = false;

    // TITULO
    if (inputTitulo.value.trim() === "") {
        errorTitulo.textContent = "Debe llenar este campo.";
        errorTitulo.style.display = "block";
        errores = true;
    } else if (inputTitulo.value.trim().length > 250) {
        errorTitulo.textContent = "No debe sobrepasar los 250 caracteres.";
        errorTitulo.style.display = "block";
        errores = true;
    } else {
        errorTitulo.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputTitulo.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // MUNDIAL
    if (!inputMundial.value) {
        errorMundial.style.display = "block";
        errores = true;
    } else {
        errorMundial.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputMundial.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // SELECCION
    if (!inputSeleccion.value) {
        errorSeleccion.style.display = "block";
        errores = true;
    } else {
        errorSeleccion.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputSeleccion.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // CATEGORIA
    categorias.forEach((checkbox) => {
        if (checkbox.checked) {
            categoriaSeleccionada = true;
        }
    });

    if (!categoriaSeleccionada) {
        errorCategoria.style.display = "block";
        errores = true;
    } else {
        errorCategoria.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        pCategoria.scrollIntoView({ behavior: "smooth", block: "center" }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // DESCRIPCION
    if (inputDescripcion.value.trim() === "") {
        errorDescripcion.textContent = "Debe llenar este campo.";
        errorDescripcion.style.display = "block";
        errores = true;
    } else if (inputDescripcion.value.trim().length > 1500) {
        errorDescripcion.textContent = "No debe sobrepasar los 1,500 caracteres.";
        errorDescripcion.style.display = "block";
        errores = true;
    } else {
        errorDescripcion.style.display = "none";
    }

    if (errores === true && errorScroll === false) {
        inputDescripcion.scrollIntoView({
            behavior: "smooth",
            block: "center",
        }); // Desplaza hacia el campo
        errorScroll = true;
    }

    // MULTIMEDIA
    if (archivos.length === 0) {
        espacioMultimedia.innerHTML = `
    <p>Debe cargar al menos una imagen o un video.</p>
    `;
        errores = true;

        if (errorScroll === false) {
            espacioMultimedia.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
            errorScroll = true;
        }
    }

    // SI SE CUMPLE TODO
    if (!errores) {
        botonRegistrar.disabled = true;
        botonRegistrar.textContent = "Publicando...";

        try {
            const formData = new FormData();

            formData.append("titulo", inputTitulo.value.trim());
            formData.append("mundial", inputMundial.value);
            formData.append("seleccion", inputSeleccion.value);
            formData.append("descripcion", inputDescripcion.value.trim());

            categorias.forEach((checkbox) => {
                if (checkbox.checked) {
                    formData.append("categoria[]", checkbox.value);
                }
            });

            archivos.forEach((file) => {
                formData.append("multimedia[]", file, file.name);
            });

            const response = await fetch(`${BASE_URL}/api/publicacion/crear-publicacion`, {
                method: "POST",
                body: formData,
            });

            const data = await response.json();

            if (!response.ok || !data.exito) {
                throw data; 
            }

            document.getElementById("overlay").style.display = "block";
            document.documentElement.classList.add("no-scroll-sidebar");
            document.getElementById("mensajeExito").style.display = "flex";
        } catch (error) {
            console.error("Error al crear la publicación:", error);
            alert(
                error.mensaje ||
                    "No se pudo crear la publicación. Intenta de nuevo."
            );
        } finally {
            botonRegistrar.disabled = false;
            botonRegistrar.textContent = "Publicar";
        }
    }
});

// Si se le da click al overlay oculta el mensaje
document.getElementById("overlay").addEventListener("click", () => {
    document.getElementById("overlay").style.display = "none";
    document.getElementById("mensajeExito").style.display = "none";
    document.documentElement.classList.remove("no-scroll-sidebar");
    window.location.href = `${BASE_URL}/perfil`;
});
