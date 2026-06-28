/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        black: '#0a0a0a',
        'rose-gold': '#c9a96e',
        cream: '#f5f0e8',
        glass: 'rgba(255,255,255,0.05)',
        border: 'rgba(201,169,110,0.2)',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      animation: {
        'mesh-gradient': 'meshGradient 12s ease infinite',
      },
      keyframes: {
        meshGradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
