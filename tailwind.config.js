/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          obsidian: '#050B16',
          navy: '#091324',
          'navy-light': '#101F38',
          charcoal: '#131C2B',
          slate: '#1D293D',
          saffron: '#D4A24C',
          'saffron-light': '#ECC474',
          gold: '#B8862D',
          teal: '#2D6A6F',
          'teal-light': '#4FA3A9',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Sans Devanagari"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        'gold': '0 10px 30px -10px rgba(212, 162, 76, 0.4)',
        'editorial': '0 24px 60px -15px rgba(0, 0, 0, 0.55)',
        'card': '0 12px 36px -12px rgba(0, 0, 0, 0.45)',
        'card-hover': '0 24px 56px -14px rgba(0, 0, 0, 0.65)',
      },
    },
  },
  plugins: [],
}
