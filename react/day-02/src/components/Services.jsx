import ServiceCard from './ServiceCard.jsx'
import Section from './Section.jsx'

function Services() {
    return (
        <Section
            title="Nuestros servicios"
            description="Conoce nuestros servicios de barbería"
        >
            
            <ServiceCard
                name="Corte clásico"
                price={10000}
                duration={30}
                available={true}
            />

            <ServiceCard
                name="Degradado"
                price={12000}
                duration={45}
                available={true}
            />

            <ServiceCard
                name="Barba"
                price={6000}
                duration={20}
                available={false}
            />

            <ServiceCard
                name="Corte + Barba"
                price={16000}
                duration={60}
                available={true}
            />
        </Section>
    )
}

export default Services