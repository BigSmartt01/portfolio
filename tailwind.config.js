/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './hardware.html',
    './assets/js/**/*.js',
    './templates/**/*.html'
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      }
    }
  },
  safelist: [
    'hidden',
    'flex',
    'btn-primary',
    'btn-amber',
    'surface-card',
    'surface-elevated',
    'hover-tint',
    'text-secondary-custom',
    'accent-emerald',
    'accent-amber',
    'font-semibold',
    'font-bold',
    'chip-pill'
  ]
};
