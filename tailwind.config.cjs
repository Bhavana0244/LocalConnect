module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0ea5a4',
        accent: '#06b6d4',
        soft: '#f3f8ff'
      },
      borderRadius: {
        '2xl': '1rem'
      }
    }
  },
  plugins: []
};
