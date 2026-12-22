import ProductsCard from './ProductsCard.jsx'

function Products() {
    return (
        <section>
            <h2>Nuestros Productos</h2>

            <ProductsCard
                name="Hamburguesa clásica"
                price={5990}
                category="Hamburguesas"
                available={true}
                discount={0.1}
            />

            <ProductsCard
                name="Hamburguesa doble"
                price={8990}
                category="Hamburguesas"
                available={true}
                discount={0.15}
            />

            <ProductsCard
                name="Papas Fritas"
                price={2990}
                category="Acompañamientos"
                available={false}
                discount={0.0}
            />

            <ProductsCard
                name="Combo familiar"
                price={19990}
                category="Combos"
                available={true}
                discount={0.2}
            />
        </section>
    )
}

export default Products