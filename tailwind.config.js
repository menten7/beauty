/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Warme, sanfte Palette – als benannte Custom-Colors definiert
      colors: {
        // Creme / Off-White als Hintergrund
        cream: {
          DEFAULT: '#FBF7F2',
          dark: '#F3ECE3',
        },
        // Nude / Rosé als Primärton
        nude: {
          light: '#F4E3DC',
          DEFAULT: '#E4BFB3',
          dark: '#C99A8B',
        },
        rose: {
          light: '#F6E2E0',
          DEFAULT: '#E7B5B2',
          dark: '#C98E8B',
        },
        // Zartes Gold als Akzent
        gold: {
          light: '#E8D6B0',
          DEFAULT: '#C9A86A',
          dark: '#A8884E',
        },
        // Ruhiger, warmer Textton
        ink: {
          DEFAULT: '#3D3530',
          soft: '#6F635B',
        },
      },
      fontFamily: {
        // Elegante Serifen-Schrift für Überschriften
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        // Klare Sans-Serif fürs Fließtext
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        // Weiche Rundungen
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      boxShadow: {
        // Dezente, weiche Schatten
        soft: '0 10px 40px -15px rgba(140, 110, 90, 0.25)',
        card: '0 8px 30px -12px rgba(140, 110, 90, 0.18)',
      },
      keyframes: {
        // Sanfte Fade-/Slide-in-Animationen
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.7s ease-out forwards',
      },
    },
  },
  plugins: [],
}
