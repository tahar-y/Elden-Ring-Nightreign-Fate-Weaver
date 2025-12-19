/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Spectral Blue - Primary Accent
                spectral: {
                    100: '#d4e6f5',
                    200: '#afcce1',
                    300: '#8ab3ce',
                    400: '#5a93c7', // Primary accent
                    500: '#236494', // Deep blue
                    600: '#1b4f75',
                    700: '#133a56',
                    800: '#0d141e', // Modal background
                    900: '#0a0f14',
                },
                gold: {
                    100: '#F9F1D8',
                    200: '#F3E3B1',
                    300: '#EDD58A',
                    400: '#E7C763',
                    500: '#D4AF37', // Base Gold
                    600: '#AA8C2C',
                    700: '#806921',
                    800: '#554616',
                    900: '#2B230B',
                },
                silver: {
                    100: '#F5F5F5',
                    200: '#EBEBEB',
                    300: '#C0C0C0', // Base Silver
                    400: '#A6A6A6',
                    500: '#8C8C8C',
                    600: '#737373',
                    700: '#595959',
                    800: '#404040',
                    900: '#262626',
                },
                charcoal: {
                    500: '#4A4A4A',
                    600: '#3D3D3D',
                    700: '#2E2E2E',
                    800: '#1F1F1F',
                    900: '#121212', // Base Dark
                    950: '#0A0A0A',
                }
            },
            fontFamily: {
                fantasy: ['Cinzel', 'serif'],
                serif: ['Times New Roman', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            animation: {
                'subtle-zoom': 'subtle-zoom 20s infinite alternate ease-in-out',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                'subtle-zoom': {
                    '0%': { transform: 'scale(1)' },
                    '100%': { transform: 'scale(1.1)' },
                }
            }
        },
    },
    plugins: [],
}
