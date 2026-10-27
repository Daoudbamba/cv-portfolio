/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#070A10',
        night: '#0B111A',
        surface: '#101722',
        paper: '#EDF1F7',
        muted: '#A3ADBD',
        dim: '#738093',
        accent: '#2DD4A7',
        cyan: '#38BDF8',
        accent2: '#8B7CFF',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        hand: ['Caveat', 'cursive'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(12px, -18px, 0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(-14px, 16px, 0)' },
        },
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translate3d(0, 16px, 0)' },
          '100%': { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        },
      },
      animation: {
        float: 'float 12s ease-in-out infinite',
        'float-slow': 'floatSlow 16s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(45,212,167,0.25), 0 12px 40px -12px rgba(45,212,167,0.4)',
        'glow-violet': '0 0 0 1px rgba(139,124,255,0.25), 0 12px 40px -12px rgba(139,124,255,0.4)',
      },
    },
  },
  plugins: [],
}
