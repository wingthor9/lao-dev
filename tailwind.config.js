/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#030b06",
        surface: "#071410",
        primary: "#22c55e",
      },
    fontFamily: {
        sans: ["Inter", "Noto Sans Lao", "system-ui"],
      },
    },
  },
  plugins: [],
}

