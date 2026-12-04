let celdas = document.querySelectorAll(".celda");
let botonLimpiar = document.querySelector(".boton-limpiar");
let botonArriba = document.querySelector(".arriba");
let botonIzquierda = document.querySelector(".izquierda");
let botonAbajo = document.querySelector(".abajo");
let botonDerecha = document.querySelector(".derecha");
let tablero = document.querySelector(".tablero");

/* APARTADO A y B */

let colores = ['red', 'green', 'blue', 'yellow'];
let indiceColor = 2; // pa pinta azu

function pintarCelda() {
    this.style.backgroundColor = colores[indiceColor]; 
}

// Boton derecho avanza array colores

function cambiarColor(e) {
    e.preventDefault(); 
    indiceColor = indiceColor + 1;
    if (indiceColor === colores.length) {
        indiceColor = 0;
    }
}

function limpiar() {
    for (let i = 0; i < celdas.length; i++) {
        celdas[i].style.backgroundColor = "white";
    }
}

function pintarCelda(e) {
    if (e.target.classList.contains("celda")) {
        e.target.style.backgroundColor = colores[indiceColor];
    }
}
tablero.addEventListener("click", pintarCelda);
botonLimpiar.addEventListener("click", limpiar);
document.addEventListener("contextmenu", cambiarColor); //click derecho

/*  APARTADO C */

let posicion = Math.floor(Math.random() * 64);
celdas[posicion].classList.add("activa");

function moverA(nuevaPosicion) {
    celdas[posicion].classList.remove("activa");
    posicion = nuevaPosicion;
    celdas[posicion].classList.add("activa");
}

function moverArriba() {
    if (posicion >= 8) {          // no esta en primera fila
        moverA(posicion - 8);
    }
}

function moverAbajo() {
    if (posicion < 56) {          // no está en ultima fila
        moverA(posicion + 8);
    }
}

function moverIzquierda() {
    if (posicion % 8 !== 0) {     // no está en primera columna
        moverA(posicion - 1);
    }
}

function moverDerecha() {
    if (posicion % 8 !== 7) {     // no está en ultima columna
        moverA(posicion + 1);
    }
}

botonArriba.addEventListener("click", moverArriba);
botonAbajo.addEventListener("click", moverAbajo);
botonIzquierda.addEventListener("click", moverIzquierda);
botonDerecha.addEventListener("click", moverDerecha);

/* APARTADO D */

function moverConTeclado(e) {
    let tecla = e.key.toLowerCase(); // ignora si esta mayuscua o minuscula

    if (tecla === "w") {
        moverArriba();
    } else if (tecla === "a") {
        moverIzquierda();
    } else if (tecla === "s") {
        moverAbajo();
    } else if (tecla === "d") {
        moverDerecha();
    }
}

document.addEventListener("keydown", moverConTeclado);