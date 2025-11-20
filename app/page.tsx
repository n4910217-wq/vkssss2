import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { Services } from '../components/Services'
import { Contacts } from '../components/Contacts'
import { Footer } from '../components/Footer'

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Contacts />
      </div>
      <Footer />
    </main>
  )
}