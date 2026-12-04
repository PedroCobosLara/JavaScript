let lista = document.getElementById("listaTareas");
let botones = document.querySelectorAll(".botones button");

// Crea un <li> con el texto de la tarea
function crearTarea(texto) {
  let li = document.createElement("li");
  li.textContent = texto;
  return li;
}

// Añadir al inicio
botones[0].onclick = function () {
  let nombre = prompt("Introduce el nombre de la tarea:");
  if (nombre) {
    lista.insertBefore(crearTarea(nombre), lista.firstElementChild);  
  }
};

// Añadir al final
botones[1].onclick = function () {
  let nombre = prompt("Introduce el nombre de la tarea:");
  if (nombre) {
    lista.appendChild(crearTarea(nombre));
  }
};

// Eliminar la última
botones[2].onclick = function () {
  if (lista.lastElementChild) {
    lista.lastElementChild.remove();
  } else {
    console.log("La lista está vacía");
  }
};

// Eliminar la primera
botones[3].onclick = function () {
  if (lista.firstElementChild) {
    lista.firstElementChild.remove();
  } else {
    console.log("La lista está vacía");
  }
};
