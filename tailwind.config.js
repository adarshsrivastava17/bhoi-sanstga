/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
        },
        accent: {
          50: '#fffbea',
          100: '#fff3c4',
          200: '#fce588',
          300: '#fadb5f',
          400: '#f7c948',
          500: '#dea818',
          600: '#c99a2e',
          700: '#a27c1a',
          800: '#7c5e10',
          900: '#513c06',
        },
        warm: {
          50: '#fdf6e3',
          100: '#f9e8c0',
          200: '#f5d99a',
          300: '#f0c96e',
          400: '#e8b84d',
          500: '#d4a12a',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'count-up': 'countUp 2s ease-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
  safelist: [
    'from-blue-500', 'to-indigo-600', 'shadow-blue-500/20', 'bg-blue-50', 'text-blue-600', 'border-blue-100', 'bg-blue-100', 'text-blue-700',
    'from-emerald-500', 'to-teal-600', 'shadow-emerald-500/20', 'bg-emerald-50', 'text-emerald-600', 'border-emerald-100', 'bg-emerald-100', 'text-emerald-700',
    'from-pink-500', 'to-rose-600', 'shadow-pink-500/20', 'bg-pink-50', 'text-pink-600', 'border-pink-100', 'bg-pink-100', 'text-pink-700',
    'from-amber-500', 'to-orange-600', 'shadow-amber-500/20', 'bg-amber-50', 'text-amber-600', 'border-amber-100', 'bg-amber-100', 'text-amber-700',
  ],
}
