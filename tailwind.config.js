/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1B2E',
          deep: '#081321',
          card: '#132A44',
          line: '#1E3A5A',
        },
        gold: {
          DEFAULT: '#C9A15A',
          light: '#E4C888',
          dim: '#8A7040',
        },
        ivory: {
          DEFAULT: '#F3EDE0',
          muted: '#A7B0BD',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      backgroundImage: {
        'horizon-fade': 'linear-gradient(180deg, #0B1B2E 0%, #081321 100%)',
      },
      keyframes: {
        'draw-line': {
          '0%': { width: '0%', opacity: '0' },
          '100%': { width: '100%', opacity: '1' },
        },
        'rise': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'draw-line': 'draw-line 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'rise': 'rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
}
