/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        lab: {
          base: '#FFF8F8',
          pink: '#F5D5E0',
          lavender: '#E8E0F0',
          rose: '#D4A5A5',
          cream: '#FFF5EE',
          text: '#3D3D3D',
          accent: '#E8B4B8',
          'pink-soft': '#FADDE1',
          'blush': '#FFE4E9',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(212, 165, 165, 0.15)',
        'glass-sm': '0 4px 16px 0 rgba(212, 165, 165, 0.1)',
        'lift': '0 12px 40px 0 rgba(212, 165, 165, 0.2)',
        'soft': '0 2px 8px 0 rgba(212, 165, 165, 0.08)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'breathe': 'breathe 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        breathe: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.02)' },
        },
      },
    },
  },
  plugins: [],
}
