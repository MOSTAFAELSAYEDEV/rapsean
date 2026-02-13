/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        rapscene: ['"Bebas Neue"', 'Impact', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 35px rgba(124, 255, 176, 0.35)',
      },
    },
  },
  plugins: [],
};


