/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#121212',
        darkCard: '#1E1E1E',
        darkText: '#E0E0E0',
        primaryHighlight: '#3B82F6',
      }
    },
  },
  darkMode: 'class',
  plugins: [],
}
