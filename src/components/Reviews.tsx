import { Star, Quote } from 'lucide-react'
import Reveal from './Reveal'

interface Review {
  name: string
  occasion: string
  rating: number
  text: string
}

const reviews: Review[] = [
  {
    name: 'Laura M.',
    occasion: 'Braut, Hochzeit in Koblenz',
    rating: 5,
    text: 'Anna hat mein Braut-Make-up gezaubert und es hat den ganzen Tag und die Nacht gehalten. Beim Probetermin haben wir genau meinen Wunsch-Look gefunden. Ich habe mich noch nie so schön gefühlt!',
  },
  {
    name: 'Jessica K.',
    occasion: 'Wimpernlifting',
    rating: 5,
    text: 'Mein Wimpernlifting sieht so natürlich und wach aus – endlich keine Mascara mehr nötig. Liebevolle Beratung und ein wunderschönes, gemütliches Studio.',
  },
  {
    name: 'Sandra & Tim',
    occasion: 'Hochzeit, Region Mosel',
    rating: 5,
    text: 'Diana und Anna sind ein eingespieltes Team. Pünktlich, professionell und so herzlich. Auch meine Trauzeuginnen wurden gestylt – alle waren begeistert.',
  },
  {
    name: 'Melanie R.',
    occasion: 'Brow Lamination',
    rating: 5,
    text: 'Meine Augenbrauen sehen jetzt voll und perfekt in Form aus. Ich komme gerne aus dem Westerwald nach Koblenz – es lohnt sich jedes Mal.',
  },
]

/** Einzelne Sterne-Bewertung */
function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-0.5"
      role="img"
      aria-label={`${rating} von 5 Sternen`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={
            i < rating ? 'fill-gold text-gold' : 'fill-none text-nude-light'
          }
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

/**
 * Rezensionen als Karten.
 * Mobile: wischbarer Slider (Scroll-Snap). Ab md: zweispaltiges Grid.
 */
export default function Reviews() {
  return (
    <section id="rezensionen" className="section-padding bg-nude-light/40">
      <div className="container-narrow">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">Rezensionen</span>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Das sagen unsere Kundinnen
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Über 100 glückliche Bräute und zufriedene Gäste aus Koblenz und
            Umgebung.
          </p>
        </Reveal>

        {/* Mobile: horizontal wischbar. Ab md: Grid. */}
        <ul
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-2 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden"
          aria-label="Kundenrezensionen"
        >
          {reviews.map((review, index) => (
            <Reveal
              as="li"
              key={review.name}
              delay={index * 80}
              className="w-[85%] shrink-0 snap-center md:w-auto"
            >
              <figure className="flex h-full flex-col rounded-2xl bg-cream p-6 shadow-card">
                <Quote
                  size={28}
                  className="mb-3 text-nude"
                  aria-hidden="true"
                />
                <Stars rating={review.rating} />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  „{review.text}"
                </blockquote>
                <figcaption className="mt-5 border-t border-nude-light pt-4">
                  <span className="block font-semibold text-ink">
                    {review.name}
                  </span>
                  <span className="text-xs text-ink-soft">
                    {review.occasion}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <p className="mt-4 text-center text-xs text-ink-soft md:hidden">
          ← für weitere Stimmen wischen →
        </p>
      </div>
    </section>
  )
}
