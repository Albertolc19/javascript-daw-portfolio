function cambiarTitulo() {
    const textoEntrada = document.getElementById("textoMostrar").value;
    const textoCambiar = document.getElementById("tituloPrincipal");
    textoCambiar.textContent = textoEntrada;
}
function modoOscuro() {
    const contenedor = document.querySelectorAll(".noticia");
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
    contenedor.forEach(function (noticia) {
        noticia.style.backgroundColor = "#333";
        noticia.style.border = "2px solid white";
    });
}

function modoClaro() {
    const contenedor = document.querySelectorAll(".noticia");
    document.body.style.backgroundColor = "";
    document.body.style.color = "";
    contenedor.forEach(function (noticia) {
        noticia.style.backgroundColor = "";
        noticia.style.border = "";
    });
}

function aumentarTamañoParrafo() {
    const texto = document.querySelectorAll("p");
    texto.forEach(function (parrafo) {
        const tamañoActual = window.getComputedStyle(parrafo).fontSize;
        parrafo.style.fontSize = (parseInt(tamañoActual) + 2) + "px";
    }
    );
}

function anadirBordes() {
    const noticias = document.getElementsByClassName("noticia");

    for (const noticia of noticias) {
        noticia.style.border = "2px solid black";
    }
}


function efetosHover() {
    const titulos = document.getElementsByTagName("H2");

    for (let titulo of titulos) {
        titulo.addEventListener("mouseover", function () {
            titulo.classList.add("ratonEncima");
            titulo.classList.remove("ratonFuera");
        });

        titulo.addEventListener("mouseout", function () {
            titulo.classList.remove("ratonEncima");
            titulo.classList.add("ratonFuera");
        });
    }
}


function marcarNoticias() {
    const contenedorNoticias = document.getElementById("contenedorNoticias");

    contenedorNoticias.addEventListener("dblclick", (e) => {
        if (e.target.tagName === "H2") {
            e.target.classList.add("leida");
        }
    });

    // Botón para desmarcar noticias leídas
    const btnDesmarcar = document.getElementById("btnDesmarcar");

    btnDesmarcar.addEventListener("click", () => {
        const leidas = document.querySelectorAll(".leida");
        leidas.forEach((titulo) => titulo.classList.remove("leida"));
    });
}

function ultimaHora() {
    const selector = document.getElementById("selectorNoticias");
    const noticiaSeleccionada = selector.value;

    const noticias = document.querySelectorAll(".noticia");

    noticias[noticiaSeleccionada - 1].classList.add("ultima-hora");
}

function resaltarUltimaHora() {

    const noticiasUltimaHora = document.querySelectorAll(".ultima-hora");
    //leidas.forEach((not) => not.classList.remove("noticiaSeleccionada"));
    noticiasUltimaHora.forEach((not) => not.classList.add("ultima-hora-resaltada"));

}

function anadirNoticia() {
    const contenedor = document.getElementById("contenedorNoticias");
    const texto = prompt("Introduce el contenido de la noticia:");
    const cantidadNoticias = contenedor.querySelectorAll(".noticia").length;

    const noticia = document.createElement("div");
    noticia.classList.add("noticia");

    const titulo = document.createElement("h2");
    titulo.textContent = "Noticia número " + (cantidadNoticias + 1);

    const parrafo = document.createElement("p");
    parrafo.textContent = texto;

    noticia.appendChild(titulo);
    noticia.appendChild(parrafo);
    contenedor.appendChild(noticia);

    const selector = document.getElementById("selectorNoticias");
    const opcion = document.createElement("option");

    opcion.value = `${cantidadNoticias + 1}`;
    opcion.textContent = "Noticia " + (cantidadNoticias + 1);

    selector.appendChild(opcion);
}

function eliminarNoticia() {
    const contenedor = document.getElementById("contenedorNoticias");
    const texto = prompt("Introduce el numero de noticia que quieres eliminar:");
    const cantidadNoticias = contenedor.querySelectorAll(".noticia").length;
    const selector = document.getElementById("selectorNoticias");

    if (texto <= cantidadNoticias && texto >= 1) {
        selector.querySelectorAll("option")[texto - 1].remove();
        contenedor.querySelectorAll(".noticia")[texto - 1].remove();
    } else alert("Número de noticia no válido");
}

function eliminarTodas() {
    const contenedor = document.getElementById("contenedorNoticias");
    const selector = document.getElementById("selectorNoticias");

    selector.querySelectorAll("option").forEach(opcion => opcion.remove());
    contenedor.querySelectorAll(".noticia").forEach(noticia => noticia.remove());
}

function cambiarTituloNoticia(){
    const contenedor = document.getElementById("contenedorNoticias");
    const numeroNoticia= prompt("Introduce el numero de noticia a cambiar:");
    const texto = prompt("Introduce el titulo de la noticia:");
    const cantidadNoticias = contenedor.querySelectorAll(".noticia").length;
    if (numeroNoticia <= cantidadNoticias && numeroNoticia >= 1) {
        contenedor.querySelectorAll(".noticia")[numeroNoticia-1].querySelector("h2").textContent= texto;
    } else alert("Número de noticia no válido");
}