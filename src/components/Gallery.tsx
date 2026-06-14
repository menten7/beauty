import Reveal from './Reveal'

interface GalleryImage {
  src: string
  alt: string
}

// Platzhalterbilder – einfach durch echte Fotos ersetzen.
const images: GalleryImage[] = [
  { src: '/placeholder-braut-1.jpg', alt: 'Braut-Make-up mit natürlichem, strahlendem Teint' },
  { src: '/placeholder-wimpern.jpg', alt: 'Ergebnis eines Wimpernliftings in Nahaufnahme' },
  { src: '/placeholder-brauen.jpg', alt: 'Definierte Augenbrauen nach Brow Lamination' },
  { src: '/placeholder-anlass.jpg', alt: 'Festliches Abend-Make-up für einen besonderen Anlass' },
  { src: '/placeholder-vorher-nachher.jpg', alt: 'Vorher-Nachher-Vergleich eines Augenbrauen-Stylings' },
  { src: '/placeholder-braut-2.jpg', alt: 'Braut-Styling mit elegantem Augen-Make-up' },
]

/**
 * Galerie als responsives Bild-Grid.
 * Mobile: wischbarer, einspaltiger horizontaler Slider (Scroll-Snap).
 * Ab sm: mehrspaltiges Grid.
 */
export default function Gallery() {
  return (
    <section id="galerie" className="section-padding bg-cream">
      <div className="container-narrow">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">Galerie</span>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Looks, die für sich sprechen
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Ein kleiner Einblick in unsere Arbeit – Braut-Looks, Wimpern &amp;
            Brauen sowie Vorher-/Nachher-Momente.
          </p>
        </Reveal>

        {/* Mobile: horizontal wischbar mit Scroll-Snap. Ab sm: Grid. */}
        <ul
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
          aria-label="Bildergalerie unserer Arbeiten"
        >
          {images.map((image, index) => (
            <Reveal
              as="li"
              key={image.src}
              delay={index * 60}
              className="w-[80%] shrink-0 snap-center sm:w-auto"
            >
              <figure className="group overflow-hidden rounded-2xl shadow-card">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </figure>
            </Reveal>
          ))}
        </ul>

        <p className="mt-4 text-center text-xs text-ink-soft sm:hidden">
          ← zum Stöbern wischen →
        </p>
      </div>
    </section>
  )
}
