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
          bg: '#FFFFFF',
          surface: '#F7F8FA',
          ink: '#0F233F',
          muted: '#5A6778',
          accent: '#0F2C59',
          'accent-dark': '#091E3E',
          'accent-soft': '#EEF3FA',
          saffron: '#D97706',
          'saffron-soft': '#FEF3C7',
          border: '#E2E6ED',
          navy: '#0F2C59',
          charcoal: '#1E293B',
          gold: '#D97706',
        }
      },
      fontFamily: {
        serif: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', '"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 10px 30px -12px rgba(15, 44, 89, 0.1)',
        'card': '0 4px 20px -6px rgba(15, 44, 89, 0.08)',
        'card-hover': '0 16px 38px -12px rgba(15, 44, 89, 0.16)',
      },
    },
  },
  plugins: [],
}
