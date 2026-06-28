/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        sky: {
          50: '#EAF6FF',
          100: '#DCEEFF',
          200: '#B9E3FF',
          300: '#8FD4FF',
          400: '#5BB8F5',
          500: '#3B9FE8',
        },
        cloud: {
          50: '#F5F7FA',
          100: '#E5E7EB',
          200: '#CBD5E1',
          300: '#94A3B8',
        },
        sunny: {
          400: '#FFD54A',
          500: '#FFC107',
          600: '#FFB703',
        },
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
          label: 'var(--text-label)',
        },
        weather: {
          rain: '#3B82F6',
          snow: '#F8FAFC',
          storm: '#475569',
          success: '#22C55E',
          warning: '#F59E0B',
          danger: '#EF4444',
        },
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(30, 41, 59, 0.08)',
        'glass-lg': '0 16px 48px rgba(30, 41, 59, 0.12)',
        lift: '0 12px 40px rgba(30, 41, 59, 0.15)',
        glow: '0 0 40px rgba(255, 213, 74, 0.25)',
      },
      backdropBlur: {
        glass: '20px',
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      transitionDuration: {
        400: '400ms',
        600: '600ms',
      },
    },
  },
  plugins: [],
};
