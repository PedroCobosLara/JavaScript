let divIzquiero = document.getElementById("ladoIzq");
let divDerecho = document.getElementById("ladoDer");
let divSalida = document.getElementById("salida");
let botones = document.querySelectorAll("input"); // 0 => Generar / 1 => Comparar

let intervalo; // CAMBIO 1: guarda el id del setInterval

// APARTADO B

function generar() { 

    // CAMBIO 2: EVITAR INTERVALOS DUPLICADOS

    clearInterval(intervalo);

    // RANDOM DE AMBOS (AL PULSAR)

    divIzquiero.textContent = Math.floor(Math.random() * 50) + 1;
    divDerecho.textContent = Math.floor(Math.random() * 50) + 1;

    // CAMBIO 3: REPETIR EL RANDOM CADA SEGUNDO

    intervalo = setInterval(function () {
        divIzquiero.textContent = Math.floor(Math.random() * 50) + 1;
        divDerecho.textContent = Math.floor(Math.random() * 50) + 1;
    }, 1000);

    // VACIAR DIV SALIDA

    divSalida.textContent = "";

    // PERMITIR BOTON COMPARAR

    botones[1].disabled = false;

}

function comparar() {

    // CAMBIO 4: PARAR LOS NUMEROS

    clearInterval(intervalo);
    
    // PILLAR LOS VALORES
    let numIzq = parseInt(divIzquiero.textContent);
    let numDer = parseInt(divDerecho.textContent);

    // COMPARAR
    if (numIzq > numDer) {
        divSalida.textContent = numIzq;
    } else if (numDer > numIzq) {
        divSalida.textContent = numDer;
    } else {
        divSalida.textContent = "Iguales";
    }

    // VACIAR
    divDerecho.textContent = "";
    divIzquiero.textContent = "";

    // DESACTIVAR COMPARAR
    botones[1].disabled = true;
}

botones[0].addEventListener("click", generar);
botones[1].addEventListener("click", comparar);