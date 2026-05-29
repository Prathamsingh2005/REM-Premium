/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        licorice: '#0a0e17',
        caf_noir: '#141b2d',
        butterscotch: '#c6a75e',
        butterscotch_light: '#e8d5a3',
        papaya_whip: '#FFF3DC',
        alabaster: '#f0e6d0',
        eerie_black: '#0f1419',
        jet: '#3d4556',
        amber_alpha: '#c6a75e1a',
        red: '#e11d48',
      },
      boxShadow: {
        shadowDark: '0 0 35px 0 #0a0e17',
      },
      fontFamily: {
        primary: '"Playfair Display", serif',
        secondary: '"DM Sans", sans-serif',
      },
      transitionTimingFunction: {
        inExpo: 'cubic-bezier(0.22, 0.37, 1, 1)',
      },
      keyframes: {
        fadeInDown: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        bouncing: {
          '0%, 100%': { transform: 'translateY(-25%)' },
          '50%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeInDown: 'fadeInDown 500ms ease-in-out 0s 1 running',
        bouncing: 'bouncing 12s linear infinite',
      },
      screens: {
        xs: '480px',
        sm: '635px',
        md: '1000px',
        lg: '1200px',
        xl: '1400px',
        xxl: '1600px',
      },
    },
  },
};
