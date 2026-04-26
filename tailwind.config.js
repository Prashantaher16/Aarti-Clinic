/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1A6B5A',
          light: '#2A9D8F',
          dark: '#145048',
        },
        accent: {
          DEFAULT: '#E8A838',
          light: '#F0BC5E',
          dark: '#C8891A',
        },
        bg: '#F9F6F1',
        dark: '#1C1C1E',
        muted: '#6B7280',
        surface: '#FFFFFF',
      },
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%, 100%': { transform: 'scale(1)', boxShadow: '0 0 10px rgba(37, 211, 102, 0.4)' },
          '50%': { transform: 'scale(1.1)', boxShadow: '0 0 20px rgba(37, 211, 102, 0.8)' },
        },
      },
      boxShadow: {
        'card': '0 4px 24px rgba(26, 107, 90, 0.08)',
        'card-hover': '0 8px 40px rgba(26, 107, 90, 0.16)',
        'gold': '0 4px 20px rgba(232, 168, 56, 0.25)',
      },
    },
  },
  plugins: [],
}
