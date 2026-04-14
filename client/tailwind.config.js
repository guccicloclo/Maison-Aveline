/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif']
      },
      colors: {
        paper: '#f5efe7',
        ink: '#1c1714',
        rosewood: '#8a4f42',
        gold: '#b08a57'
      }
    },
  },
  plugins: [],
}

