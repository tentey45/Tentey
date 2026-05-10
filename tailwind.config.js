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
        'dark-bg': '#0a0a0a',
        'dark-card': 'rgba(20, 20, 20, 0.8)',
        'soft-white': '#f5f5f5',
        'muted-gray': '#a0a0a0',
        'warm-beige': '#d4af37',
      },
      fontFamily: {
        'cinematic': ['serif'], // or use a font like 'Playfair Display'
      },
    },
  },
  plugins: [],
}