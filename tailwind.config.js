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
        'misty-gray': '#F5F5F5',
        'slate-gray-600': '#5E5E5E',
        'slate-gray-700': '#5F5F5F',
        'custom-gray-500': '#667085',
        'custom-gray-600': '#475467',
        'custom-gray-700': '#344054',
        'sale-tag-bg': '#D6EAF8',
        'rent-tag-bg': '#E4F2C6',
        'rent-text': '#4C8216',
        'open-house-bg': '#C7DEF4',
        'filter-dropdown-bg': '#E5F2FF',
        'primary-red': '#FF4B4B',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      screens: {
        xs: '365px',
        'xs-sm': '425px',
        'md-lg': '900px',
        lg: '1064px',
        'lg-xl': '1220px',
        'xl-2xl': '1435px',
      },
    },
  },
  plugins: [],
};
