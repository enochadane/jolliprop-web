/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3C85CB',
        secondary: '#3479B9',
        footer: '#C7DEF4',
        'favorite-bg': '#FFE8E8',
        'input-bg': '#F5F5F5',
        'sale-tag-bg': '#D6EAF8',
        'rent-tag-bg': '#E4F2C6',
        'rent-text': '#4C8216',
        'open-house-bg': '#C7DEF4',
        'filter-dropdown-bg': '#E5F2FF',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      screens: {
        xs: '365px',
        'lg-xl': '1140px',
        'xl-2xl': '1365px',
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
      },
    },
  },
  plugins: [],
};
