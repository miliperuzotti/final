/* =========================================================
   Formaciones · Formulario de inscripción
   1. Elementos del HTML
   2. Expresiones regulares
   3. Mostrar y borrar errores
   4. Validación de cada campo
   5. Corregir mientras se escribe
   6. Inscripciones guardadas (localStorage)
   7. Envío con fetch (FormSubmit)
   8. Botones "Inscribirme"
   9. Al enviar el formulario
   ========================================================= */


// ---------- 1. Elementos del HTML ----------

const formulario = document.querySelector("#form-inscripcion");
const campoNombre = document.querySelector("#nombre");
const campoEmail = document.querySelector("#email");
const campoTelefono = document.querySelector("#telefono");
const campoFormacion = document.querySelector("#formacion");
const grupoExperiencia = document.querySelector("#grupo-experiencia");
const opcionesExperiencia = document.querySelectorAll("#grupo-experiencia input");
const campoMensaje = document.querySelector("#mensaje");
const botonEnviar = document.querySelector("#boton-enviar");
const avisoEnvio = document.querySelector("#aviso-envio");
const cajaInscripciones = document.querySelector("#caja-inscripciones");
const listaInscripciones = document.querySelector("#lista-inscripciones");

// Mail que recibe las inscripciones (FormSubmit).
const destino = "fbd04573f231c0269b6509469e93f2b6";


// ---------- 2. Expresiones regulares (Clase 22) ----------

// Nombre: letras (con tildes y ñ) y espacios, entre 2 y 50 caracteres
const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÜüÑñ ]{2,50}$/;

// Email: texto, @, texto, punto y texto, sin espacios (ej: nombre@mail.com)
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Teléfono: números, espacios, + y -, entre 8 y 20 caracteres
const regexTelefono = /^[0-9 +-]{8,20}$/;


// ---------- 3. Mostrar y borrar errores ----------

// funcion q se llama en las condicionales para mostrar el error
function mostrarError(campo, idError, texto) {
  const error = document.querySelector(idError);
  error.textContent = texto;
  error.classList.remove("d-none"); //d-none hace q no se vea (B) y cuando lo saca se ve
  campo.classList.add("is-invalid"); //marca la caja y *
}

// quita el error
function borrarError(campo, idError) {
  const error = document.querySelector(idError);
  error.textContent = "";
  error.classList.add("d-none");
  campo.classList.remove("is-invalid");
}


// ---------- 4. Validación de cada campo ----------
// Cada función devuelve true si el dato está bien y false si no.
// trim() saca los espacios

