/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#0f172a', // slate-900 (less extreme than 950)
          card: '#1e293b', // slate-800
          border: '#334155', // slate-700
          text: '#f8fafc',
          muted: '#94a3b8',
        },
        light: {
          bg: '#f8fafc',
          card: '#ffffff',
          border: '#e2e8f0',
          text: '#0f172a',
          muted: '#64748b',
        },
        primary: {
          400: '#60a5fa', // Blue 400
          500: '#3b82f6', // Blue 500 (Trust Blue)
          600: '#2563eb', // Blue 600
        },
        secondary: {
          400: '#94a3b8', // Slate 400 (Neutral accent)
          500: '#64748b', // Slate 500
          600: '#475569', // Slate 600
        },
        accent: {
          500: '#0ea5e9', // Sky 500 (Subtle secondary highlight)
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Inter', 'sans-serif'], // Use Inter everywhere for extreme cleanliness
      },
      animation: {
        'marquee': 'marquee 30s linear infinite', // slower, more professional
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
