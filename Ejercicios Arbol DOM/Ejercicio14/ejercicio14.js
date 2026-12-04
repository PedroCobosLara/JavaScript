let cabeceras = document.querySelectorAll(".cabecera");
let submenus = document.querySelectorAll(".submenu");

// Cierra todos los submenús
function cerrarTodos() {
  for (let i = 0; i < submenus.length; i++) {
    submenus[i].style.maxHeight = "0px";
  }
}

// La cabecera número i controla el submenú número i
for (let i = 0; i < cabeceras.length; i++) {
  cabeceras[i].onclick = function () {
    let estabaAbierto = submenus[i].style.maxHeight === "200px";

    cerrarTodos();

    // Si ya estaba abierto, se queda cerrado; si no, se abre
    if (!estabaAbierto) {
      submenus[i].style.maxHeight = "200px";
    }
  };
}
