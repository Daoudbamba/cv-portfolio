/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#0A0D12',
        surface: '#11161D',
        paper: '#EDF1F7',
        muted: '#8D98AC',
        dim: '#56616F',
        accent: '#2DD4A7',
        accent2: '#7C6CFF',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-18px) translateX(12px)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(16px) translateX(-14px)' },
        },
        fadeInUp: {
          '0%': { opacity: 0, transform: 'translateY(16px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 9s ease-in-out infinite',
        'float-slow': 'floatSlow 13s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out both',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(45,212,167,0.25), 0 12px 40px -12px rgba(45,212,167,0.4)',
        'glow-violet': '0 0 0 1px rgba(124,108,255,0.25), 0 12px 40px -12px rgba(124,108,255,0.4)',
      },
    },
  },
  plugins: [],
}
