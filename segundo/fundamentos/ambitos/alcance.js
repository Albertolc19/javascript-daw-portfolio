var contadorGlobal = 0;
let usuarioActivo = "Invitado";
const configuracion = { modoOscuro: false };
function registrarAcceso() {
    contadorGlobal++;
    usuarioActivo = prompt("Introduce el nombre del nuevo usuario");
    let variablesLocales = document.getElementById("VaraiblesLocales");
    let despuesDelIf = document.getElementById("despuesDelIf");
    let li1 = document.createElement('li');
    li1.textContent = "Contador global= " + contadorGlobal;
    let li2 = document.createElement('li');
    li2.textContent = "usuarioActivo= " + usuarioActivo;
    let li3 = document.createElement('li');
    li3.textContent = "configuracion.modoOscuro= " + configuracion.modoOscuro;
    if (true) {
        var contadorGlobal = 99;
        let usuarioActivo = "Usuario_Bloque";
        const configuracion = "Modo_Bloque";
        console.log("\n--- DENTRO DEL BLOQUE IF (true) ---");
        console.log("contadorGlobal (var)    :", contadorGlobal); // Muestra 99 (Modificó la externa)
        console.log("usuarioActivo (let)     :", usuarioActivo);   // Muestra "Invitado_Temporal" (Variable local oculta la global)
        console.log("configuracion (const)   :", configuracion.tema); // Muestra "claro" (Variable local oculta la global)
    }
    // --- REGRESO AL ÁMBITO DE FUNCIÓN ---
    console.log("\n--- FUERA DEL BLOQUE IF ---");

    // ¿Qué pasó con contadorGlobal (var)?
    // Como var no respeta el bloque, el cambio a 99 permanece. No se restablece su valor anterior.
    console.log("contadorGlobal (var)    :", contadorGlobal); // Muestra 99 

    // ¿Qué pasó con usuarioActivo (let)?
    // Al salir del bloque, la variable local desaparece. Volvemos a ver la variable externa modificada al inicio.
    console.log("usuarioActivo (let)     :", usuarioActivo);   // Muestra "Carlos_Perez"

    // ¿Qué pasó con configuracion (const)?
    // Al igual que let, la constante local del bloque se destruyó. Recuperamos la visibilidad de la constante global.
    console.log("configuracion (const)   :", configuracion.tema); // Muestra "oscuro"

    let li4 = document.createElement('li');
    li4.textContent = "Contador global= " + contadorGlobal + "(var--> persiste fuera del bloque)";
    let li5 = document.createElement('li');
    li5.textContent = "usuarioActivo= " + usuarioActivo + "(let--> limitado al bloque)";

    console.log("Las variables globales que son propiedades del objeto windows son:")
    console.log(window.contadorGlobal);
    console.log(window.usuarioActivo);

    variablesLocales.append(li1, li2, li3);
    despuesDelIf.append(li4, li5);
    let fila1 = document.getElementById("fila1");
    let fila2 = document.getElementById("fila2");
    let fila3 = document.getElementById("fila3");
    let casilla1F1 = document.createElement('td');
    casilla1F1.textContent = "Contador global";
    let casilla2F1 = document.createElement('td');
    casilla2F1.textContent = typeof contadorGlobal;
    let casilla3F1 = document.createElement('td');
    casilla3F1.textContent = contadorGlobal;
    let casilla1F2 = document.createElement('td');
    casilla1F2.textContent = "usuarioActivo";
    let casilla2F2 = document.createElement('td');
    casilla2F2.textContent = typeof usuarioActivo;
    let casilla3F2 = document.createElement('td');
    casilla3F2.textContent = usuarioActivo;
    let casilla1F3 = document.createElement('td');
    casilla1F3.textContent = "configuracion.modoOscuro";
    let casilla2F3 = document.createElement('td');
    casilla2F3.textContent = typeof configuracion;
    let casilla3F3 = document.createElement('td');
    casilla3F3.textContent = configuracion.modoOscuro;
    fila1.prepend(casilla1F1, casilla2F1, casilla3F1);
    fila2.prepend(casilla1F2, casilla2F2, casilla3F2);
    fila3.prepend(casilla1F3, casilla2F3, casilla3F3);
}
function realizarOperacion() {
    
    // 1. BUCLE FOR CON 'VAR'
    for (var i = 0; i <= 10; i++) {
        // No es necesario realizar ninguna acción aquí.
        // El bucle simplemente incrementa 'i' hasta que llega a 11.
    }

    // Comprobación fuera del bucle:
    // 'var' NO tiene ámbito de bloque, tiene ámbito de función.
    // Esto significa que la variable 'i' sigue existiendo y es perfectamente accesible aquí.
    console.log("=== COMPROBACIÓN CON 'VAR' ===");
    console.log("La variable 'i' FUERA del bucle existe. Su valor final es:", i); 
    // Imprime: 11 (el valor que rompió la condición del bucle)


    // 2. BUCLE FOR CON 'LET'
    for (let j = 0; j <= 10; j++) {
        // Al igual que antes, no realizamos ninguna acción.
    }

    // Comprobación fuera del bucle:
    // 'let' SÍ tiene ámbito de bloque estricto.
    // La variable 'j' nació y murió dentro de las llaves del bucle.
    console.log("\n=== COMPROBACIÓN CON 'LET' ===");
    
    try {
        // Intentamos acceder a 'j' fuera de su bloque
        console.log("La variable 'j' FUERA del bucle es:", j);
    } catch (error) {
        // JavaScript lanzará un error porque 'j' no está definida en este ámbito
        console.log("Resultado con 'let': No se puede acceder a 'j'.");
        console.log("Error detectado:", error.message); 
        // Imprime: j is not defined
    }
}
function configurarModoOscuro(){
    configuracion.modoOscuro = true;
}