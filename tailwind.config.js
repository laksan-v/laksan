/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          300: '#ffd700',
          400: '#f5c518',
          500: '#d4a017',
        },
        viking: {
          bg: '#050c1f',
          navy: '#0a1535',
          blue: '#0d1f4e',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(ellipse at center, var(--tw-gradient-stops))',
      },
    },
  },
  safelist: [
    'text-gold-400',
    'text-gold-300',
    'text-gold-500',
    'bg-gold-400/10',
    'bg-gold-400/20',
    'bg-gold-400/5',
    'border-gold-400/20',
    'border-gold-400/30',
    'border-gold-400/40',
    'border-gold-400/50',
    'from-gold-400',
    'bg-viking-bg',
    'bg-viking-navy',
    'bg-viking-blue',
    'animate-float',
  ],
  plugins: [],
};
