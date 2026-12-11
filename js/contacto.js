/* =========================================================
   Contacto · Formulario de consultas
   Es el mismo esquema que js/formaciones.js, con otros campos.
   1. Elementos del HTML
   2. Expresiones regulares
   3. Mostrar y borrar errores
   4. Validación de cada campo
   5. Corregir mientras se escribe
   6. Envío con fetch (FormSubmit)
   7. Al enviar el formulario
   ========================================================= */


// ---------- 1. Elementos del HTML ----------

const formulario = document.querySelector("#form-contacto");
const campoNombre = document.querySelector("#nombre");
const campoEmail = document.querySelector("#email");
const campoAsunto = document.querySelector("#asunto");
const campoMensaje = document.querySelector("#mensaje");
const botonEnviar = document.querySelector("#boton-enviar");
const avisoEnvio = document.querySelector("#aviso-envio");

// Mail que recibe las consultas (FormSubmit).
const destino = "fbd04573f231c0269b6509469e93f2b6";


// ---------- 2. Expresiones regulares ----------

// Nombre: letras (con tildes y ñ) y espacios, entre 2 y 50 caracteres
const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ ]{2,50}$/;

// Email: texto, @, texto, punto y texto, sin espacios (ej: nombre@mail.com)
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// ---------- 3. Mostrar y borrar errores ----------

function mostrarError(campo, idError, texto) {
  const error = document.querySelector(idError);
  error.textContent = texto;
  error.classList.remove("d-none");
  campo.classList.add("is-invalid");
}

function borrarError(campo, idError) {
  const error = document.querySelector(idError);
  error.textContent = "";
  error.classList.add("d-none");
  campo.classList.remove("is-invalid");
}


// ---------- 4. Validación de cada campo ----------
// Cada función devuelve true si el dato está bien y false si no.

function validarNombre() {
  const valor = campoNombre.value.trim();
  if (valor === "") {
    mostrarError(campoNombre, "#error-nombre", "Escribí tu nombre.");
    return false;
  }
  if (!regexNombre.test(valor)) {
    mostrarError(campoNombre, "#error-nombre", "Usá solo letras y espacios (entre 2 y 50).");
    return false;
  }
  borrarError(campoNombre, "#error-nombre");
  return true;
}

function validarEmail() {
  const valor = campoEmail.value.trim();
  if (valor === "") {
    mostrarError(campoEmail, "#error-email", "Escribí tu email.");
    return false;
  }
  if (!regexEmail.test(valor)) {
    mostrarError(campoEmail, "#error-email", "Revisá el email, por ejemplo: nombre@mail.com");
    return false;
  }
  borrarError(campoEmail, "#error-email");
  return true;
}

function validarAsunto() {
  if (campoAsunto.value === "") {
    mostrarError(campoAsunto, "#error-asunto", "Elegí un asunto.");
    return false;
  }
  borrarError(campoAsunto, "#error-asunto");
  return true;
}

// El mensaje es obligatorio: entre 10 y 500 caracteres
function validarMensaje() {
  const valor = campoMensaje.value.trim();
  if (valor === "") {
    mostrarError(campoMensaje, "#error-mensaje", "Escribí tu mensaje.");
    return false;
  }
  if (valor.length < 10) {
    mostrarError(campoMensaje, "#error-mensaje", "Escribí al menos 10 caracteres.");
    return false;
  }
  if (valor.length > 500) {
    mostrarError(campoMensaje, "#error-mensaje", "El mensaje puede tener hasta 500 caracteres.");
    return false;
  }
  borrarError(campoMensaje, "#error-mensaje");
  return true;
}


// ---------- 5. Corregir mientras se escribe ----------
// Si el campo tiene error, se vuelve a revisar con cada cambio

function revisarAlCorregir(campo, validar) {
  campo.addEventListener("input", function () {
    if (campo.classList.contains("is-invalid")) {
      validar();
    }
  });
}

revisarAlCorregir(campoNombre, validarNombre);
revisarAlCorregir(campoEmail, validarEmail);
revisarAlCorregir(campoAsunto, validarAsunto);
revisarAlCorregir(campoMensaje, validarMensaje);


// ---------- 6. Envío con fetch (Clase 16) ----------

// Muestra el mensaje final: tipo es "aviso-ok" (verde) o "aviso-error" (rojo)
function mostrarAviso(texto, tipo) {
  avisoEnvio.textContent = texto;
  avisoEnvio.classList.remove("d-none", "aviso-ok", "aviso-error");
  avisoEnvio.classList.add(tipo);
}

// Envía los datos a FormSubmit y devuelve true si salió bien
async function enviarMensaje(datos) {
  const respuesta = await fetch(`https://formsubmit.co/ajax/${destino}`, {
    method: "POST",
    // headers: los pide la documentación de FormSubmit
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify(datos)
  });
  const resultado = await respuesta.json();

  // Para ver en la consola qué respondió FormSubmit DESPUES BORRARLO
  console.log(resultado);

  // FormSubmit responde success con el texto "true" cuando el envío salió bien
  return respuesta.ok && resultado.success === "true";
}


// ---------- 7. Al enviar el formulario ----------

formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  // Se validan todos los campos para mostrar todos los errores a la vez
  const nombreOk = validarNombre();
  const emailOk = validarEmail();
  const asuntoOk = validarAsunto();
  const mensajeOk = validarMensaje();

  if (!nombreOk || !emailOk || !asuntoOk || !mensajeOk) {
    mostrarAviso("Revisá los campos marcados en rojo.", "aviso-error");
    return;
  }

  // Datos que llegan al mail (los que empiezan con _ son opciones de FormSubmit)
  const datos = {
    _subject: `Nueva consulta: ${campoAsunto.value} · Reflex`,
    _template: "table",
    nombre: campoNombre.value.trim(),
    email: campoEmail.value.trim(),
    asunto: campoAsunto.value,
    mensaje: campoMensaje.value.trim()
  };

  // Mientras se envía, el botón no se puede volver a tocar
  botonEnviar.disabled = true;
  botonEnviar.textContent = "Enviando...";

  try {
    const enviado = await enviarMensaje(datos);

    if (enviado) {
      mostrarAviso(`¡Gracias, ${datos.nombre}! Tu mensaje fue enviado. Te vamos a responder a ${datos.email}.`, "aviso-ok");
      formulario.reset();
    } else {
      mostrarAviso("No pudimos enviar tu mensaje. Probá de nuevo en unos minutos.", "aviso-error");
    }
  } catch (error) {
    // Entra acá si no hay conexión o el servicio no responde
    mostrarAviso("No pudimos enviar tu mensaje. Revisá tu conexión a internet y probá de nuevo.", "aviso-error");
  }

  botonEnviar.disabled = false;
  botonEnviar.textContent = "Enviar mensaje";
});
