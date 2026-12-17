/**
 * @file tailwind.config.js
 * @copyright 2025 Noah Schmedding. All Rights Reserved.
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './index.html'],
  theme: {
    extend: {
      screens: {
        // Full desktop layout: wide AND landscape. Portrait tablets and
        // landscape phones get the compact (hamburger) layout.
        desk: { raw: '(min-width: 1024px) and (orientation: landscape)' },
      },
      colors: {
        // Near-black with a warm cast: backgrounds, panels, inputs
        ink: {
          DEFAULT: '#0a0806',
          900: '#0f0c09',
          800: '#17120d',
          700: '#221a12',
        },
        // Burnished gold: accents, borders, headings
        gold: {
          DEFAULT: '#c9a55c',
          light: '#ecd7a0',
          bright: '#f6dc8f',
          dim: '#8c7442',
        },
        // Warm off-white for body text
        parchment: {
          DEFAULT: '#ebe3d2',
          muted: '#ad9f88',
        },
      },
      fontFamily: {
        ringbearer: ['Ringbearer', 'serif'],
        serif: ['"EB Garamond Variable"', 'Garamond', 'Georgia', 'serif'],
      },
      keyframes: {
        'slow-zoom': {
          from: { transform: 'scale(1.02)' },
          to: { transform: 'scale(1.1)' },
        },
      },
      animation: {
        'slow-zoom': 'slow-zoom 40s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};
