// ---------------------------------------------------------------
// VARIABLES GENERALES
// ---------------------------------------------------------------

// Cuántos píxeles se mueve la imagen en cada click.
// (Si el ejercicio pide 5px, aquí habría que poner 5.)
let paso = 100;

// Límite izquierdo: la posición 0 es el borde izquierdo de la pantalla.
let limiteIzquierdo = 0;

// window = objeto que representa la VENTANA del navegador.
// window.innerWidth = ancho útil de la ventana en píxeles (donde se ve la página).
// Se resta 100 porque la imagen mide 100px de ancho y "left" marca dónde
// empieza su borde IZQUIERDO. Si el límite fuera innerWidth a secas, la imagen
// empezaría en el borde derecho y se saldría entera de la pantalla.
// Ojo: este valor se calcula una sola vez, al cargar la página.
let limiteDerecho = window.innerWidth - 100;


// ---------------------------------------------------------------
// APARTADO A: mover sin límites
// ---------------------------------------------------------------

// Cogemos el contenedor (el div que tiene la imagen dentro) por su id.
let contenedorA = document.getElementById("contenedorA");

// Posición actual en píxeles. Está FUERA de las funciones para que
// recuerde su valor entre click y click (como el "controlador" de otros ejercicios).
let posicionA = 0;

// Botón derecha: coge el botón por su id y le asigna el evento onclick.
document.getElementById("botonDerechaA").onclick = function () {
  posicionA += paso;                           // igual que posicionA = posicionA + paso
  contenedorA.style.left = posicionA + "px";   // style.left necesita texto con unidad: "100px"
  // Esto solo funciona porque en el CSS el contenedor tiene position: absolute.
  // Sin eso, "left" no mueve nada.
};

// Botón izquierda: igual, pero restando.
// No hay comprobación, así que puede salirse de la pantalla
// e incluso llegar a posiciones negativas.
document.getElementById("botonIzquierdaA").onclick = function () {
  posicionA -= paso;
  contenedorA.style.left = posicionA + "px";
};


// ---------------------------------------------------------------
// APARTADO B: mover con límites (sin salirse de la pantalla)
// ---------------------------------------------------------------

let contenedorB = document.getElementById("contenedorB");
let posicionB = 0;   // cada apartado tiene su propia posición

document.getElementById("botonDerechaB").onclick = function () {
  // ANTES de mover, comprobamos si el movimiento cabría:
  // "si la posición DESPUÉS de moverme sigue dentro del límite derecho..."
  if (posicionB + paso <= limiteDerecho) {
    // ...entonces sí me muevo.
    posicionB += paso;
    contenedorB.style.left = posicionB + "px";
  }
  // Si no cabe, no entra en el if y no pasa nada: la imagen se queda quieta.
};

document.getElementById("botonIzquierdaB").onclick = function () {
  // Igual, pero hacia la izquierda: solo se mueve si no baja de 0.
  if (posicionB - paso >= limiteIzquierdo) {
    posicionB -= paso;
    contenedorB.style.left = posicionB + "px";
  }
};


// ---------------------------------------------------------------
// APARTADO C: (pendiente)
// ---------------------------------------------------------------
// Pistas: el evento para "ratón encima" es onmouseover (y onmouseout
// para cuando se quita). El botón de resetear solo tiene que poner
// la posición otra vez a 0.
