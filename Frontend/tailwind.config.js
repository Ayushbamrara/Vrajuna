/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3A5A40",
        lightGreen: "#A3B18A",
        cream: "#F5F1E8",
        beige: "#EDE6D6",
        brown: "#7F5539",
        darkBrown: "#4A3F35",
      },
    },
  },
  plugins: [],
};