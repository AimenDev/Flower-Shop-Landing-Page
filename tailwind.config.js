/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'warm-beige': '#FDF8F3',
        'soft-pink': '#FFC0CB',
      },
    },
  },
  plugins: [],
}
