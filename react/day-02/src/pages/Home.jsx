import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import ServiceCard from '../components/ServiceCard.jsx'

function Home() {
    return (
        <>
            <Header />

            <main>
                <ServiceCard />
            </main>

            <Footer />
        </>
    )
}

export default Home