module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#111827',
          dark: '#0b1220',
          orange: '#ff7a00'
        }
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg,#fff 0%,#fff 50%, rgba(255,122,0,0.06) 100%)'
      }
    }
  },
  plugins: []
}
