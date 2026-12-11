/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        stoneCanvas: '#ECEAE4',
        offWhite: '#F7F6F3',
        warmSurface: '#F2F0EC',
        plaqueIvory: '#F4F2ED',
        concreteGray: '#D8D8D6',
        obsidian: '#111111',
        navyInk: '#0F1923',
      },
      fontFamily: {
        serifDisplay: ['"Playfair Display"', 'Georgia', 'serif'],
        sansEditorial: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
