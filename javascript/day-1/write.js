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


//---------------
//Objetos
//---------------

//Acesso
//Se puede acceder usando notación de punto (cuando conoces el nombre exacto de la propiedad) o notación de corchetes (útil para nombres dinámicos o con espacios).

const user = {
    nombre: "Laura",
    edad: 28,
    rol: "admin"
};


user.nombre; // "Laura"
usuario["edad"]; // 28

const clave = "rol";
usuario[clave];  //admin


//Modificacion
//Puedes cambiar valores existentes, agregar nuevas propiedades o eliminarlas.

user.edad = 29; // modifica prioridad existente
user.pais = "Chile"; // agrega una nueva propiedad
delete user.rol; //elimina una propiedad


//Recorrido de datos
//Los objetos no son iterables directamente, por lo que se convierten sus claves o valores en arrays usando Object.* o se usa for...in.

//objetc.keys() / object.values() / object.entries()
object.keys(user); //["nombre", "edad", "pais"]
object.values(user); // ["Laura", "29", "Chile"]

//Recorrer clave y valor al mismo tiempo (recomendado)
for (const [clave, valor] of object.entries(user)) {
    console.log('${clave}: ${valor}');
}

//for...in recorre las claves del objeto
for (const clave in user) {
    console.log(clave, user[clave]);
}


//--------------------
//Metodos de arrays
//--------------------

//Los métodos map(), filter(), find() y reduce() son herramientas funcionales fundamentales en JavaScript. Todos recorren un array sin modificar el original (inmutabilidad) y reciben una función callback.

const productos = [
  { id: 1, nombre: "Teclado", precio: 50, stock: true },
  { id: 2, nombre: "Mouse", precio: 25, stock: false },
  { id: 3, nombre: "Monitor", precio: 200, stock: true },
  { id: 4, nombre: "Audífonos", precio: 80, stock: true }
];


//.map() Transformar elementos

//obtener solo los nombres en mayusculas
const nombres = productos.map(prod => prod.nombre.toUpperCase());
//Resultado ["TECLADO", "MOUSE", "MONITOR". "AUDIFONOS"]


//.filter() Filtrar multiples elementos
const disponibles = productos.filer(prod => prod.stock && prod.precio > 30);
// Resultado [{ id: 1, ... }, { id: 3, ... }, { id: 4, ... }]

//.find Buscar un unico elemento
const monitor = productos.find(prod => prod.id === 3);
// Resultado: { id: 3, nombre: "Monitor", precio: 200, stock: true }


//.reduce() Acumular en un solo valor
const total = productos.reduce((acumulador, prod) => {
    return acumulador + prod.precio;
}, 0);
// Resultado: 355


//---------------------------
// Destructuracion de objetos
//---------------------------

//Se utilizan llaves {} y el nombre de la variable debe coincidir con la clave de la propiedad del objeto. El orden no importa.

const persona = {
    nombre: "Sebastian",
    edad: 23,
    pais: "Chile"
};

//Extraccion basica
//const {nombre, edad} = persona;

console.log(nombre);
console.log(edad);

//Caracteristicas utiles en objetos

//Renombrar variables: usa dos puntos : si quieres darle otro nombre a la variable
const {nombre: nombreUsuario} = persona ;
console.log(nombreUsuario);

//Valores por defecto: usa = por su la propiedad no existe o es undefined
const {rol = "invitado"} = persona;
console.log(rol);

//objetos anidados
const empleado = {id: 1, contacto: {email: "sebastian@gmail.com"}};
const {contacto: {email}} = empleado;
console.log(email);



//-------------------------
//Destructuracion de arrays
//-------------------------

//Se utilizan corchetes [] y la extracción depende estrictamente de la posición (índice) del elemento. Puedes darle cualquier nombre a las variables.

const colores = ["rojo", "verde", "azul", "amarillo"];

//extraccion por posicion
const [primero, segundo] = colores;
console.log(primero);
console.log(segundo);


//omitir elementos
const [, , tercero] = colores;
console.log(tercero);

//Operador rest(...) Agrupa el resto de los elementos enm un nuevo array
const [principal, ...otrosColores] = colores;
consoles.log(otrosColores); // ["verde", "azul", "amarillo"]

//intercambiar variables sin variable temporal
let a = 1, b = 2;
[a, b] = [b, a]; //a = 2, b = 1



//-------------------------------------------
//Destructuracion en parametros de funciones
//-------------------------------------------

//Es muy común destructurar objetos directamente en los argumentos de una función para evitar escribir objeto.propiedad repetidamente.

const producto = {titulo: "laptop", precio: 950};

