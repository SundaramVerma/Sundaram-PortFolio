/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        orbitron: ['"Orbitron"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        syne: ['"Syne"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        'ink': '#0a0a0f',
        'card': '#12121a',
        accent: {
          cyan: '#38bdf8',
          blue: '#6366f1',
          purple: '#a855f7',
          violet: '#8b5cf6',
          amber: '#f59e0b',
          emerald: '#10b981',
          rose: '#f43f5e',
          orange: '#f97316',
          teal: '#14b8a6',
          pink: '#ec4899',
        },
      },
      boxShadow: {
        glow: '0 0 50px rgba(56, 189, 248, 0.15), 0 0 100px rgba(139, 92, 246, 0.1)',
        'glow-lg': '0 0 80px rgba(56, 189, 248, 0.2), 0 0 150px rgba(139, 92, 246, 0.15)',
        'glow-purple': '0 0 50px rgba(168, 85, 247, 0.15)',
        'glow-amber': '0 0 50px rgba(245, 158, 11, 0.15)',
        'glow-emerald': '0 0 50px rgba(16, 185, 129, 0.15)',
        'glow-rose': '0 0 50px rgba(244, 63, 94, 0.15)',
        'card-hover': '0 25px 50px rgba(0, 0, 0, 0.5), 0 0 40px rgba(56, 189, 248, 0.08)',
      },
      backgroundImage: {
        'grid': 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)',
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'typing': 'typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        typing: {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        'blink-caret': {
          'from, to': { borderColor: 'transparent' },
          '50%': { borderColor: '#38bdf8' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
