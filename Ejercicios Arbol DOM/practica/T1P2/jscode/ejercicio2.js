let añadir = document.querySelector("input:nth-of-type(1)");
let limpiar = document.querySelector("input:nth-of-type(2)");
let contenedor = document.getElementById("contenedor");

limpiar.disabled=true;

function anadirImagen() {
    // PEDIR NOMBRE (sin extensión)
    let nombre = prompt("Escribe el nombre de la imagen:");

    // SI LO DEJA EN BLANCO, IMAGEN POR DEFECTO
    nombre = nombre.trim();
    if (nombre === "") {
        nombre = "terra";
    }

    // SWITCH: según el nombre de la foto
    switch (nombre) {
        case "aurora":
        case "gadget":
        case "gideon":
        case "muriel":
        case "steel":
        case "terra": {
            let img = document.createElement("img");
            img.src = "img/" + nombre + ".jpg"; // CONCATENAR LA EXTENSIÓN
            img.alt = nombre;
            contenedor.appendChild(img);
            limpiar.disabled = false;
            break;
        }
        default:
            alert("La imagen " + nombre + " no existe en la carpeta img");
    }
}



añadir.addEventListener("click", anadirImagen);

function limpiarImagenes() {
    let hijos = contenedor.children;

    for (let i = hijos.length - 1; i >= 0; i--) {
        hijos[i].remove();
    }
    limpiar.disabled = false;
}

limpiar.addEventListener("click", limpiarImagenes);
