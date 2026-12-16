/*
 * 3.- Crea un formulario con varios checkbox (pej, aficiones), un textarea y un botón.
 * Implementa un programa que, tras pulsar el botón se muestre dentro del textarea todas
 * las opciones marcadas.
 *
 * b) Mejora el apartado anterior quitando el botón. Ahora cada vez que se marque un
 * checkbox, se añadirá al contenido del textarea. Si se desmarca, hay que quitarlo.
 */

let formularioConBoton = document.getElementById("con-boton");
let formularioAutomatico = document.getElementById("automatico");

// Recibe uno de los dos formularios y escribe sus aficiones marcadas en su propio textarea.
function mostrarAficiones(formulario) {
    // querySelectorAll devuelve todas las coincidencias; :checked selecciona solo las casillas marcadas.
    let marcadas = formulario.querySelectorAll("input:checked");
    let texto = "";

    for (let i = 0; i < marcadas.length; i++) {
        if (i > 0) {
            texto += "\n";
        }
        texto += marcadas[i].value;
    }

    // querySelector devuelve la primera coincidencia dentro del formulario recibido.
    formulario.querySelector("textarea").value = texto;
}

// Al enviar el formulario con el botón, evitamos que se recargue la página y mostramos las aficiones marcadas.
formularioConBoton.addEventListener("submit", function (evento) {
    // preventDefault cancela el envío normal para que el resultado siga visible en la página.
    evento.preventDefault();
    mostrarAficiones(formularioConBoton);
});

// Al marcar o desmarcar una casilla, actualizamos la lista de aficiones sin pulsar ningún botón.
formularioAutomatico.addEventListener("change", function () {
    mostrarAficiones(formularioAutomatico);
});
