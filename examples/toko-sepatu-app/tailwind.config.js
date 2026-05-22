/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx}",
    "./public/index.html",
    // Scan komponen dari modul reusable-dashboard agar class Tailwind ter-generate
    "../../src/**/*.{js,jsx}",
    "../../dist/**/*.js",
  ],
  darkMode: "class",
  theme: {
    extend: {},
  },
  plugins: [],
};
