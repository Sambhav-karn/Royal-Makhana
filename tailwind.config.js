/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          green: '#0B3D2E',
          'green-deep': '#07241B',
          'green-light': '#1B6B4F',
          gold: '#C9A24B',
          'gold-light': '#E6C97A',
          'gold-dark': '#9A7A2E',
          ivory: '#F8F4EA',
          cream: '#F3EBDA',
          black: '#0A0A0A',
          brown: '#5C3A1E',
          champagne: '#E7D4A8',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        rayspin: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        rayspin: 'rayspin 40s linear infinite',
      },
    },
  },
  plugins: [],
};
