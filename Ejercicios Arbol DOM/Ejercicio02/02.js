let tabla = document.querySelector("table");
let botones = document.querySelectorAll("button");
let controlador = 0;

botones[0].onclick = function () { // Boton 1 -> Muestra/Cambia la anchura y la altura
  // 1. Leer los valores actuales (atributos HTML) con getAttribute
  let anchoActual = tabla.getAttribute("width");
  let altoActual = tabla.getAttribute("height");

  // 2. Mostrarlos y pedir los nuevos con prompt
  //    (el texto del prompt puede incluir los valores actuales)
  let nuevoAncho = prompt("Ancho actual: " + anchoActual + ". Nuevo ancho: ");
  let nuevoAlto = prompt("Alto actual: " + altoActual +". Nuevo alto: ");

  // 3. Aplicarlos con setAttribute
  tabla.setAttribute("width", nuevoAncho);
  tabla.setAttribute("height", nuevoAlto);
};

botones[1].onclick = function () { // Boton 2 -> Muestra/Cambia el borde
  // 1. Leer borde
  let bordeActual = tabla.getAttribute("border");

  // 2. Muestra borde y pide nuevo
  let nuevoBorde = prompt("Borde actual: "+bordeActual+". Nuevo ancho: ");

  // 3. Aplicar nuevo borde 
  tabla.setAttribute("border", nuevoBorde);
}

botones[2].onclick = function () { // Boton 3 -> Mueve la tabla
  // 1. Estructura de if para ver por como esta
  // La variable controlador se crea fuera, para que no se inicialice en 0 cada vez que le damos al boton, sirve para saber donde esta la tabla alineada
  if (controlador === 0) {
    tabla.setAttribute("align", "right");
    controlador++;
  } else if (controlador === 1) {
    tabla.setAttribute("align", "left");
    controlador++;
  }else {
    tabla.setAttribute("align", "center");
    controlador = 0;  
  }
}
