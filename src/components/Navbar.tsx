import { useEffect, useState } from 'react'
import { Menu, X, CalendarHeart } from 'lucide-react'

// Anker-Links der One-Page-Navigation
const navLinks = [
  { label: 'Über uns', href: '#ueber-uns' },
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Rezensionen', href: '#rezensionen' },
  { label: 'Kontakt', href: '#standort' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Dezenter Schatten / Hintergrund, sobald gescrollt wird
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream/90 shadow-soft backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="container-narrow flex items-center justify-between px-5 py-3 sm:px-8 lg:px-12"
        aria-label="Hauptnavigation"
      >
        {/* Logo / Name */}
        <a
          href="#hero"
          className="font-serif text-xl font-semibold tracking-wide text-ink sm:text-2xl"
        >
          Anna <span className="text-gold-dark">+</span> Diana
          <span className="ml-1 text-sm font-normal tracking-[0.3em] text-ink-soft">
            BEAUTY
          </span>
        </a>

        {/* Desktop-Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-ink-soft transition-colors hover:text-gold-dark"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#termin" className="btn-primary">
            <CalendarHeart size={18} aria-hidden="true" />
            Termin buchen
          </a>
        </div>

        {/* Mobile: fester Termin-Button + Burger */}
        <div className="flex items-center gap-2 lg:hidden">
          <a href="#termin" className="btn-primary !px-4 !py-2 text-xs">
            <CalendarHeart size={16} aria-hidden="true" />
            Termin
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-nude-light"
            aria-label={isOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile-Menü (Burger) */}
      <div
        id="mobile-menu"
        className={`overflow-hidden bg-cream/95 backdrop-blur-md transition-[max-height] duration-300 lg:hidden ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 pb-5 pt-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex min-h-[44px] items-center border-b border-nude-light/60 text-base font-medium text-ink-soft transition-colors hover:text-gold-dark"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
