/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#101828',
          700: '#1D2939',
          600: '#344054',
          500: '#475467',
          400: '#667085',
          300: '#98A2B3',
        },
        brand: {
          DEFAULT: '#1456D6',
          50: '#EBF1FE',
          100: '#D2E0FD',
          300: '#7CA3F5',
          500: '#1456D6',
          600: '#0F45AD',
          700: '#0B3585',
          900: '#0A2557',
        },
        emerald: {
          DEFAULT: '#0E9F6E',
          50: '#E8F8F1',
          100: '#CBEFDE',
          300: '#5DC79B',
          500: '#0E9F6E',
          600: '#0B7F58',
        },
        amber: {
          DEFAULT: '#E8920B',
          50: '#FEF4E3',
          100: '#FCE3B8',
          300: '#F2B255',
          500: '#E8920B',
          600: '#BD7307',
        },
        cloud: {
          DEFAULT: '#F6F8FB',
          100: '#FFFFFF',
          200: '#F6F8FB',
          300: '#EEF1F6',
          400: '#E3E8EF',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,24,40,0.06), 0 1px 3px rgba(16,24,40,0.08)',
        soft: '0 4px 24px rgba(16,24,40,0.06)',
        lift: '0 12px 40px rgba(20,86,214,0.14)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}
