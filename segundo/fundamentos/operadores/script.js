function calculos() {
    const numero1 = parseFloat(document.getElementById("numero1").value);
    const numero2 = parseFloat(document.getElementById("numero2").value);
    const texto = document.getElementById("textoMostrar").value;
    //Parte 4
    if (isNaN(numero1) || isNaN(numero2) || texto == "") {
        console.error("Los datos introducidos no son correctos.");
        alert("Los datos introducidos no son correctos.");

    } else {

        let comparacion;
        let suma = numero1 + numero2;
        console.log("El resultado de la suma es: " + suma);
        suma += 10;
        console.log("El resultado de la suma + 10 es: " + suma);
        let resta = numero1 - numero2;
        console.log("El resultado de la resta es: " + resta);
        resta += 10;
        console.log("El resultado de la resta + 10 es: " + resta);
        let multiplicacion = numero1 * numero2;
        console.log("El resultado de la multiplicacion es: " + multiplicacion);
        multiplicacion += 10;
        console.log("El resultado de la multiplicacion + 10 es: " + multiplicacion);
        let division = numero1 / numero2;
        console.log("El resultado de la division es: " + division);
        division += 10;
        console.log("El resultado de la division + 10 es: " + division);
        let modulo = numero1 % numero2;
        console.log("El resultado de el modulo es: " + modulo);
        modulo += 10;
        console.log("El resultado de el modulo + 10 es: " + modulo);
        let exponienciacion = numero1 ^ numero2;
        console.log("El resultado de la exponienciacion es: " + exponienciacion);
        exponienciacion += 10;
        console.log("El resultado de la exponienciacion + 10 es: " + exponienciacion);
        const datosResueltos = document.createElement("div");
        //Parte 2
        if (numero1 < numero2) {
            comparacion = "El segundo numero es mayor al primero."
        } else if (numero1 > numero2) {
            comparacion = "El segundo numero es menor al primero."
        } else if (numero1 == numero2) {
            comparacion = "Los 2 numeros son iguales"
        }
        console.log(comparacion);
        //Parte 3
        let textoMayorMenor;
        if (texto.length > "JavaScript".length) {
            textoMayorMenor = "La palabra es mas larga que JavaScript";
        } else if (texto.length < "JavaScript".length) {
            textoMayorMenor = "La palabra es menos larga que JavaScript";
        } else textoMayorMenor = "Son igual de largas"
        console.log("Bienvenido " + texto);
        console.log(textoMayorMenor);
        //Parte 5
        let parte5;
        parte5 = "El formato del numero 1 es: " + typeof (numero1) + " del numero2: " + typeof (numero2) + " y el texto: " + typeof (texto);
        console.log(parte5);
        //Parte6
        let parte6 = numero1 == 0 ? "Número 1 es positivo" : "Número 1 es negativo o cero";
        console.log(parte6);
        //Parte7
        let parte7;
        class Usuario{
            constructor(nombre){
                this.nombre= nombre;
            }
        }
        const nuevoUsuario= new Usuario(texto);
        parte7= "¿Es un  usuario el texto? "+ (nuevoUsuario instanceof Usuario);
        console.log(parte7);

        const resultados = document.createElement("p");
        resultados.innerText = "El resultado de la suma + 10 es: " + suma +
            "\n\nEl resultado de la resta + 10 es: " + resta +
            "\n\nEl resultado de la multiplicacion + 10 es: " + multiplicacion +
            "\n\nEl resultado de la division + 10 es: " + division +
            "\n\nEl resultado de el modulo + 10 es: " + modulo +
            "\n\nEl resultado de la exponienciacion + 10 es: " + exponienciacion +
            "\n\n" + comparacion +
            "\n\nBienvenido: " + texto +
            "\n" + textoMayorMenor +
            "\n\n" + "El formato del numero 1 es: " + typeof (numero1) + " del numero2: " + typeof (numero2) + " y el texto: " + typeof (texto)+
            "\n\n"+parte6+
            "\n\n"+parte7;
        datosResueltos.appendChild(resultados);
        document.body.appendChild(datosResueltos);
    }
}