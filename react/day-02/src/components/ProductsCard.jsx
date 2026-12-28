import Card from './Card.jsx'

const formatter = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP"
})

function ProductsCard({name, price, category, available, discount = 0}) {


    const discountedPrice = price * (1 - discount);

    return (
        <Card>
            <p>{category}</p>
            <h2>{name}</h2>

            {discount > 0 ? (
                <>
                    <p>{formatter.format(discountedPrice)}</p>
                    <del>{formatter.format(price)}</del>
                    <p>-{discount * 100}%</p>
                </>
            ) : (
                <p>{formatter.format(price)}</p>
            )}

            <p>{available ? "Disponible" : "Agotado"}</p>
        </Card>
    )
}

export default ProductsCard