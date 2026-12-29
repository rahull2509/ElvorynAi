/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F7F5F0',
        porcelain: '#FFFFFF',
        limestone: '#EFECE4',
        ink: '#12131A',
        graphite: '#4A4E5D',
        cobalt: '#2266EE',
        'cobalt-deep': '#1B4DB8',
        'cobalt-soft': '#EDF3FE',
        vermilion: '#C93D1B',
        'vermilion-hover': '#B33415',
        'vermilion-bright': '#D94B26',
        'vermilion-text': '#B93515',
        'vermilion-soft': '#FDF1ED',
        jade: '#0A6E4F',
        amber: '#B7791F',
        'amber-text': '#8A5A12',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Bricolage Grotesque Fallback"', 'system-ui', 'sans-serif'],
        wordmark: ['"Outfit"', '"Plus Jakarta Sans"', '"Plus Jakarta Sans Fallback"', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', '"Instrument Serif Fallback"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Plus Jakarta Sans Fallback"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        paper: '0 1px 2px rgba(18, 19, 26, 0.04), 0 12px 32px -12px rgba(18, 19, 26, 0.08)',
        elevated: '0 2px 6px rgba(18, 19, 26, 0.05), 0 24px 56px -18px rgba(18, 19, 26, 0.14)',
      },
    },
  },
  plugins: [],
};
