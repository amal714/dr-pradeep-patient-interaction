/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#02130c',
          900: '#042216',
          850: '#072e1e',
          800: '#0b3d29',
          750: '#0e4d34',
          700: '#125f40',
          600: '#167a53',
          500: '#10b981',
          400: '#34d399',
          300: '#6ee7b7',
          200: '#a7f3d0',
          100: '#d1fae5',
          50: '#f0fdf4',
        },
        champagne: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        medical: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
        navy: {
          800: '#0f172a',
          900: '#090d16',
        }
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'flow-dash': 'flowDash 20s linear infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        flowDash: {
          to: { strokeDashoffset: '-100' },
        },
        glowPulse: {
          '0%': { filter: 'drop-shadow(0 0 4px rgba(16, 185, 129, 0.3))' },
          '100%': { filter: 'drop-shadow(0 0 16px rgba(16, 185, 129, 0.75))' },
        }
      }
    },
  },
  plugins: [],
}
