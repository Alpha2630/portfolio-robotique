/** @type {import('tailwindcss').Config} */
export const content = [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
];
export const theme = {
    extend: {
        colors: {
            'neon-pink': '#ff3366',
            'neon-orange': '#ff6b3d',
        },
        animation: {
            'float': 'float 6s ease-in-out infinite',
            'pulse-slow': 'pulse 3s ease-in-out infinite',
            'glow': 'glow 2s ease-in-out infinite',
        },
        keyframes: {
            float: {
                '0%, 100%': { transform: 'translateY(0px)' },
                '50%': { transform: 'translateY(-20px)' },
            },
            glow: {
                '0%, 100%': { opacity: 0.5 },
                '50%': { opacity: 1 },
            },
        },
        backdropBlur: {
            xs: '2px',
        },
    },
};
export const plugins = [];