
function gestionarPedido(
    nombreCliente,
    pedido = "Pedido no especificado",
    tiempoPreparacion = 20,
    callback = function() {
        console.log("Pedido listo");
    },...ingredientesExtra) {

    // 1. Comprobar que el nombre del cliente es obligatorio
    if (typeof nombreCliente !== "string" || nombreCliente.trim() === "") {
        console.log("Error: debes indicar el nombre del cliente");
        return;
    }

    // 2. Comprobar que el pedido es un array
    if (!Array.isArray(pedido)) {
        pedido = "Pedido no especificado";
    }

    // 3. Comprobar que el tiempo es un número válido
    if (typeof tiempoPreparacion !== "number" ||
        tiempoPreparacion < 0 ||
        !Number.isFinite(tiempoPreparacion)) {
        tiempoPreparacion = 20;
    }

    // 4. Comprobar que el callback es una función
    if (typeof callback !== "function") {
        callback = function() {
            console.log("Pedido listo");
        };
    }

    // 5. Mostrar los datos del pedido
    console.log("Nombre del cliente: " + nombreCliente);

    console.log("Platos solicitados: " +
        (Array.isArray(pedido) ? pedido.join(", ") : pedido));

    console.log("Tiempo de preparación: " +
        tiempoPreparacion + " segundos");

    // 6. Mostrar los ingredientes adicionales
    if (ingredientesExtra.length > 0) {
        console.log("Ingredientes extra: " +
            ingredientesExtra.join(", "));
    } else {
        console.log("No hay ingredientes extra");
    }

    // 7. Simular el tiempo de preparación con setTimeout
    setTimeout(function() {

        console.log("El pedido de " + nombreCliente + " está listo.");

        // Ejecutar la función callback
        callback();

    }, tiempoPreparacion * 1000);
}


// EJEMPLO DE LLAMADA
gestionarPedido(
    "Xana",
    ["Fabada", "Frixuelos"],
    15,
    function() {
        console.log("¡Gracias por esperar, su pedido está listo!");
    },
    "Escalopines",
    "Quesu Cabrales"
);

