function ejercicio1() {
    let num = 0;
    do {
        num = parseInt(prompt("Introduce un numero entero positivo", ""));
    } while (isNaN(num) || num < 0);


    const medacin = 5;
    const euros = 17;
    let total = (num * euros) / medacin;

    alert(num + " Medacines equivalen a " + total + " Euros");
}

function ejercicio2() {
    let num = 0;
    let suspensos = 0;
    let aprobados = 0;
    let notables = 0;
    let sobresalientes = 0;
    for (let i = 1; i < 11; i++) {
        do {
            num = parseInt(prompt("Introduce las notas " + i + "/10", ""));
        } while (isNaN(num) || num < 0 || num > 10);
        switch (true) {
            case (num <= 5): suspensos++; break;
            case (num <= 6): aprobados++; break;
            case (num <= 8): notables++; break;
            default: sobresalientes++;
        }
    }

    alert("Notas\n Suspensos: " + suspensos + "\nAprobados: " + aprobados + "\nNotables: " + notables + "\nSobresalientes: " + sobresalientes);
}

function ejercicio3() {
    //Apartado A
    let positivos = [];
    do {
        num = parseInt(prompt("Introduce un numero positivo (si introduces uno negativo el programa para) ", ""));
        positivos.push(num);
        if (num < 0) {
            positivos.pop(num);
        }
    } while (num > 0);
    //Apartado B
    for (let i = 0; i < positivos.length; i++) {
        console.log(positivos[i] + " ");

    }
    //Apartado C
    let suma = 0;
    for (let i = 0; i < positivos.length; i++) {
        console.log(suma += positivos[i]);

    }
    //Apartado D
    let plus = 0;
    do {
        plus = parseInt(prompt("Introduce un numero entero positivo", ""));
    } while (isNaN(plus) || plus < 0);
    //Apartado E
    let firstPos = 0;
    let contiene = false;
    let lastPos = 0;
    for (let i = 0; i < positivos.length; i++) {
        if (positivos.includes(plus) && !contiene) {
            firstPos = i;
            contiene = true;
        }
        if (contiene) {
            lastPos = i;
        }
    }
    if (firstPos == 0 && lastPos == 0) {
        console.log("El numero no se encuentra en el array");
    } else {
        console.log("Primera aparacicion: " + firstPos + "\nUltima aparicion: " + lastPos);

    }
}
function ejercicio4() {
    let filas = 0;
    let columnas = 0;
    //Apartado A
    do {
        filas = parseInt(prompt("Introduce las filas:", ""));
    } while (isNaN(filas) || filas < 3 || filas > 5);

    do {
        columnas = parseInt(prompt("Introduce las columnas:", ""));
    } while (isNaN(columnas) || columnas < 3 || columnas > 5);
    //Apartado B
    let original = [];
    for (let i = 0; i < filas; i++) {
        original.push([]);
        for (let j = 0; j < columnas; j++) {
            original[i][j] = Math.floor(Math.random() * (15 - 5 + 1)) + 5;
        }
    }

    //Apartado C
    let res= "";
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            if (original[i][j] < 10) res += "0";
            res += original[i][j] + " ";
        }
        res += "\n";
    }
    console.log(res);
    
    //Apartado D
    let suma = 0;
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            suma += original[i][j];
        }
    }
    alert("Media: " + (media = suma / (filas * columnas)));

    //Apartado E
    let pares = 0;
    for (let i = 0; i < filas; i++) {
        for (let j = 0; j < columnas; j++) {
            if (original[i][j] % 2 == 0) {
                pares++;
            }
        }
    }
    alert("hay " + pares + " numeros pares en la matriz");

    //Apartado F
    let copia = [];
    for (let i = 0; i < filas; i++) {
        copia.push([]);
        for (let j = 0; j < columnas; j++) {
            copia[i].push(original[i][j]);
        }
    }
    do {
        num = parseInt(prompt("Introduce un numero entre 1 y 3", ""));
    } while (isNaN(num) || num < 1 || num > 3);

    copia[num-1] = original[num-1];

    console.log(original);
    console.log(copia);
    
    

}
