let divIzquiero = document.getElementById("ladoIzq");
let divDerecho = document.getElementById("ladoDer");
let divSalida = document.getElementById("salida");
let botones = document.querySelectorAll("input"); // 0 => Generar / 1 => Comparar

// APARTADO A

function generar() { 

    // RANDOM DE AMBOS

    divIzquiero.textContent = Math.floor(Math.random() * 50) + 1;
    divDerecho.textContent = Math.floor(Math.random() * 50) +1;

    // VACIAR DIV SALIDA

    divSalida.textContent="";

    // PERMITIR BOTON COMPARAR

    botones[1].disabled = false;

}

function comparar() {
    
    // PILLAR LOS VALORES
    let numIzq = parseInt(divIzquiero.textContent);
    let numDer = parseInt(divDerecho.textContent);

    // COMPARAR
    if (numIzq>numDer) {
        divSalida.textContent = numIzq;
    } else if (numDer>numIzq){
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
botones[1].addEventListener("click",comparar);