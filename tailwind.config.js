/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/**/*.html",
    "./public/js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1e293b', // Kept for text/footer
          primary: '#f97316', // Orange
          secondary: '#16a34a', // Green
          light: '#ffffff', // White
          accent: '#fbbf24', 
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}