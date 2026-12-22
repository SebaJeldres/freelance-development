import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'
import Services from '../components/Services.jsx'
import Products from '../components/Products.jsx'

function Home() {
    return (
        <>
            <Header />

            <main>
                <Services />
                <Products />
            </main>

            <Footer />
        </>
    )
}

export default Home