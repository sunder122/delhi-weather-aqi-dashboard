/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        sky: {
          50: '#eef7ff',
          100: '#d9edff',
          200: '#b9dfff',
          300: '#89ccff',
          400: '#52b1ff',
          500: '#2b93ff',
          600: '#1574f5',
          700: '#125de1',
          800: '#154bb6',
          900: '#17428f',
        },
        navy: {
          800: '#101a33',
          900: '#0a1224',
          950: '#060a16',
        },
        violet: {
          400: '#a58bff',
          500: '#8c6bff',
          600: '#7452e6',
        },
        aqi: {
          good: '#3fd17d',
          satisfactory: '#a8d13f',
          moderate: '#f4c430',
          poor: '#f5883e',
          verypoor: '#ef4444',
          severe: '#7f1d3f',
        },
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(10, 18, 36, 0.25)',
        'glass-lg': '0 20px 60px -12px rgba(10, 18, 36, 0.45)',
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'sky-day': 'linear-gradient(135deg, #52b1ff 0%, #8c6bff 55%, #2b93ff 100%)',
        'sky-night': 'linear-gradient(135deg, #0a1224 0%, #17428f 55%, #101a33 100%)',
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite linear',
        float: 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
