// Seleccionamos los elementos usando clases o selectores de etiqueta (sin IDs)
let parrafoInicial = document.querySelector('.estilo-viejo');
let btnGenerar = document.querySelector('.btn-generar');
let btnBorrarViejo = document.querySelector('.btn-borrar-viejo');
let btnBorrarNuevos = document.querySelector('.btn-borrar-nuevos');
let btnSustituir = document.querySelector('.btn-sustituir');
let contenedorBotones = document.querySelector('div');

// 1. Botón GENERAR
btnGenerar.onclick = function() {
  let nuevoParrafo = document.createElement('p');
  nuevoParrafo.className = 'estilo-nuevo';
  nuevoParrafo.textContent = 'Este es un párrafo generado de forma dinámica.';
  
  // Insertamos el nuevo párrafo antes de los botones para que sean hermanos
  document.body.insertBefore(nuevoParrafo, contenedorBotones);
  
  // Desbloqueamos el botón de borrar nuevos
  btnBorrarNuevos.disabled = false;
};

// 2. Botón BORRAR VIEJO
btnBorrarViejo.onclick = function() {
  if (parrafoInicial) {
    parrafoInicial.remove();
    // Bloqueamos este botón y el de 'Sustituir'
    btnBorrarViejo.disabled = true;
    btnSustituir.disabled = true;
  }
};

// 3. Botón BORRAR NUEVOS
btnBorrarNuevos.onclick = function() {
  // Buscamos todos los párrafos con la segunda clase
  let parrafosNuevos = document.querySelectorAll('.estilo-nuevo');
  
  for (let i = 0; i < parrafosNuevos.length; i++) {
    parrafosNuevos[i].remove();
  }
  
  // Volvemos a bloquear el botón de borrar nuevos
  btnBorrarNuevos.disabled = true;
};

// 4. Botón SUSTITUIR
btnSustituir.onclick = function() {
  if (parrafoInicial) {
    // Creamos la tabla de 2 filas y 2 celdas con números
    let tabla = document.createElement('table');
    
    let fila1 = document.createElement('tr');
    let celda1 = document.createElement('td');
    let celda2 = document.createElement('td');
    celda1.textContent = '10';
    celda2.textContent = '20';
    fila1.appendChild(celda1);
    fila1.appendChild(celda2);
    
    let fila2 = document.createElement('tr');
    let celda3 = document.createElement('td');
    let celda4 = document.createElement('td');
    celda3.textContent = '30';
    celda4.textContent = '40';
    fila2.appendChild(celda3);
    fila2.appendChild(celda4);
    
    tabla.appendChild(fila1);
    tabla.appendChild(fila2);
    
    // Sustituimos el párrafo inicial por la tabla
    parrafoInicial.parentNode.replaceChild(tabla, parrafoInicial);
    
    // Bloqueamos también el botón 'Sustituir' y 'Borrar Viejo' ya que el párrafo original ya no está
    btnSustituir.disabled = true;
    btnBorrarViejo.disabled = true;
    parrafoInicial = null;
  }
};