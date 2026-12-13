/*
 * 2.- Crea un formulario con dos campos de texto. El segundo campo de texto debe estar
 * colocado en modo de solo lectura.
 * Desarrolla un programa que, conforme se vaya escribiendo en el primer campo, se va a
 * ir copiando ese contenido en el segundo campo. Nota: busca el evento adecuado para este
 * ejercicio.
 */

let origen = document.getElementById("origen");
let destino = document.getElementById("destino");

// Lee el valor actual de origen y actualiza destino. Si borras el texto, también copia el vacío.
function copiarTexto() {
    destino.value = origen.value;
}

// El evento "input" se dispara al escribir, pegar o borrar texto en el campo de origen.
origen.addEventListener("input", copiarTexto);
