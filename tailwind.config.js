/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './contexts/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: '#f5ff00',
        // Themed tokens (CSS variable-backed)
        't-bg':   'var(--t-bg)',
        't-alt':  'var(--t-alt)',
        't-surf': 'var(--t-surf)',
        't-hov':  'var(--t-hov)',
        't-bd':   'var(--t-bd)',
        't-bd2':  'var(--t-bd2)',
        't-tx':   'var(--t-tx)',
        't-tx2':  'var(--t-tx2)',
        't-tx3':  'var(--t-tx3)',
        't-tx4':  'var(--t-tx4)',
        't-tx5':  'var(--t-tx5)',
      },
      fontFamily: {
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono:    ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
      },
      animation: {
        ticker:       'ticker 28s linear infinite',
        'fade-up':    'fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        blink:        'blink 1.1s step-end infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
