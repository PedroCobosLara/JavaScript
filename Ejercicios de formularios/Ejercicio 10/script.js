/*
 * 10.- Crea un campo de DNI (nueve dígitos y una letra) y otro elemento para
 * poder cambiar el foco. Cuando el DNI pierda el foco, valida su formato y
 * comprueba que la letra corresponde al resto de dividir el número entre 23.
 */
let dni = document.getElementById("dni");
let resultado = document.querySelector("[role='status']");
let letras = "TRWAGMYFPDXBNJZSQVHLCKE";

// Comprueba que el texto tiene nueve cifras seguidas de una letra.
function formatoDniValido(valor) {
    if (valor.length !== 10) {
        return false;
    }
    for (let i = 0; i < 9; i++) {
        let caracter = valor.charAt(i);
        if (caracter < "0" || caracter > "9") {
            return false;
        }
    }
    let ultimo = valor.charAt(9);
    if (ultimo < "A" || ultimo > "Z") {
        return false;
    }
    return true;
}

// Al salir del campo, comprobamos primero el formato y después la letra de control.
dni.addEventListener("blur", function () {
    // toUpperCase pasa la letra a mayúscula para aceptar también un DNI escrito en minúsculas.
    let valor = dni.value.toUpperCase();
    if (!formatoDniValido(valor)) {
        resultado.textContent = "Escribe nueve cifras seguidas de una letra.";
    } else {
        // substring extrae las nueve cifras y Number las convierte en un número.
        // El resto (% 23) indica la posición de la letra correcta en la tabla.
        let numero = Number(valor.substring(0, 9));
        if (valor.charAt(9) === letras.charAt(numero % 23)) {
            resultado.textContent = "El DNI es correcto.";
        } else {
            resultado.textContent = "La letra de control no es correcta.";
        }
    }
});