function validarNombre() {
  const valor = campoNombre.value.trim();
  if (valor === "") {
    mostrarError(campoNombre, "#error-nombre", "Escribí tu nombre y apellido.");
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

// El teléfono es opcional: si está vacío, está bien
function validarTelefono() {
  const valor = campoTelefono.value.trim();
  if (valor !== "" && !regexTelefono.test(valor)) {
    mostrarError(campoTelefono, "#error-telefono", "Escribí entre 8 y 20 caracteres: números, espacios, + o -.");
    return false;
  }
  borrarError(campoTelefono, "#error-telefono");
  return true;
}

function validarFormacion() {
  if (campoFormacion.value === "") {
    mostrarError(campoFormacion, "#error-formacion", "Elegí una formación.");
    return false;
  }
  borrarError(campoFormacion, "#error-formacion");
  return true;
}

// guarda cual d las experiencias fue elegida para abajo validarla
function leerExperiencia() {
  let elegida = "";
  opcionesExperiencia.forEach(function (opcion) {
    if (opcion.checked) {
      elegida = opcion.value;
    }
  });
  return elegida;
}

function validarExperiencia() {
  if (leerExperiencia() === "") {
    mostrarError(grupoExperiencia, "#error-experiencia", "Elegí una opción.");
    return false;
  }
  borrarError(grupoExperiencia, "#error-experiencia");
  return true;
}

// valida que no tenga mas de 500c
function validarMensaje() {
  if (campoMensaje.value.trim().length > 500) {
    mostrarError(campoMensaje, "#error-mensaje", "El mensaje puede tener hasta 500 caracteres.");
    return false;
  }
  borrarError(campoMensaje, "#error-mensaje");
  return true;
}


// ---------- 5. Corregir mientras se escribe ----------

// se revisa en cada momento asi desaparece el error cuando se escribe bien

function revisarAlCorregir(campo, validar) {
  campo.addEventListener("input", function () {
    if (campo.classList.contains("is-invalid")) {
      validar();
    }
  });
}

revisarAlCorregir(campoNombre, validarNombre);
revisarAlCorregir(campoEmail, validarEmail);
revisarAlCorregir(campoTelefono, validarTelefono);
revisarAlCorregir(campoFormacion, validarFormacion);
revisarAlCorregir(grupoExperiencia, validarExperiencia);
revisarAlCorregir(campoMensaje, validarMensaje);


// ---------- 6. Inscripciones guardadas (localStorage, Clase 15) ----------

const claveGuardado = "inscripcionesReflex";

// Devuelve el array de inscripciones guardadas (vacío si todavía no hay)
function leerInscripciones() {
  const guardadas = localStorage.getItem(claveGuardado);
  if (guardadas === null) {
    return [];
  }
  return JSON.parse(guardadas);
}

// Suma una inscripción al array y lo vuelve a guardar como texto JSON
function guardarInscripcion(nombre, formacion) {
  const inscripciones = leerInscripciones();
  inscripciones.push({ nombre: nombre, formacion: formacion });
  localStorage.setItem(claveGuardado, JSON.stringify(inscripciones));
}

// Arma la lista "Tus inscripciones" con un <li> por cada inscripción 
function mostrarInscripciones() {
  const inscripciones = leerInscripciones();
  listaInscripciones.innerHTML = "";

  if (inscripciones.length === 0) {
    cajaInscripciones.classList.add("d-none");
    return;
  }

  inscripciones.forEach(function (inscripcion) {
    const item = document.createElement("li");
    item.textContent = `${inscripcion.formacion} · ${inscripcion.nombre}`;
    listaInscripciones.append(item);
  });
  cajaInscripciones.classList.remove("d-none");
}

// Al abrir la página se muestran las inscripciones que ya estaban guardadas
mostrarInscripciones();


// ---------- 7. Envío con fetch (Clase 16) ----------

// Muestra el mensaje final: tipo es "aviso-ok" (verde) o "aviso-error" (rojo)
function mostrarAviso(texto, tipo) {
  avisoEnvio.textContent = texto;
  avisoEnvio.classList.remove("d-none", "aviso-ok", "aviso-error");
  avisoEnvio.classList.add(tipo);
}

// Envía los datos a FormSubmit y devuelve true si salió bien
async function enviarInscripcion(datos) {
  const respuesta = await fetch(`https://formsubmit.co/ajax/${destino}`, {
    method: "POST",
   //doc formsumit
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


// ---------- 8. Botones "Inscribirme" ----------
// Además de bajar al formulario, dejan elegida la formación de esa tarjeta

document.querySelector("#inscribir-raw").addEventListener("click", function () {
  campoFormacion.value = "Reflex.RAW";
  borrarError(campoFormacion, "#error-formacion");
});

document.querySelector("#inscribir-anual").addEventListener("click", function () {
  campoFormacion.value = "Formación Anual";
  borrarError(campoFormacion, "#error-formacion");
});


// ---------- 9. Al enviar el formulario ----------

formulario.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  // Se validan todos los campos para mostrar todos los errores a la vez
  const nombreOk = validarNombre();
  const emailOk = validarEmail();
  const telefonoOk = validarTelefono();
  const formacionOk = validarFormacion();
  const experienciaOk = validarExperiencia();
  const mensajeOk = validarMensaje();

  if (!nombreOk || !emailOk || !telefonoOk || !formacionOk || !experienciaOk || !mensajeOk) {
    mostrarAviso("Revisá los campos marcados en rojo.", "aviso-error");
    return;
  }

  // Datos que llegan al mail (los que empiezan con _ son opciones de FormSubmit)
  const datos = {
    _subject: `Nueva inscripción a ${campoFormacion.value} · Reflex`,
    _template: "table",
    nombre: campoNombre.value.trim(),
    email: campoEmail.value.trim(),
    telefono: campoTelefono.value.trim(),
    formacion: campoFormacion.value,
    experiencia: leerExperiencia(),
    mensaje: campoMensaje.value.trim()
  };

  // Mientras se envía, el botón no se puede volver a tocar
  botonEnviar.disabled = true;
  botonEnviar.textContent = "Enviando...";

  try {
    const enviado = await enviarInscripcion(datos);

    if (enviado) {
      guardarInscripcion(datos.nombre, datos.formacion);
      mostrarInscripciones();
      mostrarAviso(`¡Listo, ${datos.nombre}! Te inscribiste en ${datos.formacion}. Te vamos a escribir a ${datos.email}.`, "aviso-ok");
      formulario.reset();
    } else {
      mostrarAviso("No pudimos enviar la inscripción. Probá de nuevo en unos minutos.", "aviso-error");
    }
  } catch (error) {
    // Entra acá si no hay conexión o el servicio no responde
    mostrarAviso("No pudimos enviar la inscripción. Revisá tu conexión a internet y probá de nuevo.", "aviso-error");
  }

  botonEnviar.disabled = false;
  botonEnviar.textContent = "Enviar inscripción";
});
