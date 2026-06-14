import { useEffect, useState } from 'react'
import { CalendarHeart } from 'lucide-react'

/**
 * Dauerhaft erreichbarer "Termin buchen"-Button am unteren Rand –
 * nur auf dem Handy sichtbar (ab lg ausgeblendet, dort reicht die Navbar).
 * Erscheint, sobald die Hero-Section verlassen wurde, und verschwindet
 * im Buchungsbereich, um den Button dort nicht zu doppeln.
 */
export default function MobileBookingButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const scrolledPastHero = window.scrollY > window.innerHeight * 0.6

      // Im Terminbereich ausblenden – dort ist die Buchung ohnehin sichtbar.
      const booking = document.getElementById('termin')
      let inBooking = false
      if (booking) {
        const rect = booking.getBoundingClientRect()
        inBooking = rect.top < window.innerHeight && rect.bottom > 0
      }

      setVisible(scrolledPastHero && !inBooking)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-4 transition-all duration-300 lg:hidden ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <a
        href="#termin"
        className="btn-primary w-full shadow-soft"
        // zusätzlicher Hintergrund, damit der Button über Inhalten gut steht
        style={{ boxShadow: '0 12px 30px -8px rgba(140,110,90,0.45)' }}
      >
        <CalendarHeart size={18} aria-hidden="true" />
        Termin buchen
      </a>
    </div>
  )
}
