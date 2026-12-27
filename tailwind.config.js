/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F7F5F0',
        porcelain: '#FFFFFF',
        limestone: '#EFECE4',
        silk: '#FBF9F5',
        ink: '#12131A',
        graphite: '#4A4E5D',
        vermilion: '#E8522E',
        'vermilion-text': '#B93515',
        cobalt: '#2353E8',
        jade: '#0A6E4F',
        amber: '#D98A1A',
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
        composer: '0 1px 2px rgba(18, 19, 26, 0.04), 0 20px 50px -16px rgba(35, 83, 232, 0.12), 0 8px 20px -8px rgba(232, 82, 46, 0.08)',
      },
    },
  },
  plugins: [],
};
