import { MapPin, Phone, Mail, Instagram, Clock } from 'lucide-react'
import Reveal from './Reveal'

// Öffnungszeiten (Platzhalter – anpassen)
const openingHours = [
  { day: 'Montag – Freitag', time: '09:00 – 19:00 Uhr' },
  { day: 'Samstag', time: '09:00 – 16:00 Uhr' },
  { day: 'Sonntag & Feiertage', time: 'nach Vereinbarung' },
]

/**
 * Standort & Kontakt: Adresse, Google-Maps-Embed (Platzhalter),
 * Telefon, E-Mail, Instagram und Öffnungszeiten.
 */
export default function Location() {
  return (
    <section id="standort" className="section-padding bg-cream-dark/60">
      <div className="container-narrow">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">Standort &amp; Kontakt</span>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Besucht uns in Koblenz
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Mitten in Koblenz – gut erreichbar aus der gesamten Region
            Rhein-Mosel, dem Westerwald und entlang der Mosel.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Kontaktdaten */}
          <Reveal>
            <div className="flex h-full flex-col gap-6 rounded-2xl bg-cream p-6 shadow-card sm:p-8">
              <div className="flex items-start gap-4">
                <MapPin size={22} className="mt-1 shrink-0 text-nude-dark" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">Adresse</h3>
                  <p className="text-sm text-ink-soft">
                    {/* TODO: echte Adresse eintragen */}
                    Musterstraße 12
                    <br />
                    56068 Koblenz
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone size={22} className="mt-1 shrink-0 text-nude-dark" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">Telefon</h3>
                  <a
                    href="tel:+4926112345678"
                    className="text-sm text-ink-soft transition-colors hover:text-gold-dark"
                  >
                    {/* TODO: echte Nummer eintragen */}
                    +49 261 123 456 78
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail size={22} className="mt-1 shrink-0 text-nude-dark" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">E-Mail</h3>
                  <a
                    href="mailto:hallo@anna-diana-beauty.de"
                    className="text-sm text-ink-soft transition-colors hover:text-gold-dark"
                  >
                    {/* TODO: echte E-Mail eintragen */}
                    hallo@anna-diana-beauty.de
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Instagram size={22} className="mt-1 shrink-0 text-nude-dark" aria-hidden="true" />
                <div>
                  <h3 className="font-semibold">Instagram</h3>
                  <a
                    href="https://instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-soft transition-colors hover:text-gold-dark"
                  >
                    {/* TODO: echtes Instagram-Profil verlinken */}
                    @anna.diana.beauty
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock size={22} className="mt-1 shrink-0 text-nude-dark" aria-hidden="true" />
                <div className="w-full">
                  <h3 className="font-semibold">Öffnungszeiten</h3>
                  <ul className="mt-1 space-y-1 text-sm text-ink-soft">
                    {openingHours.map((entry) => (
                      <li
                        key={entry.day}
                        className="flex flex-wrap justify-between gap-x-4"
                      >
                        <span>{entry.day}</span>
                        <span className="font-medium text-ink">{entry.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Google-Maps-Embed (Platzhalter) */}
          <Reveal delay={120}>
            <div className="h-full overflow-hidden rounded-2xl shadow-card">
              {/*
                TODO: Google-Maps-Embed einbinden.
                In Google Maps -> Teilen -> "Karte einbetten" den iframe-Code kopieren
                und das src-Attribut hier ersetzen.
              */}
              <iframe
                title="Standort von Anna + Diana Beauty in Koblenz auf Google Maps"
                src="https://www.openstreetmap.org/export/embed.html?bbox=7.55%2C50.34%2C7.62%2C50.37&layer=mapnik"
                className="h-full min-h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
