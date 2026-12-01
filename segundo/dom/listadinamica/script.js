const lista = document.querySelector("#lista");


function obtenerTexto() {
    let texto = prompt("Introduce el texto:");

    if (texto !== null) {
        alert("Se va a añadir: " + texto);
    }

    return texto;
}

function anadirInnerHTML() {
    let texto = obtenerTexto();

    if (texto !== null) {
        lista.innerHTML += "<li>" + texto + "</li>";
    }
}


function anadirInsertAdjacentHTML() {
    let texto = obtenerTexto();

    if (texto !== null) {
        lista.insertAdjacentHTML("afterbegin","<li>" + texto + "</li>");
    }
}


function anadirInsertAdjacentElement() {
    let texto = obtenerTexto();

    if (texto !== null) {let li = document.createElement("li");li.textContent = texto;
        lista.insertAdjacentElement("beforeend", li);
    }
}


function anadirPrepend() {
    let texto = obtenerTexto();

    if (texto !== null) {let li = document.createElement("li");li.textContent = texto;
        lista.prepend(li);
    }
}


function anadirAppendChild() {
    let texto = obtenerTexto();

    if (texto !== null) {let li = document.createElement("li");li.textContent = texto;
        lista.appendChild(li);
    }
}

function borrarInnerHTML() {
    lista.innerHTML = "";
}


function borrarTextContent() {
    lista.textContent = "";
}


function borrarRemove() {
    if (lista.firstElementChild) {
        lista.firstElementChild.remove();
    }
}


function borrarRemoveChild() {
    if (lista.lastElementChild) {
        lista.removeChild(lista.lastElementChild);
    }
}


function borrarReplaceChildren() {
    lista.replaceChildren();
}