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
        background: '#0F1923',
        foreground: '#F1F5F9',
        primary: '#5A6D8C',
        secondary: '#F8E9B0',
        accent: '#1A2535',
      },
    },
  },
  plugins: [],
}

// Made with Bob
