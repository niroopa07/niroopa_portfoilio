/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          main: '#FFFFFF',
          secondary: '#F8FAFC',
        },
        navy: {
          DEFAULT: '#142B49',
          dark: '#0D1E35',
          light: '#1E3C64',
        },
        accent: {
          DEFAULT: '#2878D0',
          hover: '#1F63B0',
          light: '#E8F1FC',
        },
        ink: {
          primary: '#202938',
          secondary: '#64748B',
        },
        line: {
          DEFAULT: '#E2E8F0',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(20, 43, 73, 0.06)',
        card: '0 10px 30px -6px rgba(20, 43, 73, 0.08)',
        elevated: '0 20px 45px -12px rgba(20, 43, 73, 0.14)',
      },
    },
  },
  plugins: [],
};
