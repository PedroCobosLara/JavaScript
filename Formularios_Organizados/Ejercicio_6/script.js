/*
 * 6.- Crea un formulario con dos campos de texto y un botón COMPROBAR.
 * Muestra con alert si las palabras tienen las mismas letras, repetidas el mismo
 * número de veces, pero en distinto orden. Dos campos vacíos no son anagramas.
 */
let formulario = document.querySelector("form");
let primera = document.getElementById("primera");
let segunda = document.getElementById("segunda");

// Recibe dos palabras y devuelve true si tienen las mismas letras, repetidas
// el mismo número de veces, pero en distinto orden. No modifica los inputs.
function sonAnagramas(a, b) {
    if (a === b || a.length !== b.length) {
        return false;
    }

    // Tachamos una aparición en la segunda palabra por cada letra de la primera.
    for (let letra of a) {
        // indexOf devuelve la posición de la primera aparición, o -1 si la letra ya no está.
        let posicion = b.indexOf(letra);
        if (posicion === -1) {
            return false;
        }
        // Con slice unimos el texto anterior y el posterior a esa letra para quitarla una sola vez.
        b = b.slice(0, posicion) + b.slice(posicion + letra.length);
    }
    return true;
}

// Al enviar, comparamos las palabras sin distinguir mayúsculas y mostramos el resultado.
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    // trim quita espacios exteriores; normalize unifica representaciones equivalentes
    // de letras acentuadas y toLowerCase pasa a minúsculas sin quitar las tildes.
    let a = primera.value.trim().normalize().toLowerCase();
    let b = segunda.value.trim().normalize().toLowerCase();
    if (sonAnagramas(a, b)) {
        alert("Son anagramas.");
    } else {
        alert("No son anagramas.");
    }
});
