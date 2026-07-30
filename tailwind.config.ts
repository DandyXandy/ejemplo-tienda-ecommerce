import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2563EB',
          light: '#60A5FA',
          dark: '#1D4ED8',
        },
        violet: {
          DEFAULT: '#7C3AED',
        },
        coral: {
          DEFAULT: '#FF5A5F',
          light: '#FF8A8E',
        },
        ink: '#0B0B0F',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)',
        'coral-gradient': 'linear-gradient(135deg, #FF5A5F 0%, #FF8A5C 100%)',
        'glow': 'radial-gradient(circle at center, rgba(37,99,235,0.18) 0%, transparent 70%)',
      },
      boxShadow: {
        card: '0 20px 50px -20px rgba(11, 11, 15, 0.15)',
        button: '0 10px 30px -8px rgba(37, 99, 235, 0.5)',
        glow: '0 0 40px rgba(124, 58, 237, 0.35)',
      },
      animation: {
        'pulse-ring': 'pulseRing 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(37, 197, 94, 0.55)' },
          '70%': { boxShadow: '0 0 0 16px rgba(37, 197, 94, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(37, 197, 94, 0)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
