//--------------------
// Declarar Variables
//--------------------

//Cambia el valor en algun momento
let edad = 23;

//no cambia el valor
const iva = 19.00;






//-----------------
//Tipos de datos
//-----------------


//String
const nombre = "Sebastian";

//number (Enteros y decimales)

const numero = 23;

//bigint (para numeros mas grandes, se agrega una n al final)

const numero_grande = 4324242342424242n;

//boolean (true o false)

const estado = true;

//Undefind (Variable declarada pero aun no se le ha asignado ningun valor)

let sinValor;

//null (Ausencia intencional de valor)

const usuario = null;

//symbol (Valores únicos e inmutables, usados principalmente como identificadores de propiedades en objetos para evitar colisiones)

const id = symbol("descripcion")





//-------------------------------------------
// Funciones tradicionales y arrow funcrions
//-------------------------------------------

//Tradiciaonales
//Se definen con la palabra clave function. Tienen su propio contexto this y soportan hoisting (pueden llamarse antes de ser declaradas en el archivo).

function suma(a, b) {
    return a + b;
}

//Asignada a una variable

const restar = function restar(a, b) {
    return a-b;
};

//Arrow functions
//Introducidas en ES6, ofrecen una sintaxis más corta. No tienen su propio this (heredan el del entorno donde fueron creadas) y no tienen hoisting.

const multiplicar = (a, b) => {
    return a * b;
};

//Retorno implicito (en una sola linea)
//Si la función solo devuelve una expresión, puedes omitir las llaves {} y la palabra return:

const dividir = (a, b) => a / b;

//Si hay un solo parametro los parentesis son opcionales
const duplicar = n => n * 2;


//-----------------
//Arrays
//-----------------

//Acesso
//Se accede a los elementos mediante su índice (empezando desde 0) o usando .at() (que admite índices negativos desde el final).

const frutas = ["manzana", "pera", "platano"];

frutas[0]; //manzana
frutas.at(-1); // "platano, ultimo elemento"


//Modificacion
//Puedes alterar elementos directamente por su índice o usar métodos integrados para agregar y quitar elementos.

frutas[1] = "uva"; //Reemplaza "pera" por "uva"
frutas.push("naranja"); // Agrega al final
frutas.unshift("fresa"); // Agrega al inicio
frutas.pop(); // elimina el ultimo
frutas.shift(); // elimina el primero

// Recorido de datos
//Los métodos funcionales modernos son la forma más limpia de recorrer y transformar arrays:

const numeros = [];

// for...of para ejecutar acciones simples por cada elemento
for (const num of numeros) {
    console.log(num);
}

//.forEach(); ejecuta una funcion por cada elemento (no delvuelve nada)
numeros.forEach(n => console.log(n * 2));

//.map() Crea un nuevo array transformando cada elemento
const dobles = numeros.map(n => n * 2); // [2, 4, 6, 8]

//.filter() crea un nuevo array solo con los elementos que cumplan una condicion
const pares = numeros.filter(n => n % 2 === 0); // [2, 4]
