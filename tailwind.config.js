/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:    '#0f2a4a',
          blue:    '#1a4b8c',
          sky:     '#3b82f6',
          light:   '#e8f0fb',
          steel:   '#4a6fa5',
          green:   '#16a34a',
          gray:    '#f3f4f6',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
