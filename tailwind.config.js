
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#11261f',
        azure: '#5382a0',
        cream: '#f8f9f5',
        sand: '#eceee6',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Archivo', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
