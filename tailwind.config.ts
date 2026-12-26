import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'] },
      colors: {
        ink: '#12203A',
        ground: '#E3EBF2',
        // Ticket stock
        marigold: '#F7BC45',
        sky: '#8FC3EE',
        mint: '#93D3B4',
        pink: '#F5AABB',
      },
    },
  },
  plugins: [],
}

export default config
