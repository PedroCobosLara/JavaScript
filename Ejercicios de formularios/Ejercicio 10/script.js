/*
 * 10.- Crea un campo de DNI (nueve dígitos y una letra) y otro elemento para
 * poder cambiar el foco. Cuando el DNI pierda el foco, valida su formato y
 * comprueba que la letra corresponde al resto de dividir el número entre 23.
 */
let dni = document.getElementById("dni");
let resultado = document.querySelector("[role='status']");
let letras = "TRWAGMYFPDXBNJZSQVHLCKE";

// new RegExp une estos fragmentos en un patrón para el DNI completo.
let patronDni = new RegExp(
    "^[0-9]{9}" + // Al inicio (^) tienen que aparecer exactamente nueve cifras.
    "[A-Z]$"      // Después va una letra mayúscula y termina el texto ($).
);

// Al salir del campo, comprobamos primero el formato y después la letra de control.
dni.addEventListener("blur", function () {
    // toUpperCase pasa la letra a mayúscula para aceptar también un DNI escrito en minúsculas.
    let valor = dni.value.toUpperCase();
    // test devuelve true si se cumple el patrón; el signo ! hace que entremos aquí si falla.
    if (!patronDni.test(valor)) {
        resultado.textContent = "Escribe nueve cifras seguidas de una letra.";
    } else {
        // slice extrae las nueve cifras y Number las convierte en un número.
        // El resto (% 23) indica la posición de la letra correcta en la tabla.
        let numero = Number(valor.slice(0, 9));
        if (valor[9] === letras[numero % 23]) {
            resultado.textContent = "El DNI es correcto.";
        } else {
            resultado.textContent = "La letra de control no es correcta.";
        }
    }
});
