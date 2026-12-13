/*
 * 4.- Realiza un programa que, haciendo uso de dos campos de texto y un botón, realice la
 * conversión de dólares y euros (1$ = 0.83€).
 * Completa el ejercicio añadiendo dos campos y un botón nuevos para implementar la
 * conversión contraria (de euros a dólares).
 *
 * b) Mejora el ejercicio anterior usando solo dos campos y un botón para realizar ambas
 * conversiones. Para saber qué conversión debemos realizar en cada momento, esta se
 * debe seleccionar de una lista desplegable.
 * 
 */

let eurosPorDolar = 0.83;
let dolares = document.getElementById("dolares");
let euros = document.getElementById("euros");
let formularioSelector = document.querySelector("form#con-selector");
let sentido = formularioSelector.querySelector("select");

// Recibe el input de origen y el código de la moneda de destino.
// Para obtener euros multiplica por el tipo de cambio; para obtener dólares divide.
// Escribe el resultado en el campo de solo lectura del mismo formulario.
function convertir(campo, monedaDestino) {

    let cantidad = campo.valueAsNumber;
    let resultado;

    if (monedaDestino === "EUR") {
        resultado = cantidad * eurosPorDolar;
    } else {
        resultado = cantidad / eurosPorDolar;
    }

    let salida = campo.form.querySelector("input[readonly]");
    // toLocaleString da formato al importe ya convertido: usa la coma decimal y muestra la moneda.
    salida.value = resultado.toLocaleString("es-ES", {
        style: "currency",
        currency: monedaDestino

    });
}

// Al enviar el formulario de dólares, evitamos la recarga y mostramos el importe en euros.
dolares.form.addEventListener("submit", function (evento) {

    evento.preventDefault();
    convertir(dolares, "EUR");

});

// Al enviar el formulario de euros, evitamos la recarga y mostramos el importe en dólares.
euros.form.addEventListener("submit", function (evento) {

    evento.preventDefault();
    convertir(euros, "USD");

});

// Al enviar el último formulario, leemos la moneda elegida y convertimos sin recargar la página.
formularioSelector.addEventListener("submit", function (evento) {

    evento.preventDefault();
    let importe = formularioSelector.querySelector("input[type='number']");
    convertir(importe, sentido.value);
});
