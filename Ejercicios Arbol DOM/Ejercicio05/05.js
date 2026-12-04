let parrafo = document.querySelector("p");
let controlador = 1;

parrafo.onclick = function(){

    if (controlador === 1) {
        parrafo.setAttribute("class", "dos");
        controlador = 2;
    } else {
        parrafo.setAttribute("class", "uno");
        controlador = 1;
    }

}