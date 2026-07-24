/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      opacity: {
        8: '0.08',
        12: '0.12',
      },
      colors: {
        // 宋代美学色彩系统
        rice: {
          50: '#FBF8F1',
          100: '#F5F1E8',
          200: '#EFE9DC',
          300: '#E3DAC8',
        },
        celadon: {
          50: '#EEF2EE',
          100: '#DCE5DC',
          200: '#B9C9BA',
          300: '#94A996',
          400: '#7C9885',
          500: '#5F7E69',
          600: '#4A5D4F',
          700: '#3A4A3E',
        },
        ochre: {
          400: '#C2724F',
          500: '#A8483B',
          600: '#8B3A2F',
        },
        ink: {
          700: '#3A3530',
          800: '#2C2C2C',
          900: '#1A1814',
        },
        tea: {
          400: '#A89378',
          500: '#8B7355',
          600: '#6F5B43',
        }
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Songti SC"', 'STSong', 'serif'],
        sans: ['"Noto Sans SC"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(60, 50, 40, 0.06)',
        cardHover: '0 6px 20px rgba(60, 50, 40, 0.10)',
      },
      backgroundImage: {
        'paper-texture': "radial-gradient(circle at 20% 30%, rgba(180,160,130,0.04) 0, transparent 40%), radial-gradient(circle at 80% 70%, rgba(124,152,133,0.04) 0, transparent 40%)",
      },
    },
  },
  plugins: [],
}
