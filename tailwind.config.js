/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FFF9EC',
        ink: '#28245A',
        sun: '#FFC93C',
        sky: '#3FB8F5',
        coral: '#FF6B6B',
        leaf: '#5BC97A',
        grape: '#8B5CF6',
        bubble: '#FF8FCB',
        mist: '#E6F6FF',
        blush: '#FFE8F2',
        lemon: '#FFF1B8',
      },
      fontFamily: {
        display: ['var(--font-fredoka)', 'ui-rounded', 'system-ui', 'sans-serif'],
        body: ['var(--font-nunito)', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
