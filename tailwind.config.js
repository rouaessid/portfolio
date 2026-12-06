/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#060A14',
          900: '#0A1020',
          800: '#0F1830',
          700: '#16203A',
          600: '#1E2A47',
          500: '#2B3A5E',
        },
        volt: '#4F7CFF',
        violet: { DEFAULT: '#8B6CFF' },
        signal: '#2DD4E0',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
