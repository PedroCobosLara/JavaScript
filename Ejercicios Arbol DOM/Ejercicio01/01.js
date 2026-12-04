let enlace = document.getElementById("enlace");
let resultado = document.getElementById("resultado");
let btnMostrar = document.getElementById("btnMostrar");
let btnCambiar = document.getElementById("btnCambiar");

// Botón 1: muestra la URL y el texto del enlace
btnMostrar.onclick = function () {
    resultado.textContent = "URL: " + enlace.href + " | Texto: " + enlace.textContent;
};

// Botón 2: cambia la URL y el texto
btnCambiar.onclick = function () {
    enlace.href = "https://www.wikipedia.org";
    enlace.textContent = "he cambiado";
};