/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Perfect for an industrial "Glass Optic" look
        glass: {
          light: '#f4f7f9',
          border: '#e2e8f0',
          accent: '#3b82f6',
        }
      },
    },
  },
  plugins: [],
}