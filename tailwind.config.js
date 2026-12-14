/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Nunito', 'Inter', 'system-ui', 'sans-serif'],
        poppins: ['Poppins', 'Nunito', 'system-ui', 'sans-serif'],
        outfit: ['Nunito', 'Outfit', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        brand: {
          navy: '#023098',
          sky: '#0940bd',
          gold: '#ffb700',
          accent: '#a44cee',
          coral: '#ff847f',
        },
        destiny: {
          navy: '#023098',
          royal: '#0940bd',
          dark: '#0c2968',
          purple: '#a44cee',
          indigo: '#6b48dc',
          violet: '#5842bc',
          coral: '#ff847f',
          lavender: '#f0eff5',
          pill: '#f7f4ff',
          bluepill: '#e6ecf8',
          chip: '#f4f2fb',
          border: '#eaecf0',
          input: '#d3d3d3',
          body: '#8e94a7',
          muted: '#706d6e',
          subtitle: '#9c9494',
          heading: '#212529',
        },
      },
      borderRadius: {
        destiny: '25px',
        'destiny-lg': '1.5rem',
      },
      boxShadow: {
        'destiny-card': '-2px 4px 12px rgba(234, 236, 240, 0.85)',
        'destiny-review': '-0.3rem 0.3rem 0.8rem rgba(99, 99, 99, 0.26)',
        'destiny-dropdown': '-0.5rem 0.5rem 0.8rem rgba(133, 133, 133, 0.28)',
      },
      keyframes: {
        'orbit-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'orbit-reverse': {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        'float-orb': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(18px, -22px, 0) scale(1.06)' },
        },
      },
      animation: {
        'orbit-slow': 'orbit-slow 24s linear infinite',
        'orbit-reverse': 'orbit-reverse 32s linear infinite',
        'float-orb': 'float-orb 10s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
