/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#D30000',
          black: '#000000',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
        nastaleeq: ['"Jameel Noori Nastaleeq"', 'serif'],
      },
      borderRadius: {
        xl: '1.5rem',
      },
      boxShadow: {
        accent: '0 20px 45px rgba(211, 0, 0, 0.2)',
      },
      keyframes: {
        pulseAccent: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.6 },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        pulseAccent: 'pulseAccent 2s ease-in-out infinite',
        shimmer: 'shimmer 1.5s linear infinite',
      },
    },
  },
  plugins: [],
};

