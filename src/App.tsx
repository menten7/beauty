import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Reviews from './components/Reviews'
import Booking from './components/Booking'
import Location from './components/Location'
import Footer from './components/Footer'
import MobileBookingButton from './components/MobileBookingButton'

/**
 * One-Page-Website für "Anna + Diana Beauty" in Koblenz.
 * Aufbau strikt nach Sections, jede Section als eigene Komponente.
 */
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Reviews />
        <Booking />
        <Location />
      </main>
      <Footer />
      {/* Sticky "Termin buchen" am unteren Rand – nur auf dem Handy */}
      <MobileBookingButton />
    </>
  )
}
