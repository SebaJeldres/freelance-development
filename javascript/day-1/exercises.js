const services = [
    {
        id: 1,
        name: "Corte clásico",
        price: 10000,
        duration: 30,
        available: true
    },
    {
        id: 2,
        name: "Degradado",
        price: 12000,
        duration: 45,
        available: true
    },
    {
        id: 3,
        name: "Barba",
        price: 6000,
        duration: 20,
        available: false
    },
    {
        id: 4,
        name: "Corte + Barba",
        price: 16000,
        duration: 60,
        available: true
    }
];


//Obtener un array que contenga solamente los nombres de los servicios.
const nombres = services.map(ser => ser.name);
console.log(nombres);


//Obtener únicamente los servicios disponibles.
const disponibles = services.filter(ser => ser.available);
console.log(disponibles);

//Encontrar el servicio cuyo ID sea 3.
const id_3 = services.find(ser => ser.id == 3);
console.log(id_3);
console.log("revisa aca")

//Calcular la suma de los precios de todos los servicios.
const total = services.reduce((acumulador, ser) => {
    return acumulador + ser.price;
}, 0);
console.log(total);

//Mostrar cada servicio junto con su precio mediante una cadena de texto.
const serviceList = services.map(service => `${service.name}: $${service.price}`);
console.log(serviceList);

//Agregar un servicio nuevo sin modificar el array original.
const nuevoServices = [...services,
    {
        id: 5,
        name: "Rapado",
        price: 1000,
        duration: 34,
        available: true
    }
 ]

 console.log(nuevoServices);

 //Crear una función que reciba un precio máximo y devuelva los servicios que no superen ese precio.

function maximo(priceMax) {
    return services
    .filter(service => service.price <= priceMax )
    .map(service => service.name);
}

const priceMax = 16000;
const matchingServices = maximo(priceMax);

console.log(matchingServices);