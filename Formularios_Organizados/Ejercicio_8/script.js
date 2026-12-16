/*
 * 8.- Crea un textarea y un botón Publicar. Cada pulsación crea un div con el
 * texto escrito. Da estilo a los div creados.
 * b) Publica solo los primeros 50 caracteres.
 * c) Limita el textarea a 100 caracteres sin cambiar el comportamiento del botón.
 */
let mensaje = document.querySelector("textarea");
let contador = document.getElementById("contador");
let publicaciones = document.getElementById("publicaciones");

// Al escribir, pegar o borrar, actualizamos el contador. maxlength limita la entrada a 100.
mensaje.addEventListener("input", function () {
    contador.textContent = mensaje.value.length + " / " + mensaje.maxLength;
});

// Al pulsar Publicar, añadimos un div nuevo sin sustituir las publicaciones anteriores.
mensaje.form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    // createElement crea el div en memoria; todavía no aparece en la página.
    let publicacion = document.createElement("div");
    publicacion.className = "publicacion";
    // slice toma el texto desde la posición 0 hasta la 50 sin incluirla.
    // Leemos value del textarea y usamos textContent para escribir texto, no HTML, en el div.
    publicacion.textContent = mensaje.value.slice(0, 50);
    // appendChild coloca el div al final del contenedor y lo hace visible.
    publicaciones.appendChild(publicacion);
});
