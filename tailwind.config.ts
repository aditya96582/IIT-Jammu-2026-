import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fffdf7',
          100: '#fffbf0',
          200: '#fff5d6',
        },
        gold: {
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#d4af37',
          600: '#ca8a04',
          700: '#a16207',
        },
        saffron: {
          500: '#ff9933',
          600: '#ff8800',
        },
        indianGreen: {
          500: '#138808',
          600: '#0f6b06',
        },
        indianBlue: {
          500: '#000080',
          600: '#000066',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
