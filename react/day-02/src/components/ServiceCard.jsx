
import Card from './Card.jsx'

const formatter = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP"
})

function ServiceCard({name, price, duration, available}) {


    const discountRate = 0.1;
    const discountedPrice = price * (1 - discountRate);

    return (
        <Card>
            <h2>{name}</h2>
            <p>{formatter.format(price)}</p>
            <p>{duration} minutos</p>
            <p>{available ? "Disponible" : "No disponible"}</p>
            <p>
                Precio con descuento: {formatter.format(discountedPrice)}
            </p>
        </Card>
    )
}

export default ServiceCard