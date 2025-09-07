/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // 日式配色
        japanese: {
          red: '#D32F2F',
          orange: '#FF5722',
          brown: '#8D6E63',
          beige: '#F5F5DC',
          dark: '#2E2E2E',
          gold: '#FFD700',
          cream: '#FFF8DC',
          charcoal: '#36454F',
          bamboo: '#C7B446',
          sake: '#F8F8FF',
        },
      },
      fontFamily: {
        japanese: ['Noto Sans JP', 'Hiragino Sans', 'Yu Gothic', 'Meiryo', 'sans-serif'],
      },
      boxShadow: {
        japanese: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        paper: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
      },
    },
  },
  plugins: [],
}
