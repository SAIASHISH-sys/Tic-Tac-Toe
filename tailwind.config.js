/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#d7bafb',
        secondary: '#41bdd6',
        text: '#4d6986',
        border: '#edf5f9',
        muted: '#9a9a9a',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      fontFamily: {
        'game': ['Chewy', 'system-ui'],
        'normal': ['Epilogue', 'serif'],
      },
    },
  },
  plugins: [],
}