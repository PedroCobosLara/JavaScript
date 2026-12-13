/*
 * 1.- Crea un formulario con dos campos de texto y un botón llamado copiar. El segundo
 * campo de texto debe estar colocado en modo de solo lectura.
 * Desarrolla un programa que, cuando se pulse el botón copiar, copie todo el contenido
 * del primer campo de texto en el segundo.
 */

// getElementById busca cada control por el id que tiene en el HTML.
let origen = document.getElementById("origen");
let destino = document.getElementById("destino");
let boton = document.getElementById("copiar");

// No recibe parámetros: lee el texto del primer input y lo escribe en el segundo.
// Usamos value porque es la propiedad que contiene el texto actual de un input.
function copiarTexto() {
    destino.value = origen.value;
}

// Pasamos copiarTexto sin paréntesis para que se ejecute en cada clic.
boton.addEventListener("click", copiarTexto);
