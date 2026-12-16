/*
 * 9.- Coloca un div del ancho de la pantalla y de 200 px de altura.
 * Permite cambiar su color de fondo usando botones de radio o una lista
 * desplegable, con al menos tres colores en cada caso.
 */
let muestra = document.getElementById("muestra");
let formulario = document.querySelector("form");
let paleta = formulario.querySelector("select");
let radios = formulario.elements["color"];

// Al elegir un color en cualquiera de los dos controles, pintamos la franja y sincronizamos ambos.
formulario.addEventListener("change", function (evento) {
    // El listener está en el formulario: target indica qué radio o desplegable cambió.
    let color = evento.target.value;
    muestra.style.backgroundColor = color;
    paleta.value = color;
    radios.value = color;
});
