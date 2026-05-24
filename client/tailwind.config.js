/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: { 50:'#eef6ff',100:'#d9eaff',500:'#1e6fe0',600:'#1558b8',700:'#0f4490',900:'#0a2a5c' },
      },
    },
  },
  plugins: [],
};
