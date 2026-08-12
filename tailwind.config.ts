import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        // Sampled directly from the GESOPS crest: green (ring/rising phoenix)
        // is the primary institutional color; navy (book/mortarboard/ribbon)
        // is the secondary structural tone; torch purple (flame + gear) is
        // reserved for the education/enlightenment accent — used sparingly.
        brand: {
          50: '#eef9f1',
          100: '#d3f0dc',
          200: '#a6e0ba',
          300: '#6ec994',
          400: '#3dab6f',
          500: '#228a54',
          600: '#1b7a45', // logo ring / rising phoenix
          700: '#166339',
          800: '#124f2e',
          900: '#0f4126',
          950: '#082418',
        },
        navy: {
          50: '#eef3f9',
          100: '#d3e0ef',
          200: '#a8c2df',
          300: '#7aa2cd',
          400: '#4d7eb3',
          500: '#33608f',
          600: '#274c73',
          700: '#1f3e60', // logo book / mortarboard / ribbon
          800: '#1a334f',
          900: '#152941',
          950: '#0d1a2a',
        },
        torch: {
          50: '#f5eefa',
          100: '#e6d2f2',
          200: '#cca5e5',
          300: '#b078d8',
          400: '#9354c9',
          500: '#7a3ab3',
          600: '#622f92', // logo torch flame + gear
          700: '#4d2574',
          800: '#3d1d5c',
          900: '#301749',
        },
        ink: '#10201a',
      },
      transitionTimingFunction: {
        'emil-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'emil-in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
        'emil-drawer': 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
