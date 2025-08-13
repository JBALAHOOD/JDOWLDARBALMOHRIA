/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          emerald: '#10b981',
          sky: '#0ea5e9',
          amber: '#f59e0b',
        },
        text: {
          dark: '#1f2937',
          light: '#6b7280',
        }
      },
      fontFamily: {
        'arabic': ['Amiri', 'serif'],
        'amharic': ['Noto Sans Ethiopic', 'sans-serif'],
      },
    },
  },
  plugins: [],
}