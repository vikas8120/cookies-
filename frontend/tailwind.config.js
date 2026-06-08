/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF2D8',
        vanilla: '#EAD7BB',
        caramel: '#BCA37F',
        gold: '#D8C2A0',
        chocolate: '#113946',
        strawberry: '#EAD7BB',
        mint: '#BCA37F',
      },
      boxShadow: {
        luxe: '0 20px 80px rgba(59, 31, 22, 0.12)',
      },
      backgroundImage: {
        'gold-radial':
          'radial-gradient(circle at top, rgba(188,163,127,.26), transparent 40%), radial-gradient(circle at bottom right, rgba(17,57,70,.14), transparent 35%)',
      },
    },
  },
  plugins: [],
};
