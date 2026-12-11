/* =========================================================
   Juego · Descifrá el mensaje
   1. Textos del juego (datos)
   2. Elementos del HTML
   3. Estado de la partida
   4. Elegir un texto al azar
   5. Mostrar un texto en pantalla
   6. Elegir una palabra
   7. Tocar un hueco
   8. Titilar cuando hay un error
   9. Final y "Jugar otra vez"
   ========================================================= */


// ---------- 1. Textos del juego (array de objetos) ----------

const textos = [
  // Texto 1 · PENDIENTE: reemplazar por el texto de Felipe
  {
    oraciones: [
      {
        texto: "Primera oración de prueba del texto uno, la palabra es",
        palabra: "rojo",
        textoCifrado: "16 18 09 13 05 18 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 21 14 15 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "18 15 10 15"
      },
      {
        texto: "Segunda oración de prueba del texto uno, la palabra es",
        palabra: "verde",
        textoCifrado: "19 05 07 21 14 04 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 21 14 15 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "22 05 18 04 05"
      },
      {
        texto: "Tercera oración de prueba del texto uno, la palabra es",
        palabra: "azul",
        textoCifrado: "20 05 18 03 05 18 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 21 14 15 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "01 26 21 12"
      }
    ]
  },
  // Texto 2 · PENDIENTE: reemplazar por el texto de Felipe
  {
    oraciones: [
      {
        texto: "Primera oración de prueba del texto dos, la palabra es",
        palabra: "sol",
        textoCifrado: "16 18 09 13 05 18 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 04 15 19 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "19 15 12"
      },
      {
        texto: "Segunda oración de prueba del texto dos, la palabra es",
        palabra: "luna",
        textoCifrado: "19 05 07 21 14 04 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 04 15 19 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "12 21 14 01"
      },
      {
        texto: "Tercera oración de prueba del texto dos, la palabra es",
        palabra: "estrella",
        textoCifrado: "20 05 18 03 05 18 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 04 15 19 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "05 19 20 18 05 12 12 01"
      }
    ]
  },
  // Texto 3 · PENDIENTE: reemplazar por el texto de Felipe
  {
    oraciones: [
      {
        texto: "Primera oración de prueba del texto tres, la palabra es",
        palabra: "perro",
        textoCifrado: "16 18 09 13 05 18 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 20 18 05 19 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "16 05 18 18 15"
      },
      {
        texto: "Segunda oración de prueba del texto tres, la palabra es",
        palabra: "gato",
        textoCifrado: "19 05 07 21 14 04 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 20 18 05 19 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "07 01 20 15"
      },
      {
        texto: "Tercera oración de prueba del texto tres, la palabra es",
        palabra: "loro",
        textoCifrado: "20 05 18 03 05 18 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 20 18 05 19 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "12 15 18 15"
      }
    ]
  },
  // Texto 4 · PENDIENTE: reemplazar por el texto de Felipe
  {
    oraciones: [
      {
        texto: "Primera oración de prueba del texto cuatro, la palabra es",
        palabra: "mesa",
        textoCifrado: "16 18 09 13 05 18 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 03 21 01 20 18 15 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "13 05 19 01"
      },
      {
        texto: "Segunda oración de prueba del texto cuatro, la palabra es",
        palabra: "silla",
        textoCifrado: "19 05 07 21 14 04 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 03 21 01 20 18 15 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "19 09 12 12 01"
      },
      {
        texto: "Tercera oración de prueba del texto cuatro, la palabra es",
        palabra: "puerta",
        textoCifrado: "20 05 18 03 05 18 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 03 21 01 20 18 15 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "16 21 05 18 20 01"
      }
    ]
  },
  // Texto 5 · PENDIENTE: reemplazar por el texto de Felipe
  {
    oraciones: [
      {
        texto: "Primera oración de prueba del texto cinco, la palabra es",
        palabra: "tango",
        textoCifrado: "16 18 09 13 05 18 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 03 09 14 03 15 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "20 01 14 07 15"
      },
      {
        texto: "Segunda oración de prueba del texto cinco, la palabra es",
        palabra: "funk",
        textoCifrado: "19 05 07 21 14 04 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 03 09 14 03 15 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "06 21 14 11"
      },
      {
        texto: "Tercera oración de prueba del texto cinco, la palabra es",
        palabra: "disco",
        textoCifrado: "20 05 18 03 05 18 01 · 15 18 01 03 09 15 14 · 04 05 · 16 18 21 05 02 01 · 04 05 12 · 20 05 24 20 15 · 03 09 14 03 15 · 12 01 · 16 01 12 01 02 18 01 · 05 19",
        palabraCifrada: "04 09 19 03 15"
      }
    ]
  }
];


// ---------- 2. Elementos del HTML ----------

const numeroTexto = document.querySelector("#numero-texto");
const contadorErrores = document.querySelector("#contador-errores");
const mensajeJuego = document.querySelector("#mensaje-juego");
const textosOracion = document.querySelectorAll(".texto-oracion");
const huecos = document.querySelectorAll(".hueco");
const opciones = document.querySelectorAll(".opcion");
const cajaFinal = document.querySelector("#caja-final");
const resultado = document.querySelector("#resultado");
const botonOtraVez = document.querySelector("#boton-otra-vez");


