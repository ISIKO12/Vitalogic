import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Digital Green Theme
                primary: {
                    50: '#e6fff5',
                    100: '#b3ffe0',
                    200: '#80ffcc',
                    300: '#4dffb8',
                    400: '#1affa3',
                    500: '#00e68a', // Main brand color
                    600: '#00b36b',
                    700: '#00804d',
                    800: '#004d2e',
                    900: '#001a0f',
                },
                // Nutrition Color Coding
                calories: {
                    low: '#10b981',
                    medium: '#f59e0b',
                    high: '#ef4444',
                },
                protein: '#8b5cf6',
                carbs: '#f59e0b',
                fat: '#ec4899',
                // UI Colors
                background: {
                    DEFAULT: '#0a0a0a',
                    secondary: '#141414',
                    tertiary: '#1e1e1e',
                },
                surface: {
                    DEFAULT: 'rgba(255, 255, 255, 0.05)',
                    hover: 'rgba(255, 255, 255, 0.08)',
                    active: 'rgba(255, 255, 255, 0.12)',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Outfit', 'Inter', 'sans-serif'],
            },
            fontSize: {
                'display-lg': ['4.5rem', { lineHeight: '1.1', fontWeight: '700' }],
                'display-md': ['3.5rem', { lineHeight: '1.15', fontWeight: '700' }],
                'display-sm': ['2.5rem', { lineHeight: '1.2', fontWeight: '600' }],
            },
            spacing: {
                '18': '4.5rem',
                '88': '22rem',
                '128': '32rem',
            },
            borderRadius: {
                '4xl': '2rem',
            },
            boxShadow: {
                'glow-sm': '0 0 10px rgba(0, 230, 138, 0.3)',
                'glow-md': '0 0 20px rgba(0, 230, 138, 0.4)',
                'glow-lg': '0 0 30px rgba(0, 230, 138, 0.5)',
                'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
            },
            backdropBlur: {
                xs: '2px',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'slide-up': 'slideUp 0.5s ease-out',
                'slide-down': 'slideDown 0.5s ease-out',
                'scale-in': 'scaleIn 0.3s ease-out',
                'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
                'shimmer': 'shimmer 2s linear infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                scaleIn: {
                    '0%': { transform: 'scale(0.95)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 10px rgba(0, 230, 138, 0.3)' },
                    '50%': { boxShadow: '0 0 20px rgba(0, 230, 138, 0.6)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-1000px 0' },
                    '100%': { backgroundPosition: '1000px 0' },
                },
            },
        },
    },
    plugins: [],
}

export default config
