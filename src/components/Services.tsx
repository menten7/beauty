import {
  Crown,
  Sparkles,
  Eye,
  Palette,
  Brush,
  type LucideIcon,
} from 'lucide-react'
import Reveal from './Reveal'

interface Service {
  icon: LucideIcon
  title: string
  description: string
  price: string
}

// Leistungen als Daten – so bleibt die Darstellung schlank und wartbar.
const services: Service[] = [
  {
    icon: Crown,
    title: 'Braut-Make-up & Styling',
    description:
      'Euer perfekter Look für den großen Tag – inklusive ausführlichem Probetermin, damit am Hochzeitsmorgen alles entspannt sitzt.',
    price: 'inkl. Probetermin · Preis auf Anfrage',
  },
  {
    icon: Sparkles,
    title: 'Make-up für Anlässe',
    description:
      'Ob Fest, Foto-Shooting oder Abiball – ein typgerechtes Make-up, das den ganzen Abend hält und perfekt zu eurem Anlass passt.',
    price: 'ab 49 €',
  },
  {
    icon: Eye,
    title: 'Wimpernlifting',
    description:
      'Sanfter Schwung für eure eigenen Wimpern – ganz ohne Extensions. Wirkt natürlich, wach und hält mehrere Wochen.',
    price: 'ab 45 €',
  },
  {
    icon: Brush,
    title: 'Augenbrauenlifting / Brow Lamination',
    description:
      'Volle, definierte Brauen in Form gebracht. Für einen gepflegten, modernen Augenaufschlag mit Wow-Effekt.',
    price: 'ab 39 €',
  },
  {
    icon: Palette,
    title: 'Wimpern- & Augenbrauenfärben',
    description:
      'Ergänzend zum Lifting: intensive Farbe für mehr Ausdruck – auch ganz ohne Mascara perfekt in Szene gesetzt.',
    price: 'ab 15 €',
  },
  {
    icon: Brush,
    title: 'Brauen formen',
    description:
      'Präzises Zupfen und Formen, abgestimmt auf eure Gesichtszüge – die Basis für einen harmonischen Gesamteindruck.',
    price: 'ab 12 €',
  },
]

/**
 * Leistungen als Karten-Grid mit Icons.
 * Mobile: einspaltig, ab sm zweispaltig, ab lg dreispaltig.
 */
export default function Services() {
  return (
    <section id="leistungen" className="section-padding bg-cream-dark/60">
      <div className="container-narrow">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">Leistungen</span>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Schönheit für eure besonderen Momente
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Von der Braut bis zum festlichen Anlass – wir bieten euch das
            komplette Verwöhnprogramm für Make-up und Brauen- &amp;
            Wimpern-Styling.
          </p>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Reveal as="li" key={service.title} delay={index * 80}>
                <article className="group flex h-full flex-col rounded-2xl bg-cream p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-nude-light text-nude-dark transition-colors group-hover:bg-nude group-hover:text-white">
                    <Icon size={24} aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                    {service.description}
                  </p>
                  <p className="mt-4 text-sm font-medium text-gold-dark">
                    {service.price}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
