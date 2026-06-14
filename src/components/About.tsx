import { Heart, Sparkles } from 'lucide-react'
import Reveal from './Reveal'

/**
 * "Über uns": Das Duo Anna & Diana wird persönlich vorgestellt.
 * Auf dem Handy einspaltig, ab md zweispaltig (Text + Bilder).
 */
export default function About() {
  return (
    <section id="ueber-uns" className="section-padding bg-cream">
      <div className="container-narrow grid items-center gap-10 md:grid-cols-2 lg:gap-16">
        {/* Bilder von Anna & Diana */}
        <Reveal className="order-1 md:order-none">
          <div className="grid grid-cols-2 gap-4">
            <img
              src="/placeholder-anna.jpg"
              alt="Anna, Inhaberin und Make-up-Artistin bei Anna + Diana Beauty"
              className="aspect-[3/4] w-full rounded-2xl object-cover shadow-card"
              loading="lazy"
            />
            <img
              src="/placeholder-diana.jpg"
              alt="Diana, Inhaberin und Kosmetikerin bei Anna + Diana Beauty"
              className="mt-8 aspect-[3/4] w-full rounded-2xl object-cover shadow-card"
              loading="lazy"
            />
          </div>
        </Reveal>

        {/* Persönlicher Text */}
        <Reveal delay={120}>
          <span className="eyebrow">Über uns</span>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Anna &amp; Diana – euer Beauty-Duo aus Koblenz
          </h2>
          <p className="mt-5 leading-relaxed text-ink-soft">
            Wir sind Anna und Diana und führen unser kleines Studio mitten in
            Koblenz mit ganz viel Herz. Was als gemeinsame Leidenschaft für
            Make-up und Kosmetik begann, ist heute unser Beruf – und der
            schönste noch dazu.
          </p>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Besonders an Hochzeitstagen dürfen wir Teil eines unvergesslichen
            Moments sein. Wir nehmen uns Zeit für euch, hören genau zu und
            zaubern einen Look, in dem ihr euch rundum wohlfühlt – natürlich,
            elegant und typgerecht.
          </p>

          <ul className="mt-7 space-y-3">
            <li className="flex items-start gap-3">
              <Heart
                size={20}
                className="mt-0.5 shrink-0 text-rose-dark"
                aria-hidden="true"
              />
              <span className="text-ink-soft">
                Persönliche Beratung &amp; entspannte Atmosphäre
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Sparkles
                size={20}
                className="mt-0.5 shrink-0 text-gold-dark"
                aria-hidden="true"
              />
              <span className="text-ink-soft">
                Hochwertige Produkte &amp; langanhaltende Ergebnisse
              </span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
