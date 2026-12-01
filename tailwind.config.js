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
          primary: '#F7F4EE',      // Warm Ivory Workshop Canvas
          secondary: '#EFE9DF',    // Warm Sandstone Section Band
          tertiary: '#FFFFFF',     // Crisp Elevated Surface
          cinema: '#12110F',       // Dark Cinema Video Frame
          card: '#FDFBF7',         // Soft Warm Card Surface
        },
        brown: {
          accent: '#8B4E24',       // Accessible Saddle Brown (5.8:1 with white)
          light: '#B77A4C',        // Warm Amber Leather
          dark: '#542E15',         // Deep Espresso Brown
          gold: '#D89B62',         // Antique Gold (for dark cinema frames)
          bronze: '#9E5E32',       // Classic Cognac
        },
        ink: {
          primary: '#1F1B16',      // Deep Espresso Text (14:1 on ivory)
          secondary: '#5E554A',    // Warm Umber Subtext (6.8:1 on ivory)
          muted: '#7B7266',        // Muted Craft Meta (4.6:1 on ivory)
        },
        cream: '#EFE9DE',          // Warm Off-White for Dark Video Frames
        parchment: '#E5D5C5',      // Soft Ivory on Dark Surfaces
        muted: '#7B7266',          // Accessible Muted Gray
        charcoal: '#262421',       // Warm Charcoal Surface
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
