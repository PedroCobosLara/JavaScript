/*
 * 11.- Crea dos listas desplegables y un botón. La primera lista empieza
 * vacía y permite elegir Intel, AMD o Nvidia. La segunda no tiene opciones
 * hasta elegir fabricante; entonces se carga con sus tres modelos.
 * Al pulsar el botón, indica con alert si ambas listas tienen un valor seleccionado.
 */
let marca = document.getElementById("marca");
let modelo = document.getElementById("modelo");
let modelos = {
    Intel: ["HD 3000", "HD 4000", "IRIS 600"],
    AMD: ["RX Series 500", "Vega Series", "RX Series 6000"],
    Nvidia: ["GTX Serie 1000", "GTX Serie 2000", "GTX Serie 3000"]
};

// Al cambiar de fabricante, quitamos sus modelos anteriores y cargamos los de la nueva marca.
marca.addEventListener("change", function () {
    modelo.options.length = 0;
    if (marca.value !== "") {
        for (let nombre of modelos[marca.value]) {
            // new Option usa el nombre como texto y como valor; add añade la opción a la lista.
            modelo.add(new Option(nombre, nombre));
        }
        // -1 deja la lista sin selección para que el usuario elija el modelo.
        modelo.selectedIndex = -1;
    }
});

// Al enviar, mostramos si faltan datos o confirmamos la pareja elegida.
marca.form.addEventListener("submit", function (evento) {
    // preventDefault evita el envío; alert muestra el resultado en una ventana de aviso.
    evento.preventDefault();
    if (marca.value === "" || modelo.value === "") {
        alert("Selecciona un fabricante y un modelo.");
    } else {
        alert("Has seleccionado " + marca.value + ": " + modelo.value + ".");
    }
});
