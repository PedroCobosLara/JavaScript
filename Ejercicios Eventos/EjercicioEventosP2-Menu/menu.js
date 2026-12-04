
let botonMenu = document.getElementById("botonMenu");
let menu = document.getElementById("menu");
let opcion1 = document.querySelector("#menu button:nth-child(1)");
let opcion2 = document.querySelector("#menu button:nth-child(2)");
let opcion3 = document.querySelector("#menu button:nth-child(3)");

function abrirMenu(e) {
    e.stopPropagation(); 
    menu.style.display = "block";
}

function cerrarMenu() {
    menu.style.display = "none";
}

function pararPropagacion(e) {
    e.stopPropagation();
}

function alertOpcion1() {
    alert("Opción 1");
}

function alertOpcion2() {
    alert("Opción 2");
}

function alertOpcion3() {
    alert("Opción 3");
}

botonMenu.addEventListener("click", abrirMenu);
menu.addEventListener("click", pararPropagacion);
opcion1.addEventListener("click", alertOpcion1);
opcion2.addEventListener("click", alertOpcion2);
opcion3.addEventListener("click", alertOpcion3);
// document.body.addEventListener("click", cerrarMenu);  ESTA MAL PUESTO QUE EL BODY NO CUBRE TODA LA PANTALLA EN ESTE CASO
document.addEventListener("click", cerrarMenu);  // con esto seleccionamos TODO el documento

