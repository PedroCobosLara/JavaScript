let perfil = document.getElementById("perfil");
let avatar = document.getElementById("avatar");
let nombre = document.getElementById("nombre");
let descripcion = document.getElementById("descripcion");

let botonFoto = document.getElementById("cambiarFoto");
let botonNombre = document.getElementById("cambiarNombre");
let botonColor = document.getElementById("cambiarColor");
let botonOcultar = document.getElementById("ocultar");
let botonMostrar = document.getElementById("mostrar");

let colores = [
  "#ffffff",
  "#fde68a",
  "#bfdbfe",
  "#bbf7d0",
  "#fbcfe8",
  "#ddd6fe",
];
let indiceColor = 0;

// 1 Cambiar fotografía
botonFoto.onclick = function () {
  let ruta = prompt("Introduce la ruta de la nueva imagen:");

  if (ruta === null || ruta === "") {
    return; //  no se cambia nada
  }

  avatar.setAttribute("src", ruta);
  avatar.alt = "Avatar de " + nombre.textContent;
};

// 2 Cambiar nombre
botonNombre.onclick = function () {
  let nuevoNombre = prompt("Introduce el nuevo nombre:");

  if (nuevoNombre === null || nuevoNombre === "") {
    return;
  }

  nombre.textContent = nuevoNombre;
  avatar.alt = "Avatar de " + nuevoNombre;
};

// 3 Cambiar color de fondo
botonColor.onclick = function () {
  indiceColor = (indiceColor + 1) % colores.length;
  perfil.style.backgroundColor = colores[indiceColor];
};

// 4 Ocultar descripción
botonOcultar.onclick = function () {
  descripcion.style.display = "none";
};
