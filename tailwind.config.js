/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush:      '#F5DCE3',
        cream:      '#FFF9F3',
        champagne:  '#EADCCB',
        sage:       '#A8B5A0',
        'rose-soft':'#D99BAE',
        'dark-brown':'#493A36',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans:  ['"Inter"', 'system-ui', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        'rose':    '0 4px 20px rgba(217,155,174,0.35)',
        'rose-lg': '0 8px 32px rgba(217,155,174,0.5)',
        'card':    '0 2px 16px rgba(73,58,54,0.08)',
        'card-hover': '0 8px 32px rgba(73,58,54,0.15)',
      },
    },
  },
  plugins: [],
}
