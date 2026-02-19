/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'hang-dark': '#0f172a',
                'hang-deep': '#020617',
                'hang-neon': '#22c55e',
                'hang-error': '#ef4444',
            },
            fontFamily: {
                orbitron: ['Orbitron', 'sans-serif'],
                poppins: ['Poppins', 'sans-serif'],
            },
            boxShadow: {
                'neon': '0 0 10px #22c55e, 0 0 20px #22c55e',
                'neon-error': '0 0 10px #ef4444, 0 0 20px #ef4444',
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
