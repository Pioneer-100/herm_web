/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./2v/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        emerald: {
          50: '#f5f7ec',
          100: '#e9efd6',
          200: '#d2dfad',
          300: '#b2c87a',
          400: '#89a844',
          500: '#5e7e22',
          600: '#3f5c14',
          700: '#31470f',
          800: '#29390b',
          900: '#1f2c08',
          950: '#121a04',
        },
        brand: {
          50: '#f5f7ec',
          100: '#e9efd6',
          200: '#d2dfad',
          300: '#b2c87a',
          400: '#89a844',
          500: '#5e7e22',
          600: '#3f5c14',
          700: '#31470f',
          800: '#29390b',
          900: '#1f2c08',
          950: '#121a04',
        }
      }
    },
  },
  plugins: [],
}
