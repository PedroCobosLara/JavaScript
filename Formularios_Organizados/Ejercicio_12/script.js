/*
 * 12.- Crea un formulario con DNI (8 cifras y una letra), nombre y apellidos
 * (una o dos palabras cada uno), fecha de nacimiento (dd/mm/yyyy), web personal
 * (https://www.algo.tresletras), contraseña (8 a 12 caracteres) y botones de
 * restablecer y enviar. En esta versión, valida los formatos con métodos de
 * cadena, sin expresiones regulares. Ningún campo puede quedar vacío. Ante un
 * error, avisa con alert y devuelve el foco al primer campo incorrecto. Si todo
 * es correcto, abre la página de éxito.
 */
let formulario = document.querySelector("form");

let campos = formulario.querySelectorAll("input");

// Devuelve true si el carácter recibido es una cifra del 0 al 9.
function esNumero(caracter) {
    return caracter >= "0" && caracter <= "9";
}

// Devuelve true si el carácter recibido es una letra de la A a la Z.
function esLetra(caracter) {
    return (caracter >= "A" && caracter <= "Z") ||
        (caracter >= "a" && caracter <= "z");
}

// Comprueba que el DNI tiene ocho cifras seguidas de una letra.
function formatoDniValido(texto) {
    if (texto.length !== 9) {
        return false;
    }
    for (let i = 0; i < 8; i++) {
        if (!esNumero(texto.charAt(i))) {
            return false;
        }
    }
    return esLetra(texto.charAt(8));
}

// Separa el texto por espacios y descarta los fragmentos vacíos.
function palabrasDe(texto) {
    let partes = texto.split(" ");
    let palabras = [];
    for (let i = 0; i < partes.length; i++) {
        if (partes[i] !== "") {
            palabras.push(partes[i]);
        }
    }
    return palabras;
}

// Comprueba que la fecha existe de verdad, sin usar el objeto Date.
function fechaValida(texto) {
    if (texto.length !== 10) {
        return false;
    }
    if (texto.charAt(2) !== "/" || texto.charAt(5) !== "/") {
        return false;
    }
    for (let i = 0; i < texto.length; i++) {
        if (i !== 2 && i !== 5 && !esNumero(texto.charAt(i))) {
            return false;
        }
    }

    let dia = Number(texto.substring(0, 2));
    let mes = Number(texto.substring(3, 5));
    let anio = Number(texto.substring(6, 10));

    if (anio < 1 || mes < 1 || mes > 12 || dia < 1) {
        return false;
    }

    // Días que tiene cada mes; febrero cambia a 29 en los años bisiestos.
    let diasPorMes = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (anio % 4 === 0 && (anio % 100 !== 0 || anio % 400 === 0)) {
        diasPorMes[1] = 29;
    }

    return dia <= diasPorMes[mes - 1];
}

// Comprueba el formato https://www.dominio.tresletras.
function webValida(texto) {
    if (!texto.startsWith("https://www.")) {
        return false;
    }

    let resto = texto.substring(12);
    let partes = resto.split(".");
    if (partes.length !== 2) {
        return false;
    }

    let dominio = partes[0];
    let extension = partes[1];
    if (dominio.length === 0 || extension.length !== 3) {
        return false;
    }
    if (dominio.charAt(0) === "-" ||
        dominio.charAt(dominio.length - 1) === "-") {
        return false;
    }

    for (let i = 0; i < dominio.length; i++) {
        let caracter = dominio.charAt(i);
        if (!esLetra(caracter) && !esNumero(caracter) && caracter !== "-") {
            return false;
        }
    }

    for (let i = 0; i < extension.length; i++) {
        if (!esLetra(extension.charAt(i))) {
            return false;
        }
    }

    return true;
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
            if (!formatoDniValido(texto)) {
                return "El DNI debe tener ocho cifras y una letra.";
            }
            break;
        case "nombre":
        case "apellidos": {
            let palabras = palabrasDe(texto);
            if (palabras.length !== 1 && palabras.length !== 2) {
                return "Escribe una o dos palabras en el campo " + campo.id + ".";
            }
            break;
        }
        case "fecha":
            if (!fechaValida(texto)) {
                return "Escribe una fecha válida con el formato dd/mm/yyyy.";
            }
            break;
        case "web":
            if (!webValida(texto)) {
                return "Usa el formato https://www.ejemplo.com, con tres letras al final.";
            }
            break;
        case "clave":
            if (campo.value.length < 8 || campo.value.length > 12) {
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
