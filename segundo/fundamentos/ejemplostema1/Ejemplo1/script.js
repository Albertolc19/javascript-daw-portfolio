function mostrarMensaje(mensaje){
    alert(mensaje)
}

mostrarMensaje("Mi mensaje")
function escribirTexto() {
    let texto= prompt("Introduce el texto: ");
    document.write("<p id='parrafo'>"+texto+"</p>");
    modificarEstiloParrafo()
}
escribirTexto();
function modificarEstiloParrafo(){
    let parrafo= document.getElementById("parrafo")
    parrafo.style.color= "red";
    parrafo.style.fontWeight= "bold";
    parrafo.style.fontSize = "20px"; 
    console.log("El color del texto ha cambiado a rojo se puso el texto en negrita y se aumento el tamaño");
}


