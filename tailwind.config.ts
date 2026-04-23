import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['var(--font-poppins)', 'Poppins', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#f2f7f3',
          100: '#dfece2',
          200: '#c0d9c6',
          300: '#9cc3a6',
          400: '#6fa47c',
          500: '#4e885c',
          600: '#3e6f4b',
          700: '#345a3f',
          800: '#2d4a36',
          900: '#263d2e'
        },
        sand: {
          50: '#fbfaf7',
          100: '#f5f2ea',
          200: '#ece4d3'
        }
      },
      boxShadow: {
        soft: '0 8px 30px rgba(16, 24, 40, 0.10)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};

export default config;
