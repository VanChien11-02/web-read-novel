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
        nostalgia: {
          sky: '#ebf4fc',
          skyDark: '#0b132b',
          meadowLight: '#cdeac0',
          meadowDeep: '#235334',
          navy: '#1b3574',
          navyDark: '#0e1e45',
          cream: '#fbf8f1',
          gold: '#eab308',
        }
      },
      boxShadow: {
        'spine': 'inset 2px 0 4px rgba(255,255,255,0.35), inset -3px 0 6px rgba(0,0,0,0.35), 0 12px 24px -6px rgba(0,0,0,0.25)',
        'book-active': '-10px 25px 45px -10px rgba(0,0,0,0.4), 0 0 20px rgba(0,0,0,0.1)',
        'glass-pill': '0 4px 20px rgba(0, 0, 0, 0.06), inset 0 1px 1px rgba(255, 255, 255, 0.8)',
        'glow-pill': '0 0 15px rgba(250, 204, 21, 0.35)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.85' },
          '50%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
