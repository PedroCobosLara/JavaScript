// Constantes: si cambian en el futuro, solo se modifican aquí
const mayoriaEdad = 18;
const edadJubilacion = 65;

const nombre = prompt("Introduce tu nombre:");

// Se pide la edad hasta que sea un número entero positivo
let edad;
do {
    edad = Number(prompt("Introduce tu edad:"));
} while (!Number.isInteger(edad) || edad <= 0);

if (edad < mayoriaEdad) {
    alert(`${nombre}, eres menor de edad.`);
} else if (edad < edadJubilacion) {
    alert(`${nombre}, te quedan ${edadJubilacion - edad} años para jubilarte.`);
} else {
    alert(`${nombre}, llevas jubilado ${edad - edadJubilacion} años.`);
}
