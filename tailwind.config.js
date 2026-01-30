/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Glastonbury sacred palette
        'rose-gold': '#B76E79',
        'rose-gold-light': '#D4A5AC',
        'burgundy': '#722F37',
        'burgundy-dark': '#4A1F24',
        'cream': '#FDF8F5',
        'cream-dark': '#F5EDE8',
        'gold': '#C9A962',
        'gold-light': '#E8D5A3',
      },
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
