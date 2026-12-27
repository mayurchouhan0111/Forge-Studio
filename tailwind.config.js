/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Barlow Condensed', 'Inter', 'sans-serif'],
        heading: ['Barlow Condensed', 'Inter', 'sans-serif'],
      },
      colors: {
        obsidian: {
          DEFAULT: '#080808',
          soft: '#151515',
          card: '#1C1C1C',
          border: '#2B2B2B',
        },
        cream: {
          DEFAULT: '#F5F2E8',
          muted: '#A8A298',
          dim: '#7D7870',
        },
        ember: {
          DEFAULT: '#FF4D19',
          hover: '#FF6336',
        },
        gold: {
          highlight: '#FFF1A8',
        },
      },
    },
  },
  plugins: [],
};
