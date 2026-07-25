/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          950: '#05070d',
          900: '#0a0e17',
          800: '#0f1420',
          700: '#161d2e',
          600: '#1e2740',
        },
        ink: {
          100: '#eef2fb',
          300: '#c4cce0',
          500: '#8b93a7',
          700: '#565e73',
        },
        signal: {
          blue: '#3b82f6',
          cyan: '#22d3ee',
          violet: '#a855f7',
          amber: '#f5a524',
        },
        cat: {
          'alkali-metal': '#f5726d',
          'alkaline-earth': '#f5a524',
          'lanthanide': '#c084fc',
          'actinide': '#e879a8',
          'transition-metal': '#38bdf8',
          'post-transition-metal': '#4ade80',
          'metalloid': '#facc15',
          'nonmetal': '#2dd4bf',
          'noble-gas': '#a78bfa',
          'unknown': '#8b93a7',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-glow': 'radial-gradient(circle at 50% 0%, rgba(59,130,246,0.14), transparent 60%)',
        'aurora': 'linear-gradient(120deg, #3b82f6 0%, #22d3ee 45%, #a855f7 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.35)',
        glow: '0 0 24px rgba(34,211,238,0.25)',
      },
      keyframes: {
        orbit: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'orbit-reverse': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(-360deg)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        orbit: 'orbit linear infinite',
        'orbit-reverse': 'orbit-reverse linear infinite',
        drift: 'drift 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        'fade-up': 'fade-up 0.4s ease-out both',
      },
    },
  },
  plugins: [],
}
