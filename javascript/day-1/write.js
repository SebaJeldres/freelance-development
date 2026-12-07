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