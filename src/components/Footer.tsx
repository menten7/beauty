import { Instagram, Mail, Phone } from 'lucide-react'

const footerLinks = [
  { label: 'Über uns', href: '#ueber-uns' },
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Rezensionen', href: '#rezensionen' },
  { label: 'Termin buchen', href: '#termin' },
  { label: 'Kontakt', href: '#standort' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-cream">
      <div className="container-narrow px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Marke */}
          <div>
            <p className="font-serif text-2xl font-semibold">
              Anna <span className="text-gold">+</span> Diana
              <span className="ml-1 text-sm font-normal tracking-[0.3em] text-cream/70">
                BEAUTY
              </span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">
              Braut-Make-up &amp; Kosmetik für eure schönsten Momente – mitten in
              Koblenz, für die ganze Region Rhein-Mosel.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer-Navigation">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social & Kontakt */}
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
              Folgt uns
            </h2>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-gold hover:text-ink"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
              <a
                href="mailto:hallo@anna-diana-beauty.de"
                aria-label="E-Mail schreiben"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-gold hover:text-ink"
              >
                <Mail size={20} aria-hidden="true" />
              </a>
              <a
                href="tel:+4926112345678"
                aria-label="Anrufen"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-gold hover:text-ink"
              >
                <Phone size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Untere Leiste mit Platzhalter-Rechtslinks */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row">
          <p>© {year} Anna + Diana Beauty. Alle Rechte vorbehalten.</p>
          <nav aria-label="Rechtliches" className="flex gap-6">
            {/* TODO: Platzhalter-Links durch echte Seiten ersetzen */}
            <a href="#impressum" className="transition-colors hover:text-gold">
              Impressum
            </a>
            <a href="#datenschutz" className="transition-colors hover:text-gold">
              Datenschutz
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
