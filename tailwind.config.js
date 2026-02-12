/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Harry Potter inspired color palette
        gryffindor: {
          50: '#fef5f0',
          100: '#fde8e0',
          200: '#fad0c0',
          300: '#f7b8a0',
          400: '#e67c3c',
          500: '#740001',
          600: '#5f0000',
          700: '#4a0000',
          800: '#350000',
          900: '#200000',
        },
        slytherin: {
          50: '#f0faf8',
          100: '#d9f0ec',
          200: '#b3e0d9',
          300: '#8dd0c6',
          400: '#2a6f64',
          500: '#1a472f',
          600: '#143d27',
          700: '#0e331f',
          800: '#082817',
          900: '#021d0f',
        },
        ravenclaw: {
          50: '#f0f4f8',
          100: '#d9e2f0',
          200: '#b3c5e1',
          300: '#8da8d1',
          400: '#0e1a52',
          500: '#0a1240',
          600: '#080d33',
          700: '#060927',
          800: '#04051a',
          900: '#02020d',
        },
        hufflepuff: {
          50: '#fffbf0',
          100: '#fef5e0',
          200: '#fde8c0',
          300: '#fcdba0',
          400: '#d4a500',
          500: '#b8860b',
          600: '#9c6f09',
          700: '#805807',
          800: '#644105',
          900: '#482a03',
        },
        parchment: {
          50: '#fffef9',
          100: '#fef9f0',
          200: '#fde8c0',
          300: '#fcdba0',
          400: '#f5d896',
          500: '#e8d4a0',
          600: '#d4c4a8',
          700: '#bfb4a0',
          800: '#a89488',
          900: '#917870',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'ui-serif', 'Georgia', 'serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
