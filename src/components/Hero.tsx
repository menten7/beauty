import { CalendarHeart, MapPin } from 'lucide-react'

/**
 * Hero-Section: großes, stimmungsvolles Bild, Headline mit Koblenz-Bezug,
 * Subline und Primär-Button "Termin buchen".
 */
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[88vh] items-center overflow-hidden"
    >
      {/* Hero-Hintergrundbild */}
      <img
        src="/placeholder-hero.jpg"
        alt="Braut mit natürlichem Make-up vor weichem, hellem Hintergrund"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      {/* Heller Verlauf für gute Lesbarkeit des Textes */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/80 to-cream/40 sm:to-transparent"
        aria-hidden="true"
      />

      <div className="container-narrow relative px-5 pt-28 pb-16 sm:px-8 sm:pt-32 lg:px-12">
        <div className="max-w-xl animate-fadeUp">
          <span className="eyebrow flex items-center gap-2">
            <MapPin size={14} aria-hidden="true" />
            Beauty-Studio in Koblenz
          </span>

          <h1 className="text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">
            {/* Geschütztes Leerzeichen vor dem Gedankenstrich, damit dieser
                nie allein in einer Zeile umbricht (Desktop & Mobile). */}
            Euer schönster Moment&nbsp;&ndash;
            <span className="block text-nude-dark">strahlend in Koblenz.</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">
            Braut-Make-up, Wimpernlifting &amp; Kosmetik für Hochzeiten und
            besondere Anlässe. Anna &amp; Diana verschönern euch persönlich,
            hochwertig und nahbar – für Koblenz, Mosel und den Westerwald.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#termin" className="btn-primary">
              <CalendarHeart size={18} aria-hidden="true" />
              Termin buchen
            </a>
            <a href="#leistungen" className="btn-secondary">
              Leistungen entdecken
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
