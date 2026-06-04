// tailwind.config.ts
import { type Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class', // enables class‑based dark mode
  content: ['./src/**/*.{tsx,ts,jsx,js,html}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0A0F2C', // primary brand color
          accent: '#FFB800',
          surface: {
            light: '#F9FAFB',
            dark: '#1A1A2B',
          },
          gold: '#FFD700',
        },
      },
    },
  },
  plugins: [],
};

export default config;
