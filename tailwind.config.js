/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  darkMode: 'class',

  theme: {
    extend: {
      colors: {
        // Obsidian Cyber-Luxe design system tokens (from DESIGN.md & code.html)
        surface: {
          DEFAULT: '#0f131d',
          dim: '#0f131d',
          bright: '#353944',
          variant: '#313540',
          tint: '#00dce6',
          'container-lowest': '#0a0e18',
          'container-low': '#171b26',
          container: '#1b1f2a',
          'container-high': '#262a35',
          'container-highest': '#313540',
        },
        'on-surface': {
          DEFAULT: '#dfe2f1',
          variant: '#b9cacb',
        },
        'inverse-surface': '#dfe2f1',
        'inverse-on-surface': '#2c303b',
        outline: {
          DEFAULT: '#849495',
          variant: '#3a494b',
        },
        'primary-fixed': {
          DEFAULT: '#6ff6ff',
          dim: '#00dce6',
        },
        'on-primary': '#00373a',
        'primary-container': '#00f2fe',
        'on-primary-container': '#006a70',
        'on-primary-fixed': {
          DEFAULT: '#002022',
          variant: '#004f53',
        },
        'inverse-primary': '#00696f',
        'secondary-container': '#6f00be',
        'on-secondary': '#490080',
        'on-secondary-container': '#d6a9ff',
        'secondary-fixed': {
          DEFAULT: '#f0dbff',
          dim: '#ddb7ff',
        },
        'on-secondary-fixed': {
          DEFAULT: '#2c0051',
          variant: '#6900b3',
        },
        tertiary: {
          DEFAULT: '#f4f7ff',
          container: '#c1ddff',
          fixed: '#d0e4ff',
          'fixed-dim': '#9bcbff',
        },
        'on-tertiary': '#003256',
        'on-tertiary-container': '#0063a1',
        'on-tertiary-fixed': {
          DEFAULT: '#001d34',
          variant: '#004a7a',
        },
        error: {
          DEFAULT: '#ffb4ab',
          container: '#93000a',
        },
        'on-error': {
          DEFAULT: '#690005',
          container: '#ffdad6',
        },

        // Semantic compatibility tokens mapped to Obsidian Cyber-Luxe
        primary: {
          DEFAULT: '#e0fdff',
          light: '#6ff6ff',
          dark: '#00dce6',
          50: '#e0fdff',
          100: '#b5f9ff',
          200: '#6ff6ff',
          300: '#00f2fe',
          400: '#00dce6',
          500: '#00f2fe',
          600: '#00b8c4',
          700: '#008c96',
          800: '#006a70',
          900: '#004f53',
          950: '#002022',
        },
        secondary: {
          DEFAULT: '#ddb7ff',
          light: '#f0dbff',
          dark: '#6f00be',
          50: '#faf5ff',
          100: '#f0dbff',
          200: '#ddb7ff',
          300: '#d6a9ff',
          400: '#c084fc',
          500: '#a855f7',
          600: '#8a2be2',
          700: '#6f00be',
          800: '#490080',
          900: '#2c0051',
          950: '#1a0033',
        },
        background: {
          DEFAULT: '#0f131d',
          default: '#0f131d',
          void: '#07090e',
          secondary: '#0a0e18',
          tertiary: '#171b26',
          card: '#1b1f2a',
          elevated: '#262a35',
        },
        text: {
          primary: '#dfe2f1',
          secondary: '#b9cacb',
          muted: '#849495',
          accent: '#00f2fe',
        },
        border: {
          DEFAULT: 'rgba(58, 73, 75, 0.45)',
          light: 'rgba(132, 148, 149, 0.35)',
        },
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        'display-hero': ['Outfit', 'sans-serif'],
        'headline-xl': ['Outfit', 'sans-serif'],
        'headline-lg': ['Outfit', 'sans-serif'],
        'headline-md': ['Outfit', 'sans-serif'],
        'headline-sm': ['Outfit', 'sans-serif'],
        'label-action': ['Outfit', 'sans-serif'],
        'body-lg': ['Inter', 'sans-serif'],
        'body-md': ['Inter', 'sans-serif'],
        'body-sm': ['Inter', 'sans-serif'],
        'telemetry-data': ['JetBrains Mono', 'monospace'],
        'telemetry-badge': ['JetBrains Mono', 'monospace'],
      },

      fontSize: {
        'display-hero': ['56px', { lineHeight: '64px', letterSpacing: '-0.03em', fontWeight: '700' }],
        'display-hero-mobile': ['36px', { lineHeight: '44px', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-xl': ['40px', { lineHeight: '48px', letterSpacing: '-0.02em', fontWeight: '600' }],
        'headline-xl-mobile': ['28px', { lineHeight: '36px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'headline-lg': ['28px', { lineHeight: '36px', letterSpacing: '-0.01em', fontWeight: '600' }],
        'headline-md': ['22px', { lineHeight: '30px', letterSpacing: '0em', fontWeight: '500' }],
        'headline-sm': ['18px', { lineHeight: '26px', letterSpacing: '0em', fontWeight: '500' }],
        'body-lg': ['16px', { lineHeight: '26px', letterSpacing: '0em', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '22px', letterSpacing: '0em', fontWeight: '400' }],
        'body-sm': ['12px', { lineHeight: '18px', letterSpacing: '0.01em', fontWeight: '400' }],
        'telemetry-data': ['13px', { lineHeight: '18px', letterSpacing: '0.04em', fontWeight: '500' }],
        'telemetry-badge': ['11px', { lineHeight: '14px', letterSpacing: '0.08em', fontWeight: '600' }],
        'label-action': ['14px', { lineHeight: '20px', letterSpacing: '0.03em', fontWeight: '600' }],
        // Existing compatibility aliases
        'display-xl': ['clamp(2.5rem, 5vw, 3.75rem)', { lineHeight: '1.1', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2rem, 4vw, 2.75rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(1.35rem, 2.5vw, 1.85rem)', { lineHeight: '1.25' }],
        'heading-lg': ['clamp(1.35rem, 2vw, 1.75rem)', { lineHeight: '1.3' }],
        'heading-md': ['clamp(1.125rem, 1.5vw, 1.375rem)', { lineHeight: '1.35' }],
        'heading-sm': ['1.125rem', { lineHeight: '1.4' }],
        'body': ['0.9375rem', { lineHeight: '1.6' }],
        'caption': ['0.75rem', { lineHeight: '1.4' }],
      },

      spacing: {
        'gutter': '1.5rem',
        'gutter-mobile': '0.75rem',
        'margin': '3rem',
        'margin-mobile': '1rem',
        'space-xs': '0.25rem',
        'space-sm': '0.5rem',
        'space-md': '1rem',
        'space-lg': '1.5rem',
        'space-xl': '2.5rem',
        'space-2xl': '4rem',
        '18': '4.5rem',
        '22': '5.5rem',
      },

      borderRadius: {
        'sm': '0.125rem',
        'DEFAULT': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.25rem',
      },

      boxShadow: {
        'glow': '0 0 30px -5px rgba(0, 242, 254, 0.25)',
        'glow-secondary': '0 0 35px -5px rgba(221, 183, 255, 0.25)',
        'glow-lg': '0 0 50px -10px rgba(0, 242, 254, 0.38)',
        'inner-glow': 'inset 0 0 20px rgba(0, 242, 254, 0.1)',
        'card': '0 12px 32px rgba(0, 0, 0, 0.5)',
        'card-hover': '0 20px 45px rgba(0, 242, 254, 0.14)',
      },

      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },

  plugins: [],
};
