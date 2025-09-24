import Header from '../components/Header'
import Footer from '../components/Footer'
import Services from '../components/Services'

export default function Home() {
  return (
    <div>
      <Header />
      <main>
        <h1>Ласкаво просимо до LIBdentalClinic</h1>
        <Services />
      </main>
      <Footer />
    </div>
  )
}