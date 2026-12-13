/*
 * 7.- Crea un formulario con casillas de países y una lista desplegable vacía.
 * Al marcar una casilla, añade el país a la lista; al desmarcarla, elimínalo.
 */
let casillas = document.querySelectorAll("fieldset input[type='checkbox']");
let lista = document.getElementById("paises");

for (let casilla of casillas) {
    // Cuando cambia esta casilla, añadimos o quitamos únicamente su país.
    casilla.addEventListener("change", function () {
        if (casilla.checked) {
            // new Option crea la opción (texto visible, valor); add la incorpora al desplegable.
            lista.add(new Option(casilla.value, casilla.value));
        } else {
            for (let opcion of lista.options) {
                if (opcion.value === casilla.value) {
                    // remove elimina del desplegable la opción que coincide con la casilla.
                    opcion.remove();
                    break;
                }
            }
        }
    });
}
