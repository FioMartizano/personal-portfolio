/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx,css}",
  ],
  theme: {
    extend: {
      fontFamily: {
        comico: ["'Comico', cursive"],
          zodiak: ["'Zodiak', serif"],
    },
  },
},
  plugins: [],
}
