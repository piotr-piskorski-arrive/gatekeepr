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
        'gatekeeper': {
          'dark': '#0a0a0a',
          'mysterious': '#1a1a2e',
          'accent': '#16213e',
          'gold': '#f39c12',
          'red': '#e74c3c',
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 10px #f39c12' },
          '100%': { boxShadow: '0 0 20px #f39c12, 0 0 30px #f39c12' },
        }
      }
    },
  },
  plugins: [],
}