// ---------- 3. Estado de la partida ----------

let textoActual = -1;  // posición del texto que se está jugando (-1 = ninguno todavía)
let orden = [];        // en qué orden se muestran las palabras de abajo
let elegida = -1;      // qué botón de palabra está elegido (-1 = ninguno)
let errores = 0;
let aciertos = 0;

// Los 6 órdenes posibles para mostrar las 3 palabras.
// Así la primera palabra no corresponde siempre a la primera oración.
const ordenes = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0]
];


// ---------- 4. Elegir un texto al azar ----------
// Se vuelve a sortear mientras salga el mismo texto que recién

function elegirTexto() {
  let nuevo = Math.floor(Math.random() * textos.length);
  while (nuevo === textoActual) {
    nuevo = Math.floor(Math.random() * textos.length);
  }
  return nuevo;
}


// ---------- 5. Mostrar un texto en pantalla ----------

function mostrarTexto(numero) {
  textoActual = numero;
  orden = ordenes[Math.floor(Math.random() * ordenes.length)];
  elegida = -1;
  errores = 0;
  aciertos = 0;

  const oraciones = textos[numero].oraciones;

  numeroTexto.textContent = numero + 1;
  contadorErrores.textContent = errores;
  mensajeJuego.textContent = "Tocá una palabra y después el hueco donde creés que va.";

  for (let i = 0; i < 3; i++) {
    // Oración i: en números y con su hueco visible
    textosOracion[i].textContent = oraciones[i].textoCifrado;
    textosOracion[i].classList.remove("revelada");
    huecos[i].classList.remove("d-none");

    // Botón de palabra i: muestra la palabra que indica el orden sorteado
    opciones[i].textContent = oraciones[orden[i]].palabraCifrada;
    opciones[i].disabled = false;
    opciones[i].classList.remove("opcion-elegida");
  }

  cajaFinal.classList.add("d-none");
}


// ---------- 6. Elegir una palabra ----------

function elegirPalabra(i) {
  // Se saca la marca de la palabra que estaba elegida antes
  opciones.forEach(function (opcion) {
    opcion.classList.remove("opcion-elegida");
  });
  opciones[i].classList.add("opcion-elegida");
  elegida = i;
}

for (let i = 0; i < 3; i++) {
  opciones[i].addEventListener("click", function () {
    elegirPalabra(i);
  });
}


// ---------- 7. Tocar un hueco ----------

function tocarHueco(i) {
  // Si no hay ninguna palabra elegida, solo se avisa
  if (elegida === -1) {
    mensajeJuego.textContent = "Primero tocá una palabra de abajo.";
    return;
  }

  const oracion = textos[textoActual].oraciones[i];

  if (orden[elegida] === i) {
    // Acierto: la oración se muestra en letras y la palabra queda usada
    textosOracion[i].textContent = `${oracion.texto} ${oracion.palabra}.`;
    textosOracion[i].classList.add("revelada");
    huecos[i].classList.add("d-none");
    opciones[elegida].classList.remove("opcion-elegida");
    opciones[elegida].disabled = true;
    aciertos++;
    mensajeJuego.textContent = "¡Bien! Esa oración ya está descifrada.";
  } else {
    // Error: se suma al contador y la palabra titila y vuelve a su lugar
    errores++;
    contadorErrores.textContent = errores;
    opciones[elegida].classList.remove("opcion-elegida");
    titilar(opciones[elegida]);
    mensajeJuego.textContent = "No va ahí. Elegí una palabra y probá de nuevo.";
  }

  elegida = -1;

  if (aciertos === 3) {
    mostrarFinal();
  }
}

for (let i = 0; i < 3; i++) {
  huecos[i].addEventListener("click", function () {
    tocarHueco(i);
  });
}


// ---------- 8. Titilar cuando hay un error ----------
// Prende y apaga la clase "titila" 6 veces (3 parpadeos) y después se detiene

function titilar(boton) {
  let veces = 0;
  const timer = setInterval(function () {
    boton.classList.toggle("titila");
    veces++;
    if (veces === 6) {
      clearInterval(timer);
      boton.classList.remove("titila");
    }
  }, 150);
}


// ---------- 9. Final y "Jugar otra vez" ----------

function mostrarFinal() {
  if (errores === 0) {
    resultado.textContent = "¡Lo lograste sin errores!";
  } else if (errores === 1) {
    resultado.textContent = "¡Lo lograste con 1 error!";
  } else {
    resultado.textContent = `¡Lo lograste con ${errores} errores!`;
  }
  mensajeJuego.textContent = "";
  cajaFinal.classList.remove("d-none");
}

botonOtraVez.addEventListener("click", function () {
  mostrarTexto(elegirTexto());
});

// Al abrir la página arranca un texto al azar
mostrarTexto(elegirTexto());
