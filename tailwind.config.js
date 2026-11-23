/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          primary: '#080706',      // Deep Obsidian Leather
          secondary: '#120E0C',    // Rich Espresso Card Base
          tertiary: '#1A1411',     // Elevated Walnut Surface
          card: 'rgba(18, 14, 12, 0.85)',
        },
        brown: {
          accent: '#9E5E32',      // Warm Cognac
          light: '#C58A55',       // Burnished Amber Leather
          dark: '#542E15',        // Deep Saddle Brown
          gold: '#D89B62',        // Antique Gold Highlight
          bronze: '#B97542',      // Rich Bronze Accent
        },
        cream: '#F3E5D4',         // Luminous Warm Ivory for Headings
        parchment: '#E5D5C5',     // Elegant Text Color
        muted: '#A89C91',         // High-contrast Warm Gray for Subtext
        charcoal: '#211A16',      // Soft Charcoal Border/Surface
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter', 'sans-serif'],
        gujarati: ['Noto Sans Gujarati', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glow: {
          '0%': { opacity: '0.4', filter: 'drop-shadow(0 0 15px rgba(197, 138, 85, 0.3))' },
          '100%': { opacity: '0.8', filter: 'drop-shadow(0 0 25px rgba(216, 155, 98, 0.6))' },
        }
      },
      boxShadow: {
        'leather': '0 20px 50px -10px rgba(0, 0, 0, 0.9), 0 0 30px rgba(158, 94, 50, 0.18)',
        'glow-brown': '0 0 30px -5px rgba(197, 138, 85, 0.35)',
        'subtle-glass': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
