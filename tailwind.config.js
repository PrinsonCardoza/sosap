/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#092B50',
        corporate: '#07569A',
        accent: '#ED2939',
        'light-bg': '#F3F6FC',
        'contact-red': '#E51E32',
        'contact-bg': '#EDF5FF',
        'body-text': '#263449',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
