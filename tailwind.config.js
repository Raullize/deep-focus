/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx}',
    './pages/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#0f1115',
        surface: '#16191f',
        raised: '#1f242d',
        hairline: 'rgba(238, 240, 245, 0.08)',
        ink: {
          DEFAULT: '#eef0f5',
          secondary: '#a4abba',
          muted: '#7d8594',
        },
        accent: {
          DEFAULT: '#7da7d1',
          strong: '#96b8da',
          ink: '#0c131b',
        },
        focus: '#7da7d1',
        short: '#9db8d0',
        long: '#c4cfda',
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
