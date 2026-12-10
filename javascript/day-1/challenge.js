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


//La función debe buscar:
// servicio solicitado
// comprobar si existe
// validar su disponibilidad
// devolver un objeto con la información de la reserva.

function createReservation(serviceId, customerName) {
    if (typeof customerName !== "string" || customerName.trim() === "") {
        console.log("El nombre del cliente no puede estar vacío");
        return null;
    }

    const cleanCustomerName = customerName.trim();
    const serviceCustomer = services.find(service => service.id == serviceId);

    if (!serviceCustomer) {
        console.log(`No se encontró un servicio con el id ${serviceId}`);
        return null;
    }

    if (!serviceCustomer.available) {
        console.log(`El servicio ${serviceCustomer.name} no esta disponible`);
        return null;
    }

    console.log(`El servicio ${serviceCustomer.name} esta disponible`);

    const reservation = {
        customer: cleanCustomerName,
        service: serviceCustomer.name,
        total: serviceCustomer.total ?? serviceCustomer.price ?? 0,
        duration: serviceCustomer.duration,
        status: "confirmed"
    };

    return reservation;
}


const Reserva = createReservation(2, "Sebastian");