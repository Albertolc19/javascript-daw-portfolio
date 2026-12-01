function cambiarTexto() {
    const parrafo = document.getElementById('contenedor');

    parrafo.textContent = 'Texto cambiado.';
}
function cambiarConinnerHTML() {
    const contenedor = document.getElementById('contenedor');
    contenedor.innerHTML += '<p>Se puede tanto añadir parrafo como sustituir y elegir tamaño,<b>color</b> <u>forma</u>...</p>';
}
function CambiarConapend() {
    const contenedor = document.getElementById('contenedor');
    const nuevoParrafo = document.createElement('p');
    nuevoParrafo.textContent = 'Párrafo añadido con appendChild';
    contenedor.appendChild(nuevoParrafo);
}
function manipulacionPosterior() {
    const contenedor = document.getElementById('contenedor');
    const parrafo = document.createElement('p');
    parrafo.id = 'parrafo1';
    parrafo.className = 'resaltado';
    parrafo.textContent = 'Hola, soy un párrafo dinámico';
    contenedor.prepend(parrafo);
    parrafo.style.color = 'blue';
}
function borrarConInnerhtml() {
    const contenedor = document.getElementById('contenedor');
    contenedor.innerHTML = '';
}
function borrarConTextContent() {
    const contenedor = document.getElementById('contenedor');
    contenedor.textContent = '';
}
function borrarElementoEspecifico() {
    const parrafo = document.getElementById('parrafo1');
    parrafo.remove();
}
function borrarConReplaceChildren() {
    const contenedor = document.getElementById('contenedor');
    contenedor.replaceChildren();
}
function  modificarContenido(){
    const parrafo = document.getElementById('contenedor');
    parrafo.textContent = 'Texto modificado';
}
function modificarEstilo(){
const contenedor = document.getElementById('contenedor');
contenedor.style.color= 'brawn';
contenedor.style.fontSize = '30px';
}
function mostrarAlerta(){
    let nombre = prompt("¿Cuál es tu nombre?");
    alert("Hola " + nombre);
}