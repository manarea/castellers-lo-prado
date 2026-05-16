/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        verd: '#5DA684',
        'verd-clar': '#5DA66C',
        teal: '#5DA69E',
        blau: '#5D80A6',
        'blau-clar': '#5D97A6',
        'verd-fons': '#284c42',
        'verd-dark': '#1a332c',
        crema: '#f4ede0',
        'crema-2': '#ebe2d0',
        paper: '#f8f4ea',
        tinta: '#15201a',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
      },
      keyframes: {
        pulse: {
          '0%': { boxShadow: '0 0 0 0 #5DA68466' },
          '70%': { boxShadow: '0 0 0 10px #5DA68400' },
          '100%': { boxShadow: '0 0 0 0 #5DA68400' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-33.333%)' },
        },
      },
      animation: {
        'pulse-dot': 'pulse 2s ease-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
