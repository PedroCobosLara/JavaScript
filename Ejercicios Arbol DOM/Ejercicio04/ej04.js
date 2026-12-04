//ELEMENTOS DEL HTML
const imagen = document.querySelector("img");
const botones = document.querySelectorAll("button");

// Array con las rutas de las fotos
let fotos = ["1.png", "2.png", "3.png", "4.png", "5.png"];

// Índice de la foto que se está mostrando. Empieza en 0 (la primera).
// Va FUERA de las funciones para que recuerde su valor entre pulsaciones.
let indice = 0;

// FUNCIÓN AUXILIAR 
// Muestra la foto actual y activa/desactiva los botones según la posición.
// La uso en los dos botones para no repetir código.
function actualizar() {
  // Cambiar la foto
  imagen.setAttribute("src", fotos[indice]);

  // Apartado b: deshabilitar los botones en los extremos
  // Si estamos en la primera foto (indice 0), "Anterior" se deshabilita
  botones[0].disabled = (indice === 0);

  // Si estamos en la ultima "Siguiente" se deshabilita
  botones[1].disabled = (indice === fotos.length - 1);
}

// Boton siguiente
botones[1].onclick = function () {
  // Apartado a: solo avanza si no estamos ya en la última foto
  if (indice < fotos.length - 1) {
    indice++;
    actualizar();
  }
};

// Boton anterior
botones[0].onclick = function () {
  // Solo retrocede si no estamos ya en la primera foto
  if (indice > 0) {
    indice--;
    actualizar();
  }
};
