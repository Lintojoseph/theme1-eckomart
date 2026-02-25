/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#7ab83d',
        secondary: '#f2fce4',
        dark: '#212529',
        lightGray: '#f8f9fa',
        textGray: '#6c757d',
      }
    },
  },
  plugins: [],
}
