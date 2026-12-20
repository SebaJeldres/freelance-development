
const formatter = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP"
})

function ServiceCard() {

        const service = {
        id: 1,
        name: "Corte clásico",
        price: 10000,
        duration: 30,
        available: false
    }

    const discountRate = 0.1;
    const discountedPrice = service.price * (1 - discountRate);

    return (
        <article>
            <h2>{service.name}</h2>
            <p>{formatter.format(service.price)}</p>
            <p>{service.duration} minutos</p>
            <p>{service.available ? "Disponible" : "No disponible"}</p>
            <p>Precio con descuento: {formatter.format(discountedPrice)}</p>
        </article>
    )
}

export default ServiceCard