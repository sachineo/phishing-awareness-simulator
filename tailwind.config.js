/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        neon: '0 0 28px rgba(34, 211, 238, 0.35)',
        violet: '0 0 30px rgba(217, 70, 239, 0.25)',
        lime: '0 0 26px rgba(163, 230, 53, 0.25)',
      },
      backgroundImage: {
        grid:
          'linear-gradient(rgba(34, 211, 238, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.08) 1px, transparent 1px)',
        'neon-border':
          'linear-gradient(135deg, rgba(34,211,238,0.7), rgba(217,70,239,0.65), rgba(163,230,53,0.55))',
      },
    },
  },
  plugins: [],
};
