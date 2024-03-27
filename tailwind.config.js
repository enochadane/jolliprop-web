/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3C85CB',
        secondary: '#3479B9',
        midnight: '#121212',
        'frost-blue': '#C7DEF4',
        'frost-blue-80': '#C7DEF480',
        'rose-water': '#FFE8E8',
        'misty-gray': '#F5F5F5',
        'graphite-gray': '#565555',
        'slate-gray-600': '#5E5E5E',
        'slate-gray-700': '#5F5F5F',
        'slate-gray-800': '#414141',
        'custom-gray-500': '#667085',
        'custom-gray-600': '#475467',
        'custom-gray-700': '#344054',
        'custom-gray-800': '#6C6C6C',
        'charcoal-gray': '#3C3C3C',
        'rich-black': '#050708',
        'soft-sky-blue': '#D6EAF8',
        'pastel-lime': '#E4F2C6',
        'verdant-green': '#4C8216',
        'gentle-breeze': '#E5F2FF',
        'primary-red': '#FF4B4B',
        'peach-sorbet': '#FFE0B1',
        'golden-tangerine': '#EB9B23',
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
