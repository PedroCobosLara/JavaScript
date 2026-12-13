/*
 * 12.- Crea un formulario con DNI (8 cifras y una letra), nombre y apellidos
 * (una o dos palabras cada uno), fecha de nacimiento (dd/mm/yyyy), web personal
 * (https://www.algo.tresletras), contraseña (8 a 12 caracteres) y botones de
 * restablecer y enviar. En esta versión, valida los formatos con expresiones regulares.
 * Ningún campo puede quedar vacío. Ante un error, avisa con alert y devuelve
 * el foco al primer campo incorrecto. Si todo es correcto, abre la página de éxito.
 */
let formulario = document.querySelector("form");

let campos = formulario.querySelectorAll("input");

// El signo + entre cadenas junta los fragmentos. new RegExp crea un único patrón.
// En los patrones, ^ marca el inicio del texto y $ el final; test comprueba si el valor encaja.
let patronDni = new RegExp(
    "^[0-9]{8}" + // Exactamente ocho cifras al principio.
    "[a-z]$",     // Una sola letra al final.
    "i"           // Acepta mayúsculas y minúsculas.
);

// String.raw conserva la barra de \p{L}, que representa cualquier letra Unicode.
let palabra = String.raw`\p{L}+`; // El + dentro del patrón significa «una o más».
let patronNombre = new RegExp(
    "^" + palabra +                 // Primera palabra, obligatoria.
    "(?: +" + palabra + ")?" +      // Segunda palabra con uno o más espacios delante; el grupo es opcional.
    "$",
    "u"                             // Activa la interpretación Unicode de \p{L}.
);

let patronFecha = new RegExp(
    "^[0-9]{2}/" + // Día: dos cifras y una barra.
    "[0-9]{2}/" +  // Mes: dos cifras y otra barra.
    "[0-9]{4}$"    // Año: cuatro cifras al final.
);

let patronWeb = new RegExp(
    "^https://www[.]" +       // Prefijo obligatorio. [.] representa un punto literal.
    "[a-z0-9]" +              // Primer carácter del dominio: letra o cifra.
    "(?:[a-z0-9-]*[a-z0-9])?" + // Resto opcional: admite guiones dentro, pero no al final.
    "[.][a-z]{3}$",           // Punto y extensión de exactamente tres letras.
    "i"
);

// El punto admite cualquier carácter del input; {8,12} exige entre 8 y 12.
let patronClave = /^.{8,12}$/u;

// Recibe una fecha escrita como texto y devuelve true si tiene el formato dd/mm/yyyy y existe.
function fechaValida(texto) {
    if (!patronFecha.test(texto)) {
        return false;
    }
    let partes = texto.split("/");
    // Number convierte cada fragmento de texto en un número para construir la fecha.
    let dia = Number(partes[0]);
    let mes = Number(partes[1]);
    let anio = Number(partes[2]);
    // new Date(0) crea una fecha de partida. setUTCFullYear asigna año, mes y día;
    // restamos 1 al mes porque para Date enero es el mes 0.
    let fecha = new Date(0);
    fecha.setUTCFullYear(anio, mes - 1, dia);
    // Estos tres métodos leen el año, el mes y el día resultantes. Si escribimos
    // 31/04, Date lo ajusta a 01/05: al comparar, detectamos que no existía.
    return anio > 0 && fecha.getUTCFullYear() === anio &&
        fecha.getUTCMonth() === mes - 1 && fecha.getUTCDate() === dia;
}

// Recibe el input, elige la validación según su id y devuelve un mensaje de error.
// Una cadena vacía indica que el campo es válido; aquí no se muestra ningún aviso.
function errorDelCampo(campo) {
    let texto = campo.value.trim();
    if (texto === "") {
        return "Completa este campo: " + campo.labels[0].textContent;
    }
    switch (campo.id) {
        case "dni":
            if (!patronDni.test(texto)) {
                return "El DNI debe tener ocho cifras y una letra.";
            }
            break;
        case "nombre":
        case "apellidos":
            // normalize unifica las representaciones equivalentes de letras acentuadas.
            if (!patronNombre.test(texto.normalize())) {
                return "Escribe una o dos palabras en el campo " + campo.id + ".";
            }
            break;
        case "fecha":
            if (!fechaValida(texto)) {
                return "Escribe una fecha válida con el formato dd/mm/yyyy.";
            }
            break;
        case "web":
            if (!patronWeb.test(texto)) {
                return "Usa el formato https://www.ejemplo.com, con tres letras al final.";
            }
            break;
        case "clave":
            if (!patronClave.test(campo.value)) {
                return "La contraseña debe tener entre 8 y 12 caracteres.";
            }
            break;
    }
    return "";
}

// Escribe el mensaje junto al input y marca su estado para los lectores de pantalla.
// Con un mensaje vacío también se quita la indicación visual de error.
function mostrarError(campo, mensaje) {
    document.getElementById("error-" + campo.id).textContent = mensaje;
    campo.setAttribute("aria-invalid", mensaje !== "");
}

// Al enviar, mostramos todos los errores y llevamos el foco al primero.
formulario.addEventListener("submit", function (evento) {
    let primerError;
    for (let campo of campos) {
        let error = errorDelCampo(campo);
        mostrarError(campo, error);
        if (error !== "" && !primerError) {
            primerError = campo;
        }
    }
    if (primerError) {
        evento.preventDefault();
        alert(errorDelCampo(primerError));
        primerError.focus();
    }
});

// Al editar un campo que tenía un error, actualizamos su aviso para que desaparezca al corregirlo.
formulario.addEventListener("input", function (evento) {
    let campo = evento.target;
    if (campo.getAttribute("aria-invalid") === "true") {
        mostrarError(campo, errorDelCampo(campo));
    }
});

// Al restablecer el formulario, limpiamos también los mensajes de la validación anterior.
formulario.addEventListener("reset", function () {
    for (let campo of campos) {
        mostrarError(campo, "");
    }
});
