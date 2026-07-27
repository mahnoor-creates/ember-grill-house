/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        char: '#17120F',
        char2: '#221A15',
        char3: '#2C2119',
        charLine: '#3D2E23',
        ember: '#E85D2C',
        emberDeep: '#B3341A',
        emberBright: '#FF8552',
        gold: '#C9A227',
        goldSoft: '#DDBE5E',
        ash: '#F4ECE1',
        ashDim: '#B9AB9C',
      },
      fontFamily: {
        display: ['"Zilla Slab"', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        site: '1200px',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: 0.3 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        pulseGlow: 'pulseGlow 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
