import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f7f0',
          100: '#dbebdb',
          200: '#b9d9b9',
          300: '#8cbf8c',
          400: '#5ca05c',
          500: '#3a7d3a',
          600: '#2d632d',
          700: '#264f26',
          800: '#203f20',
          900: '#1c351c',
          950: '#0d1d0d',
        },
        amazon: {
          50: '#f0f6f9',
          100: '#d9e8f0',
          200: '#b6d3e2',
          300: '#84b5ce',
          400: '#5a9bb8',
          500: '#3880a0',
          600: '#2a6788',
          700: '#24536f',
          800: '#23475d',
          900: '#213d4f',
          950: '#122735',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
