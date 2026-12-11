/* =========================================================
   Contenido · Galería
   1. Vista en pantalla completa con VenoBox (librería, Clase 19)
   2. Filtros: Todo / Fotos / Videos
   ========================================================= */


// ---------- 1. VenoBox ----------
// La librería busca los links con la clase "venobox" y, al tocarlos,
// muestra la foto o el video en pantalla completa con flechas y contador.

new VenoBox({
  selector: ".venobox",
  numeration: true,                         // muestra "3 / 7" arriba
  infinigall: true,                         // después de la última pieza vuelve a la primera
  autoplay: true,                           // los videos arrancan solos al abrirse
  fitView: true,                            // las fotos entran enteras en la pantalla
  titlePosition: "bottom",                  // el título va abajo
  overlayColor: "rgba(10, 10, 31, 0.95)",   // fondo negro noche (#0A0A1F) casi opaco
  toolsColor: "#F2F2F0"                     // flechas, cruz y contador en blanco hueso
});


// ---------- 2. Filtros ----------

const piezas = document.querySelectorAll(".pieza");
const botonTodo = document.querySelector("#filtro-todo");
const botonFoto = document.querySelector("#filtro-foto");
const botonVideo = document.querySelector("#filtro-video");

// Muestra las piezas del tipo elegido ("foto", "video" o "todo") y oculta las demás
function filtrar(tipo, botonElegido) {
  piezas.forEach(function (pieza) {
    if (tipo === "todo" || pieza.classList.contains(tipo)) {
      pieza.classList.remove("d-none");
    } else {
      pieza.classList.add("d-none");
    }
  });

  // Marca solo el botón que se tocó
  botonTodo.classList.remove("filtro-activo");
  botonFoto.classList.remove("filtro-activo");
  botonVideo.classList.remove("filtro-activo");
  botonElegido.classList.add("filtro-activo");
}

botonTodo.addEventListener("click", function () {
  filtrar("todo", this);
});

botonFoto.addEventListener("click", function () {
  filtrar("foto", this);
});

botonVideo.addEventListener("click", function () {
  filtrar("video", this);
});
