/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Lora', 'Merriweather', 'serif'],
        display: ['"Playfair Display"', 'Lora', 'serif'],
      },
      colors: {
        theme: {
          // Light mode parchment & terracotta
          creamBg: '#f4ede1',
          creamCard: '#faf6ee',
          creamPill: '#ebe0cc',
          terracotta: '#b94a24',
          terracottaHover: '#9e3c1b',
          inkPrimary: '#231b15',
          inkSecondary: '#736557',
          // Dark mode twilight navy & lime
          navyBg: '#0b1526',
          navyCard: '#142136',
          navyPill: '#1c2d48',
          lime: '#d9ef68',
          limeHover: '#c9e24e',
          nightPrimary: '#f1f5f9',
          nightSecondary: '#8fa3bf',
        }
      },
      boxShadow: {
        'spine': 'inset 3px 0 6px rgba(255,255,255,0.22), inset -4px 0 8px rgba(0,0,0,0.25), 0 10px 20px -6px rgba(0,0,0,0.28)',
        'book-active': '-10px 22px 38px -10px rgba(0,0,0,0.42), 0 4px 12px rgba(0,0,0,0.14)',
        'card-light': '0 10px 30px -12px rgba(90, 65, 35, 0.12)',
        'card-dark': '0 14px 36px -12px rgba(0, 0, 0, 0.45)',
      },
      keyframes: {
        fadeInFast: {
          from: { opacity: '0', transform: 'translateY(4px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        bookPopIn: {
          '0%': { opacity: '0.75', transform: 'scale(0.95) translateY(5px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeInFast 180ms ease-out forwards',
        'book-pop': 'bookPopIn 260ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
      }
    },
  },
  plugins: [],
}
