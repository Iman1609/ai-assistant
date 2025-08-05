/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'midnight-navy': '#1A1A3D',
        'deep-violet': '#2C1B47',
        'sparkly-pink': '#FF69B4',
        'sparkly-purple': '#A100A1',
        'pastel-gradient-start': '#FFD1DC',
        'pastel-gradient-end': '#E6E6FA',
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'sparkly-gradient': 'linear-gradient(135deg, #FFD1DC 0%, #E6E6FA 100%)',
      },
    },
  },
  plugins: [],
}