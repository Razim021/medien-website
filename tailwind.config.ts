import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0B0F19',
          800: '#10141F',
          700: '#161B28',
          600: '#1E2433',
        },
        paper: '#F5F5F0',
        muted: '#8A8F9C',
        brand: {
          blue: '#0078C8',
          red: '#E4002B',
          green: '#00B140',
        },
        stripe: {
          blue: '#00B5E2',
          red: '#E4002B',
          green: '#00AF66',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      fontSize: {
        'd-xs': ['16px', { lineHeight: '1.4' }],
        'd-sm': ['20px', { lineHeight: '1.35' }],
        'd-md': ['28px', { lineHeight: '1.2' }],
        'd-lg': ['40px', { lineHeight: '1.15' }],
        'd-xl': ['64px', { lineHeight: '1.05' }],
        'd-2xl': ['96px', { lineHeight: '1' }],
      },
    },
  },
  plugins: [],
};
export default config;
