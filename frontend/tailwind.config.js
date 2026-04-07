/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#050505',
          card: '#0f0f12',
          neon: '#00f3ff',
          accent: '#7000ff',
          border: '#1f2937'
        }
      }
    },
  },
  plugins: [],
}