function mostrarResumen({titulo, precio}) {
    console.log(`${titulo}: $${precio}`);
}

mostrarResumen(producto); //"laptop: $950"


//----------------------
//Operador Spread
//----------------------

//permite expandir los elementos de un iterable (como un array o string) o las propiedades de un objeto en lugares donde se esperan múltiples elementos o pares clave-valor. Es la herramienta principal para copiar y combinar datos de forma inmutable.

//En arrays Evita modificar el array original por referencia

const originales = [];
const copia = [...originales];

copia.push(4);
console.log(originales);
console.log(copia);

//Combinar y agregar elementos, permite unir varios arrays o insertar nuevos valores en cualquier posicion
const frutas = ["manzana", "pera"];
const verduras = ["lechuga", "tomate"];

const comida = [...frutas, "pan", ...verduras];
//Resultado: ["manzana", "pera", "pan", "lechuga", "tomate"]


//En objetos 
//Copiar un objeto (copia superficial): Crea un nuevo objeto independiente en memoria.
//const usuario = {nombre: "diego", rol: "user"};
const copiaUsuario = {...usuario};


//Combinar y sobreescribir propiedades
//Si dos objetos tienen la misma propiedad, prevalece la última en escribirse (de izquierda a derecha).

const datosBase = { nombre: "Diego", edad: 30, rol: "User" };
const actualizacion = { edad: 31, pais: "Chile" };

const perfilCompleto = { ...datosBase, ...actualizacion, activo: true };
// Resultado: { nombre: "Diego", edad: 31, rol: "User", pais: "Chile", activo: true }



//--------------------
//Templates literals
//--------------------

// son cadenas de texto definidas con comillas invertidas o backticks (` `) en lugar de comillas simples o dobles. Permiten insertar variables, expresiones y crear textos multilínea de manera limpia.

//Interpolacion de variables y expresiones
//Usa la sintaxis ${expresión} para incrustar cualquier valor, operación matemática o llamada a función dentro del texto.

const ProductoV = "cafe";
const precio = 2500;
const cantidad = 2;

//forma moderna (template literal)
const mensaje = `Compraste ${cantidad} unidades de ${producto}. Total: $${precio * cantidad}`;

//También puedes usar operadores ternarios o funciones dentro de ${}:
const stock = 0;
console.log(`Estado: ${stock > 0 ? "Disponible" : "Agotado"}`);


//Cadenas multilineas
//Permiten escribir saltos de línea directamente en el código sin necesidad de usar \n ni concatenar con +.

const tarjetaHtml = `
  <div class="card">
    <h2>${producto}</h2>
    <p>Precio: $${precio}</p>
  </div>
`;

//Nota: Todos los espacios en blanco y saltos de línea dentro de las comillas invertidas se conservan literalmente

//Tagged Templates (uso avanzado)
//Permiten procesar un template literal mediante una función antes de generar el string final. Es muy usado en librerías (como styled-components o consultas SQL seguras).

function resaltar(cadenas, ...valores) {
  return cadenas.reduce((acc, texto, i) => 
    `${acc}${texto}${valores[i] ? `[${valores[i]}]` : ""}`, ""
  );
}

//const usuario = "Camila";
//const rol = "Admin";

console.log(resaltar`Usuario ${usuario} con rol ${rol}`);
// Resultado: "Usuario [Camila] con rol [Admin]"


//-------------------------
//Exportaciones nombradas
//-------------------------

//Permiten exportar múltiples variables, funciones o clases desde un mismo archivo. Al importarlas, debes usar el mismo nombre entre llaves {}.

//matematicas,js
export const PI = 3.1416;

export function sumar(a, b) {
    return a + b;
}

export const restar2 = (a, b) => a - b;

//app.js
import { PI, sumar, restar as sustraer } from "./matematicas.js";

console.log(sumar(5, 3));     // 8
console.log(sustraer(10, 4)); // 6 (renombrado con 'as')


//------------------------
//Exportacion por defecto 
//------------------------

//Cada archivo puede tener una sola exportación por defecto. Al importarla, no se usan llaves {} y puedes darle el nombre que prefieras.

//usuario.js
export default class Usuario {
    constructor(nombre) {
        this.nombre = nombre;
    }
}

//app.js
import MiUsuario from "./usuario.js";

const user = new MiUsuario("elena");


//-------------------------------
//Combinar ambas e importar todo
//-------------------------------


//combinando default y named en una linea
import MiUsuario, { rolPorDefecto } from "./usuario.js";

//importar todo el modulo como un objeto
import * as Mate from "./matematicas.js";
console.log(Mate.pi);
console.log(Mate.sumar(2, 3));