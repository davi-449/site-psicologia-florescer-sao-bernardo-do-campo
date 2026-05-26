/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,tsx,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f1f8f6',
          100: '#dcefed',
          200: '#bbded9',
          300: '#8ec4bc',
          400: '#5ea298',
          500: '#43867d',
          600: '#346b65',
          700: '#2d5753',
          800: '#284744',
          900: '#243c3a',
          950: '#112221',
        },
        secondary: {
          50: '#f8f9fa',
          100: '#f1f3f5',
          200: '#e9ecef',
          300: '#dee2e6',
          400: '#ced4da',
          500: '#adb5bd',
          600: '#868e96',
          700: '#495057',
          800: '#343a40',
          900: '#212529',
        },
        accent: {
          green: '#2D5A27',
          blue: '#2C3E50',
          beige: '#F5F5DC',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
    },
  },
  plugins: [],
}
