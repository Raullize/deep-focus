/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx}',
    './pages/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#12110f',
        surface: '#1c1a18',
        raised: '#262421',
        hairline: 'rgba(239, 233, 222, 0.08)',
        ink: {
          DEFAULT: '#efe9de',
          secondary: '#aaa398',
          muted: '#8a847a',
        },
        accent: {
          DEFAULT: '#e0a458',
          strong: '#ebb06a',
          ink: '#1b140a',
        },
        focus: '#e0a458',
        short: '#8fae86',
        long: '#8fa6c2',
        danger: '#e06c65',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        panel: '0 18px 48px rgba(0, 0, 0, 0.38)',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'loading-bar': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-out both',
        'loading-bar': 'loading-bar 700ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
}
