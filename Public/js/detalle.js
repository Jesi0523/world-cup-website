const contenedor = document.querySelector(".mundiales");

const mundial = {
  id: 1,
  nombre: "Copa Mundial de la FIFA 2022",
  anio: 2022,
  imagenURL: "../img/png/fondo-horizontal-copa.png",
  logoURL: "../img/png/trofeo.png",
  paises: ["Qatar"],
  sedes: ["Doha", "Lusail", "Al Wakrah"],
  estadios: ["Lusail Stadium", "Al Bayt Stadium", "974 Stadium"],
  descripcion:
    "El Mundial de Qatar 2022 fue el primero en celebrarse en invierno y en Medio Oriente.",
  mascota: "La'eeb",
  cantante: "Jungkook (BTS)",
  campeon: "Argentina",
  subcampeon: "Francia",
  tercer: "Croacia",
  cuarto: "Marruecos",
  liderGoleo: "Kylian Mbappé",
  marcadorCampeon: 3,
  marcadorSubcampeon: 3,
  tiempoExtra: "Sí",
  penalesCampeon: "4",
  penalesSubcampeon: "2",
  muerteSubita: "No aplica",
};

function safeValue(valor) {
  return valor !== undefined && valor !== null && valor !== ""
    ? valor
    : "No aplica";
}

const html = `
  <div class="mundial">
    <span class="id-mundial">${safeValue(mundial.id)}</span>

    <div class="contenedor-imagenes">
      <img class="portada" src="${safeValue(BASE_PUBLIC_URL)}/img/png/fondo-horizontal-copa.png" 
         alt="imagen-mundial-${safeValue(mundial.anio)}" />

      <img src="${safeValue(BASE_PUBLIC_URL)}/img/png/trofeo.png" 
         alt="logo-mundial-${safeValue(mundial.anio)}" />
    </div>

    
    
    <div class="texto-mundial">
      <h1>${safeValue(mundial.nombre)}</h1>
      <p><strong>Año:</strong> ${safeValue(mundial.anio)}</p>
      <p><strong>Descripción:</strong> <span class="descripcion-mundial">${safeValue(
        mundial.descripcion
      )}</span></p>

      <div class="grupos-mundial">
        <div class="grupo">
          <p><strong>Países:</strong></p>
          <div class="paises-mundial">
            ${
              Array.isArray(mundial.paises) && mundial.paises.length > 0
                ? mundial.paises
                    .map(
                      (p) => `<div class="pais-mundial">${safeValue(p)}</div>`
                    )
                    .join("")
                : "<div class='pais-mundial'>No aplica</div>"
            }
          </div>
        </div>

        <div class="grupo">
          <p><strong>Sedes:</strong></p>
          <div class="sedes-mundial">
            ${
              Array.isArray(mundial.sedes) && mundial.sedes.length > 0
                ? mundial.sedes
                    .map(
                      (s) => `<div class="sede-mundial">${safeValue(s)}</div>`
                    )
                    .join("")
                : "<div class='sede-mundial'>No aplica</div>"
            }
          </div>
        </div>

        <div class="grupo">
          <p><strong>Estadios:</strong></p>
          <div class="estadios-mundial">
            ${
              Array.isArray(mundial.estadios) && mundial.estadios.length > 0
                ? mundial.estadios
                    .map(
                      (e) =>
                        `<div class="estadio-mundial">${safeValue(e)}</div>`
                    )
                    .join("")
                : "<div class='estadio-mundial'>No aplica</div>"
            }
          </div>
        </div>
      </div>

      <div class="grupos-mundial">
        <div class="grupo">
          <p><strong>Campeón:</strong> <span class="campeon-mundial">${safeValue(
            mundial.campeon
          )}</span></p>
        </div>
        <div class="grupo">
          <p><strong>Marcador:</strong> 
            <span class="marcador-campeon">${safeValue(
              mundial.marcadorCampeon
            )}</span> - 
            <span class="marcador-subcampeon">${safeValue(
              mundial.marcadorSubcampeon
            )}</span>
          </p>
        </div>
        <div class="grupo">
          <p><strong>Subcampeón:</strong> <span class="subcampeon-mundial">${safeValue(
            mundial.subcampeon
          )}</span></p>
        </div>
      </div>

      <div class="grupos-mundial">
        <div class="grupo">
          <p><strong>Tercer Lugar:</strong> <span class="tercer-mundial">${safeValue(
            mundial.tercer
          )}</span></p>
        </div>
        <div class="grupo">
          <p><strong>Cuarto Lugar:</strong> <span class="cuarto-mundial">${safeValue(
            mundial.cuarto
          )}</span></p>
        </div>
        <div class="grupo">
          <p><strong>Líder Goleo:</strong> <span class="lider-goleo-mundial">${safeValue(
            mundial.liderGoleo
          )}</span></p>
        </div>
      </div>
      
      <div class="grupos-mundial">
        <div class="grupo">
          <p><strong>Tiempo Extra:</strong> <span class="tiempo-extra">${safeValue(
            mundial.tiempoExtra
          )}</span></p>
        </div>  
        <div class="grupo">
            <p><strong>Penales:</strong> 
                <span class="penales-mundial">${
                !mundial.penalesCampeon && !mundial.penalesSubcampeon
                    ? "No aplica"
                    : `${mundial.penalesCampeon || "No aplica"} - ${
                        mundial.penalesSubcampeon || "No aplica"
                    }`
                }</span>
            </p>
        </div>
        <div class="grupo">
          <p><strong>Muerte Súbita:</strong> <span class="muerte-subita">${safeValue(
            mundial.muerteSubita
          )}</span></p>
        </div>  
      </div>

      <div class="grupos-mundial">
        <div class="grupo-extra">
          <p><strong>Mascota:</strong> <span class="mascota-mundial">${safeValue(
            mundial.mascota
          )}</span></p>
        </div>
        <div class="grupo-extra">
          <p><strong>Cantante:</strong> <span class="cantante-mundial">${safeValue(
            mundial.cantante
          )}</span></p>
        </div>
      </div>
    </div>
  </div>
`;

contenedor.innerHTML = html;
