import type { Config } from 'tailwindcss'

const config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        golden: '#D4AF37',
        'golden-light': '#E8D5B7',
        'golden-dark': '#AA8C2C',

        // ✅ TAMBAHIN INI
        foreground: 'hsl(var(--foreground))',
        background: 'hsl(var(--background))',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)'],
        mono: ['var(--font-geist-mono)'],
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
