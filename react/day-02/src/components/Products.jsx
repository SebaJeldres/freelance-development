import ProductsCard from './ProductsCard.jsx'
import Section from './Section.jsx'


function Products() {
    return (
        <Section
            title="Nuestros productos"
        >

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
        </Section>
    )
}

export default Products