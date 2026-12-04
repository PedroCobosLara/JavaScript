const div = document.querySelector("div");
const botones = document.querySelectorAll("button");


botones[0].onclick = function () { // Botón 1 -> Sumar
    // 1. Leer el contenido del div (llega como TEXTO, por ejemplo "0")
    let valorActual = div.textContent;

    // 2. Convertir el texto a número para poder operar con él
    let numero = parseInt(valorActual);

    // 3. Sumar 1
    numero++;

    // 4. Escribir el nuevo número dentro del div
    div.textContent = numero;
};

botones[1].onclick = function () {
    // 1. Leer el contenido del div (llega como TEXTO, por ejemplo "0")
    let valorActual = div.textContent;

    // 2. Convertir el texto a número para poder operar con él
    let numero = parseInt(valorActual);

     // 3. Restar 1
    numero--;

    // 4. Escribir el nuevo número dentro del div
    div.textContent = numero;

}