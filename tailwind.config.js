/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Safari-inspired palette
        sand: {
          50: '#fdfcfa',
          100: '#f9f6f1',
          200: '#f2ebe0',
          300: '#e8dcc9',
          400: '#d4c4a8',
          500: '#c4a574',
          600: '#b08d5b',
          700: '#936f45',
          800: '#7a5c3b',
          900: '#654d33',
        },
        savanna: {
          50: '#f6f9f4',
          100: '#e9f2e5',
          200: '#d4e5cc',
          300: '#b3d1a5',
          400: '#8bb876',
          500: '#6a9c52',
          600: '#527d3e',
          700: '#426334',
          800: '#374f2d',
          900: '#2f4227',
        },
        sunset: {
          50: '#fef7f0',
          100: '#fdecdb',
          200: '#fad5b6',
          300: '#f6b787',
          400: '#f18f56',
          500: '#ec6f32',
          600: '#dd5428',
          700: '#b74023',
          800: '#923523',
          900: '#762e1f',
        },
        night: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d5dae2',
          300: '#b0bac9',
          400: '#8594ab',
          500: '#667790',
          600: '#516078',
          700: '#434e62',
          800: '#3a4353',
          900: '#1e2530',
          950: '#0f1318',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': "url('/images/hero-pattern.svg')",
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
