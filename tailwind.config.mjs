/** @type {import('tailwindcss').Config} */
// Paleta "campo": navy = verde bosque profundo (textos y fondos oscuros),
// olive = verde hoja, wheat = trigo / sol, earth = tierra del valle.
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#f3f8ec',
          100: '#e3f0d2',
          200: '#c8e2a8',
          300: '#a6cf77',
          400: '#86b952',
          500: '#6a9e37',
          600: '#527f29',
          700: '#406423',
          800: '#355020',
          900: '#2d441e',
          950: '#15250c'
        },
        navy: {
          50: '#f1f5f0',
          100: '#dfe8dc',
          200: '#c1d3bb',
          300: '#98b48f',
          400: '#6c8f63',
          500: '#4d6f46',
          600: '#3b5836',
          700: '#2f462c',
          800: '#233522',
          900: '#18271a',
          950: '#0c1810'
        },
        wheat: {
          50: '#fdf8ea',
          100: '#faedc8',
          200: '#f4d98e',
          300: '#edc35a',
          400: '#e3ab36',
          500: '#c98f22',
          600: '#a66f1b',
          700: '#845319'
        },
        earth: {
          50: '#faf7f2',
          100: '#f2eadc',
          200: '#e4d4b8',
          300: '#d2b88d',
          400: '#bd9a66',
          500: '#a8804b',
          600: '#8f683b',
          700: '#745232',
          800: '#5d422b',
          900: '#4b3725',
          950: '#291d13'
        },
        cream: {
          50: '#fdfcf6',
          100: '#f9f5e8',
          200: '#f2eacf',
          300: '#e9dcae',
          400: '#dcc685',
          500: '#cfae5e'
        },
        'warm-white': '#f7f4ea'
      },
      fontFamily: {
        display: ['Archivo', 'system-ui', 'sans-serif'],
        brand: ['Archivo', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        glass: '0 10px 40px -12px rgba(12, 24, 16, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.55)',
        'glass-lg': '0 30px 80px -30px rgba(12, 24, 16, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.5)',
        'glass-dark': '0 24px 60px -24px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.14)'
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'fade-in-down': 'fadeInDown 0.8s ease-out forwards',
        'fade-in-left': 'fadeInLeft 0.8s ease-out forwards',
        'fade-in-right': 'fadeInRight 0.8s ease-out forwards',
        'zoom-in-slow': 'zoomInSlow 20s ease-in-out infinite alternate',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'kenburns': 'kenburns 30s ease-in-out infinite alternate',
        marquee: 'marquee 40s linear infinite'
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        fadeInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        zoomInSlow: { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.1)' } },
        kenburns: { '0%': { transform: 'scale(1.05) translate(0,0)' }, '100%': { transform: 'scale(1.15) translate(-2%, -1%)' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-16px)' } },
        shimmer: { '0%': { backgroundPosition: '-1000px 0' }, '100%': { backgroundPosition: '1000px 0' } },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } }
      }
    }
  },
  plugins: []
};
