/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    screens: {
      sm: '480px',
      md: '768px',
      lg: '976px',
      xl: '1216px',
    },
    extend: {
      keyframes: {
        wiggle: {
          '0%': { transform: 'translateX(-320px)' },
          '100%': { transform: 'translateX(450px)'}
        },
        slideLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(101%)'}
        },
        slideRigth: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-101%)'}
        }
      },
    },
  },
  plugins: [],
}

