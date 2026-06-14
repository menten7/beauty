# Anna + Diana Beauty – One-Page-Website

Moderne, helle One-Page-Website für ein lokales Beauty-Studio in **Koblenz**
(Region Rhein-Mosel). Schwerpunkt: Make-up und Kosmetik für Hochzeiten und
besondere Anlässe. Inhaberinnen: **Anna & Diana**.

## Tech-Stack

- **React + Vite + TypeScript**
- **Tailwind CSS** (Custom-Farben & Schriften in `tailwind.config.js`)
- **lucide-react** für Icons
- **Google Fonts**: Cormorant Garamond (Überschriften) + Inter (Fließtext)
- Sanfte Scroll-Animationen via **IntersectionObserver** (eigener Hook, keine
  schwere Animations-Library)

## Schnellstart

```bash
npm install
npm run dev
```

Danach läuft die Seite unter der von Vite angezeigten Adresse
(standardmäßig `http://localhost:5173`).

Weitere Befehle:

```bash
npm run build     # Produktions-Build nach dist/
npm run preview   # Build lokal ansehen
```

## Projektstruktur

```
src/
├── App.tsx                  # Setzt alle Sections zusammen
├── main.tsx                 # Einstiegspunkt
├── index.css                # Tailwind + Basis-Styles (Buttons, Sections)
├── hooks/
│   └── useScrollReveal.ts   # IntersectionObserver-Hook
└── components/
    ├── Reveal.tsx           # Wrapper für sanfte Fade-/Slide-in-Animationen
    ├── Navbar.tsx           # Sticky-Navbar + Burger-Menü (mobil)
    ├── Hero.tsx             # Hero mit Koblenz-Bezug
    ├── About.tsx            # Über uns: Anna & Diana
    ├── Services.tsx         # Leistungen als Karten-Grid
    ├── Gallery.tsx          # Galerie (mobil wischbar)
    ├── Reviews.tsx          # Rezensionen (mobil wischbar)
    ├── Booking.tsx          # Calendly-Platzhalter + Kontaktformular
    ├── Location.tsx         # Standort & Kontakt + Maps-Platzhalter
    ├── Footer.tsx           # Footer mit Navigation & Rechtslinks
    └── MobileBookingButton.tsx  # Fixierter "Termin buchen"-Button (mobil)
```

## Mobile-First

Die Seite ist konsequent **Mobile-First** gebaut (Layout zuerst für ~375px,
dann via `sm`/`md`/`lg` erweitert):

- Touch-freundliche Buttons (mind. 44px Höhe), keine horizontalen Scrollbalken.
- Galerie und Rezensionen sind auf dem Handy **wischbar** (Scroll-Snap),
  ab größeren Screens mehrspaltig.
- Ein **fixierter "Termin buchen"-Button** am unteren Rand bleibt auf dem
  Handy dauerhaft erreichbar; zusätzlich liegt ein Termin-Button in der Navbar.

## ⚠️ Was noch ersetzt werden muss (Platzhalter)

Alle Platzhalter sind bewusst klar benannt und liegen zentral, damit sie
leicht ausgetauscht werden können.

### 1. Bilder (`public/`)

Die mitgelieferten `*.jpg` sind generierte Platzhalter. Einfach mit echten
Fotos **gleichen Namens** überschreiben:

| Datei | Verwendung |
|---|---|
| `placeholder-hero.jpg` | Großes Hero-Hintergrundbild |
| `placeholder-anna.jpg` | Foto von Anna (Über uns) |
| `placeholder-diana.jpg` | Foto von Diana (Über uns) |
| `placeholder-braut-1.jpg` / `placeholder-braut-2.jpg` | Braut-Looks (Galerie) |
| `placeholder-wimpern.jpg` | Wimpernlifting (Galerie) |
| `placeholder-brauen.jpg` | Brow Lamination (Galerie) |
| `placeholder-anlass.jpg` | Anlass-Make-up (Galerie) |
| `placeholder-vorher-nachher.jpg` | Vorher/Nachher (Galerie) |

> Tipp: Beim Austausch ggf. die `alt`-Texte in den jeweiligen Komponenten
> prüfen und an das echte Motiv anpassen.

### 2. Calendly-Link → `src/components/Booking.tsx`

Im `<iframe>` das `src`-Attribut auf euren Calendly-Link setzen (siehe
`TODO`-Kommentar). Das Kontaktformular dient als Fallback **ohne Backend** –
beim Absenden werden die Daten aktuell nur per `console.log` ausgegeben und
eine Bestätigung angezeigt. Für echten Versand dort einen E-Mail-Service oder
eine API anbinden.

### 3. Google-Maps-Embed → `src/components/Location.tsx`

Aktuell ist eine OpenStreetMap-Karte als sichtbarer Platzhalter eingebettet.
In Google Maps unter *Teilen → Karte einbetten* den `iframe`-Code kopieren und
das `src`-Attribut ersetzen (siehe `TODO`-Kommentar).

### 4. Kontaktdaten & Adresse → `src/components/Location.tsx` / `Footer.tsx`

Adresse, Telefonnummer, E-Mail, Instagram-Profil und Öffnungszeiten sind
Platzhalter (jeweils mit `TODO` markiert).

### 5. Rechtliches → `src/components/Footer.tsx` / `Booking.tsx`

Die Links zu **Impressum** und **Datenschutz** verweisen auf Platzhalter-Anker
(`#impressum`, `#datenschutz`). Hier echte Seiten verlinken.

### 6. SEO → `index.html`

`<title>` und Meta-Description sind mit lokalem Bezug vorbelegt
("Braut-Make-up Koblenz", "Wimpernlifting Koblenz"). Bei Bedarf ein
Open-Graph-Vorschaubild ergänzen (`TODO` im `<head>`).
