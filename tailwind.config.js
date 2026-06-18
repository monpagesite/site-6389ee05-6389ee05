/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B2635',
        secondary: '#C4965E',
        accent: '#A83244',
        background: '#FAF7F2',
        surface: '#F0EBE3',
        text: '#2C1810',
        'text-muted': '#6B5B4F',
        border: '#E5DDD1',
      },
      fontFamily: {
        amiri: ['Amiri', 'serif'],
        cairo: ['Cairo', 'sans-serif'],
      },
      transitionDuration: {
        '600': '600ms',
      },
    },
  },
  plugins: [],
}
