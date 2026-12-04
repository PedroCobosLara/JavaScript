let body = document.querySelector("body");
let botones = document.querySelectorAll("button");

function cambioFondo(color){
   // body.setAttribute("backgroundColor",color);
  // Esta mal porque para que funcione debe de tener la propiedad esa en el HTML o en el CSS
   body.style.backgroundColor = color;
}

botones[0].onclick=function(){ // boton Rojo
    cambioFondo(botones[0].getAttribute("value"));
}
botones[1].onclick=function(){ // boton Azul
    cambioFondo(botones[1].getAttribute("value"));
}
botones[2].onclick=function(){ // boton Verde
    cambioFondo(botones[2].getAttribute("value"));
}
botones[3].onclick=function(){ // boton Amarillo
    cambioFondo(botones[3].getAttribute("value"));
}
botones[4].onclick=function(){ // boton Morado
    cambioFondo(botones[4].getAttribute("value"));
}