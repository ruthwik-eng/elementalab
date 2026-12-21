/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./contexts/**/*.{js,ts,jsx,tsx}",
        "./services/**/*.{js,ts,jsx,tsx}",
        "./App.tsx",
        "./index.tsx"
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                alkali: '#FF6B6B',
                alkaline: '#FFB86B',
                transition: '#FFD166',
                postTrans: '#E0AFA0',
                metalloid: '#9EE493',
                nonmetal: '#6ECFF6',
                halogen: '#7FFFD4',
                noble: '#C3B5FF',
                lanthanide: '#FFACE0',
                actinide: '#FFC9A3',
                unknown: '#D3D3D3',
            },
            gridTemplateColumns: {
                '18': 'repeat(18, minmax(0, 1fr))',
            }
        },
    },
    plugins: [],
}
