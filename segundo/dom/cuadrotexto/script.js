function anadirTexto(){
    const texto = document.getElementById("textoMostrar").value;
    const parrafo = document.getElementById("parrafo");

    parrafo.textContent = texto;
    parrafo.style.color = "red";
    parrafo.style.fontSize = "24px";
}