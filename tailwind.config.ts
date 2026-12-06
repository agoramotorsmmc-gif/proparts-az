import type { Config } from 'tailwindcss'

const config = {
  darkMode: ['class'],
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff3ed',
          100: '#ffe2d1',
          200: '#ffc2a3',
          300: '#ff9865',
          400: '#ff6b1a',
          500: '#f9550a',
          600: '#ea3f05',
          700: '#c22e08',
          800: '#9a260e',
          900: '#7c220f',
        },
        steel: {
          50: '#f4f4f5',
          100: '#e4e4e7',
          200: '#c8c8cd',
          300: '#9c9ca3',
          400: '#6b6b73',
          500: '#4b4b52',
          600: '#38383e',
          700: '#28282d',
          800: '#1c1c1e',
          900: '#0f0f11',
        },
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
