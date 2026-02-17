/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-bg': '#0F241D',
        'secondary-bg': '#1F3A32',
        'card-bg': '#2F4F45',
        'accent': '#2ECC8F',
        'accent-hover': '#5EEEB5',
        'highlight': '#9FF5D2',
        'text-heading': '#F3FBF8',
        'text-body': '#CFE7DE',
        'text-muted': '#9BBEB1',
        'text-disabled': '#6F9386',
        'border-color': '#3E665A',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
