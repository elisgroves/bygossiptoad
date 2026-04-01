import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          pink: '#FF1493',
          'pink-light': '#FF69B4',
          cream: '#FFF8F0',
          'cream-dark': '#F5ECD7',
          green: '#7FBA00',
          'green-light': '#B5E853',
          yellow: '#FFD700',
          blue: '#87CEEB',
          brown: '#3D1C02',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
      },
      borderRadius: {
        cookie: '1.5rem',
      },
      boxShadow: {
        cookie: '0 4px 24px -4px rgba(255, 20, 147, 0.18)',
      },
      animation: {
        marquee: 'marquee 20s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
