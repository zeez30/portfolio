/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#160006',
        surface: '#370f0e',
        border: '#683946',
        accent: '#c08598',
        'accent-dim': '#683946',
        violet: '#683946',
        textprimary: '#d3aab4',
        textsecondary: '#c299a3',
      },
      fontFamily: {
        editorial: ['Georgia', '"Times New Roman"', 'serif'],
        urdu: ['"Noto Nastaliq Urdu"', '"Noto Naskh Arabic"', 'serif'],
        display: ['Georgia', '"Times New Roman"', 'serif'],
        body: ['system-ui', 'sans-serif'],
        mono: ['system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
