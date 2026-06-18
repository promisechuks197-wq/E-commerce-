/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0e0c08",
        "ink-2": "#17130c",
        "ink-3": "#211b10",
        gold: "#c9a227",
        "gold-light": "#e8c766",
        cream: "#f3ebd9",
        bronze: "#8a6d3b",
      },
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
