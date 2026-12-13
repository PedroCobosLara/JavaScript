/*
 * 5.- Haciendo uso del formulario HTML del enunciado, crea un script que realice
 * lo siguiente:
 * a) El botón BORRAR debe habilitarse cuando ambos campos de texto tengan
 * contenido. En el momento que alguno de ellos no tenga contenido, el botón debe
 * volver a deshabilitarse.
 * b) Al pulsar el botón BORRAR, pide confirmación al usuario haciendo uso de
 * confirm. Si el usuario acepta, se debe vaciar el contenido de los campos de
 * texto. Si no acepta, no se debe alterar el contenido de los campos de texto.
 */

let formulario = document.forms["formulario3"];
let nombre = document.getElementById("nombre");
let profesion = formulario.elements["job"];
let botonBorrar = formulario.querySelector("input[type='button']");

// Activa Borrar solo si ambos campos tienen contenido. trim devuelve el texto sin
// los espacios de los extremos, sin modificar lo que el usuario ha escrito.
function actualizarBoton() {
    botonBorrar.disabled = nombre.value.trim() === "" || profesion.value.trim() === "";
}

// Al escribir, pegar o quitar texto en cualquiera de los campos, comprobamos si se puede borrar.
formulario.addEventListener("input", actualizarBoton);

// Al pulsar Borrar, pedimos confirmación. Solo si se acepta vaciamos los campos y desactivamos el botón.
botonBorrar.addEventListener("click", function () {
    // confirm devuelve true al aceptar y false al cancelar.
    if (window.confirm("¿Quieres borrar el nombre y la profesión?")) {
        nombre.value = "";
        profesion.value = "";
        actualizarBoton();
        // focus sitúa el cursor en Nombre para volver a escribir.
        nombre.focus();
    }
});

actualizarBoton();
