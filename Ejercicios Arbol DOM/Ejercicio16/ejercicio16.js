let barraProgress = document.querySelector("#barraProgress");
let barraMeter = document.querySelector("#barraMeter");
let botonDescargar = document.querySelector("#botonDescargar");
let botonCargar = document.querySelector("#botonCargar");
let mensajeProgress = document.querySelector("#mensajeProgress");
let mensajeMeter = document.querySelector("#mensajeMeter");

// Simula la carga de una barra (sirve tanto para progress como para meter)
function simularCarga(barra, boton, mensaje, textoFinal) {
  barra.value = 0;
  mensaje.textContent = "";

  // Apartado b: bloquear el botón mientras la barra se llena
  boton.disabled = true;

  let intervalo = setInterval(function () {
    barra.value += 1;

    // Al llegar al máximo: parar, desbloquear y mostrar el mensaje
    if (barra.value >= barra.max) {
      clearInterval(intervalo);
      boton.disabled = false;
      mensaje.textContent = textoFinal;
    }
  }, 50);
}

botonDescargar.onclick = function () {
  simularCarga(barraProgress, botonDescargar, mensajeProgress, "Descarga completada");
};

botonCargar.onclick = function () {
  simularCarga(barraMeter, botonCargar, mensajeMeter, "Carga completada");
};













let divIzquierdo = document.getElementById("ladoIzq");
let divDerecho = document.getElementById("ladoDer");
let botones = document.querySelectorAll(".botones input");
let salida = document.querySelector("#salida");
// 0 -> generar     1 -> comparar

botones[0]=function () {   // Generar 

// 1

    let izq = parseInt(Math.random() * (50 - 1 + 1)) + 1;
    let drc = parseInt(Math.random() * (50 - 1 + 1)) + 1;

    divIzquierdo.textContent=izq;
    divDerecho.textContent=drc;

//2

    botones[1].disabled = false;
    botones[0].setAttribute("disabled",true);
}

botones[1] = function (){ // comparar  3
    if (divIzquierdo.textContent > divDerecho.textContent) {
        salida.textContent=divIzquierdo.textContent;
    }else{
        salida.textContent=divDerecho.textContent;
    }

    // 4
    botones[1].disabled = true;
    botones[0].disabled = false;
}
