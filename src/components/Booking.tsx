import { useState, type FormEvent } from 'react'
import { CalendarHeart, Check } from 'lucide-react'
import Reveal from './Reveal'

// Auswahlmöglichkeiten für das Dropdown "Wunschleistung"
const serviceOptions = [
  'Braut-Make-up & Styling',
  'Make-up für Anlässe',
  'Wimpernlifting',
  'Augenbrauenlifting / Brow Lamination',
  'Wimpern- & Augenbrauenfärben',
  'Brauen formen',
  'Beratung / Sonstiges',
]

/**
 * Terminbuchung: Calendly-Embed (Platzhalter) plus einfaches
 * Kontaktformular als Fallback. Das Formular hat kein Backend –
 * onSubmit wird der Inhalt nur geloggt und eine Bestätigung gezeigt.
 */
export default function Booking() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const data = Object.fromEntries(formData.entries())

    // Ohne Backend: Daten in der Konsole loggen.
    // TODO: Hier später echten Versand anbinden (E-Mail-Service / API).
    console.log('Terminanfrage abgeschickt:', data)

    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <section id="termin" className="section-padding bg-cream">
      <div className="container-narrow">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">Terminbuchung</span>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Sichert euch euren Wunschtermin
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">
            Bucht direkt online über unseren Kalender oder schickt uns eine
            unverbindliche Anfrage über das Formular – wir melden uns zeitnah
            bei euch.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Calendly-Embed (Platzhalter) */}
          <Reveal>
            <div className="flex h-full flex-col rounded-2xl bg-cream-dark/50 p-6 shadow-card">
              <h3 className="flex items-center gap-2 text-xl font-semibold">
                <CalendarHeart
                  size={22}
                  className="text-nude-dark"
                  aria-hidden="true"
                />
                Online buchen
              </h3>
              <p className="mt-2 text-sm text-ink-soft">
                Wählt direkt einen freien Termin in unserem Kalender.
              </p>

              {/*
                TODO: Calendly-Embed einbinden.
                Ersetzt das src-Attribut durch euren Calendly-Link, z.B.:
                https://calendly.com/anna-diana-beauty/braut-make-up
              */}
              <div className="mt-5 flex-1 overflow-hidden rounded-xl border border-nude-light bg-cream">
                <iframe
                  title="Online-Terminbuchung über Calendly"
                  src="about:blank"
                  className="h-[420px] w-full"
                  // src="https://calendly.com/DEIN-CALENDLY-LINK"
                />
                <p className="px-4 pb-4 text-center text-xs text-ink-soft">
                  Platzhalter: Hier wird der Calendly-Kalender eingebettet.
                  <br />
                  Calendly-Link in{' '}
                  <code className="rounded bg-nude-light px-1">
                    src/components/Booking.tsx
                  </code>{' '}
                  eintragen.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Kontaktformular (Fallback) */}
          <Reveal delay={120}>
            <div className="rounded-2xl bg-cream-dark/50 p-6 shadow-card">
              <h3 className="text-xl font-semibold">
                Oder Anfrage per Formular
              </h3>

              {submitted ? (
                // Bestätigung nach dem Absenden
                <div
                  className="mt-6 flex flex-col items-center rounded-xl bg-nude-light/60 p-8 text-center"
                  role="status"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-nude text-white">
                    <Check size={28} aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-serif text-2xl">Vielen Dank!</p>
                  <p className="mt-2 text-sm text-ink-soft">
                    Eure Anfrage ist bei uns eingegangen. Wir melden uns so
                    schnell wie möglich bei euch.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary mt-6"
                  >
                    Neue Anfrage stellen
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1 block text-sm font-medium">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        className="min-h-[44px] w-full rounded-xl border border-nude-light bg-cream px-4 py-2 text-sm outline-none transition focus:border-nude focus:ring-2 focus:ring-nude/30"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1 block text-sm font-medium">
                        E-Mail
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="min-h-[44px] w-full rounded-xl border border-nude-light bg-cream px-4 py-2 text-sm outline-none transition focus:border-nude focus:ring-2 focus:ring-nude/30"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="service" className="mb-1 block text-sm font-medium">
                        Wunschleistung
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        defaultValue=""
                        className="min-h-[44px] w-full rounded-xl border border-nude-light bg-cream px-4 py-2 text-sm outline-none transition focus:border-nude focus:ring-2 focus:ring-nude/30"
                      >
                        <option value="" disabled>
                          Bitte wählen …
                        </option>
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="date" className="mb-1 block text-sm font-medium">
                        Wunschtermin
                      </label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        className="min-h-[44px] w-full rounded-xl border border-nude-light bg-cream px-4 py-2 text-sm outline-none transition focus:border-nude focus:ring-2 focus:ring-nude/30"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1 block text-sm font-medium">
                      Nachricht
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Erzählt uns kurz von eurem Anlass …"
                      className="w-full rounded-xl border border-nude-light bg-cream px-4 py-2 text-sm outline-none transition focus:border-nude focus:ring-2 focus:ring-nude/30"
                    />
                  </div>

                  {/* DSGVO-Einwilligung */}
                  <div className="flex items-start gap-3">
                    <input
                      id="privacy"
                      name="privacy"
                      type="checkbox"
                      required
                      className="mt-1 h-5 w-5 shrink-0 rounded border-nude-light text-nude-dark focus:ring-nude/40"
                    />
                    <label htmlFor="privacy" className="text-xs leading-relaxed text-ink-soft">
                      Ich habe die{' '}
                      <a href="#datenschutz" className="text-gold-dark underline">
                        Datenschutzerklärung
                      </a>{' '}
                      gelesen und bin mit der Verarbeitung meiner Daten zur
                      Bearbeitung meiner Anfrage einverstanden.
                    </label>
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Anfrage absenden
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
