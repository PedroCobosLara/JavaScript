let boton = document.querySelector("input");
let solucion = document.querySelector(".solucion");

// PEDIR UN NUMERO HASTA QUE SEA ENTERO ENTRE 1 Y 10
function pedirNumero(mensaje) {
    let numero;

    do {
        numero = Number(prompt(mensaje));
    } while (!Number.isInteger(numero) || numero < 1 || numero > 10);

    return numero;
}

function crearTabla() {

    // PEDIR FILAS Y CELDAS POR FILA
    let filas = pedirNumero("Número de filas (entero entre 1 y 10):");
    let celdas = pedirNumero("Número de celdas por fila (entero entre 1 y 10):");

    // CREAR LA TABLA Y ASIGNARLE LA CLASE
    let tabla = document.createElement("table");
    tabla.className = "tabla";

    for (let i = 1; i <= filas; i++) {
        let fila = document.createElement("tr");

        for (let j = 0; j < celdas; j++) {
            let celda = document.createElement("td");
            celda.textContent = i; // NUMERO DE FILA
            fila.appendChild(celda);
        }

        tabla.appendChild(fila);
    }

    // AÑADIR A LAS QUE YA HAY (appendChild no elimina nada)
    solucion.appendChild(tabla);
}

boton.addEventListener("click", crearTabla);