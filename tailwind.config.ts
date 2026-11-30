import type { Config } from 'tailwindcss'
import forms from '@tailwindcss/forms'
import containerQueries from '@tailwindcss/container-queries'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        appBg: '#F3F4F6',
        appCard: '#FFFFFF',
        appMuted: '#8E8E93',
        appDark: '#121214',
        pillBg: '#E9EBEF',
        /** Single success/positive token used app-wide */
        success: '#1FAF53',
        /** Centaurus brand navy — dark surfaces & primary actions */
        brand: '#08295f',
        /** Lighter navy for hover/active states on brand surfaces */
        brandHi: '#0d3a82',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"SF Pro Text"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      borderRadius: {
        '4xl': '2rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [forms, containerQueries],
} satisfies Config
