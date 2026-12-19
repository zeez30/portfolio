/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#220000',
        surface: '#370f0e',
        border: '#754a45',
        accent: '#ffb59f',
        'accent-dim': '#754a45',
        violet: '#754a45',
        textprimary: '#fff1e3',
        textsecondary: '#f3dfcc',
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
