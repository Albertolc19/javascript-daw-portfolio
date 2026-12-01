
// 1. Declaración de variables
let edad = 19;
let pi = 3.14159;

// 2. Operaciones

// Dividir la edad entre 0
console.log(edad / 0);

// Multiplicar un texto por 2
console.log("Hola" * 2);

let numero1 = 1234567890123456789012345678901234567890n;
let numero2 = BigInt("1234567890123456789012345678901234567890");

// Se muesta el mismo resultado.
console.log(numero1);
console.log(numero2);
//Los 2 se guardaron como BigInt
console.log(typeof(numero1));
console.log(typeof(numero2));
console.log(numero1+100n);
console.log(numero2*2n);
// 5. Explicación:
// Ambas formas tienen en común que permiten crear variables de tipo BigInt,
// que sirven para almacenar números enteros de gran tamaño.

// Se utiliza BigInt en lugar de Number porque Number tiene un límite
// de precisión para representar números enteros (hasta 2^53 - 1).
// BigInt permite trabajar con números enteros mucho más grandes sin perder precisión.

let nombre = "Alberto";
let apellido = "Lopez";

let saludo1 = "Hola, soy " + nombre + " " + apellido;
console.log(saludo1);

// Backticks (plantillas literales)
let saludo2 = `Hola, soy ${nombre} ${apellido}`;
console.log(saludo2);

// 3. Intentar modificar el primer carácter
nombre[0] = "J";
console.log(nombre);

let nuevoNombre = "";

for (let i = 0; i < nombre.length; i++) {
    if (i === 0) {
        nuevoNombre += "J";
    } else {
        nuevoNombre += nombre[i];
    }
}

console.log(nuevoNombre);

//La principal diferencia es que en el primero intento cambiar de un objeto completo y en el segundo se separa por las silabas para cambiar solo la necesaria.
// Con el use scripty te salen los errores y se para el codigo y sino se lo traga.

let mayorEdad = true;

if (mayorEdad) {
    console.log("Puedes votar");
} else {
    console.log("No puedes votar");
}
// Operador AND (&&): las dos condiciones deben ser verdaderas.
let edad1 = 19;
let tieneDNI = true;

console.log(edad1 >= 18 && tieneDNI); // true

// Operador OR (||): basta con que una condición sea verdadera.
let tieneEntrada = false;
let estaInvitado = true;

console.log(tieneEntrada || estaInvitado); // true

// Operador NOT (!): invierte el valor booleano.
let estaLloviendo = false;

console.log(!estaLloviendo); // true

// Pruebas con null, undefined y números.
let valor1 = null;
let valor2 = undefined;
let numero = 10;

console.log(Boolean(valor1)); // false
console.log(Boolean(valor2)); // false
console.log(Boolean(numero)); // true

// Combinaciones en condiciones.
console.log(null || "Hola");       // "Hola"
console.log(undefined && true);    // undefined
console.log(!null);                // true
console.log(!undefined);           // true
console.log(numero && true);       // true

// CONVERSIÓN EXPLÍCITA

// 1. Convertir "100.50" utilizando Number(), parseInt() y parseFloat()

let numeros = "100.50";

console.log(Number(numeros));   
console.log(parseInt(numeros));    
console.log(parseFloat(numeros));  


// 2. Convertir true a número utilizando Number()

let valorBooleano = true;

console.log(Number(valorBooleano)); 
//El resultado seria 1
// COERCIÓN Y CONVERSIÓN

// 1. Coerción implícita
let a = "100";
let b = 50;

// 2. Realizar operaciones

console.log(a + b); // "10050" -> Concatena las cadenas
console.log(a - b); // 50 -> Convierte "100" en número
console.log(a * b); // 5000 -> Convierte "100" en número

// 3. Comparaciones entre tipos diferentes

console.log(true == "1");  // true
console.log(true === "1"); // false


// 4. Comprobación de valores NaN

let valores = [NaN, "Hola", "123", undefined, null, true];

for (let valor of valores) {
    console.log("Valor:", valor);
    console.log("isNaN:", isNaN(valor));
    console.log("Number.isNaN:", Number.isNaN(valor));
}

// Resultados esperados:
// NaN        -> true / true
// "Hola"     -> true / false
// "123"      -> false / false
// undefined  -> true / false
// null       -> false / false
// true       -> false / false


// 5. Conversión explícita de valores complejos

// Convertir un número en cadena

let numeroCadena = 150;

console.log(String(numeroCadena)); // "150"


// Convertir null en número

let valorNull = null;

console.log(Number(valorNull)); // 0


// Convertir "150px" y "25.75 euros"

let cadena1 = "150px";
let cadena2 = "25.75 euros";

console.log(Number(cadena1));      // NaN
console.log(parseInt(cadena1));    // 150
console.log(parseFloat(cadena1));  // 150

console.log(Number(cadena2));      // NaN
console.log(parseInt(cadena2));    // 25
console.log(parseFloat(cadena2));  // 25.75


// Convertir un array vacío y un objeto vacío en booleanos

let array = [];
let objeto = {};

console.log(Boolean(array));  // true
console.log(Boolean(objeto)); // true



// ==========================================
// APARTADO 3: TIPOS ESPECIALES
// ==========================================

// 1. Symbol

let simbolo1 = Symbol("identificador");
let simbolo2 = Symbol("identificador");

console.log(simbolo1);
console.log(simbolo2);

console.log(simbolo1 === simbolo2); // false


// 2. undefined y null

// Variable sin asignar

let variable1;

// Variable con ausencia intencionada de valor

let variable2 = null;

console.log(variable1); // undefined
console.log(variable2); // null


// Función con tres parámetros

function mostrarDatos(nombre, edad, ciudad) {
    console.log(nombre);
    console.log(edad);
    console.log(ciudad);
}

// Proporcionamos únicamente un argumento

mostrarDatos("Alberto");

// Resultado:
// Alberto
// undefined
// undefined


// Comparación estricta y débil entre undefined y null

console.log(undefined === null); // false
console.log(undefined == null);  // true
