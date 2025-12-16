/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    green: '#4CC910', // Rolling pin green
                    dark: '#1a1a1a',
                    light: '#f5f5f5',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'], // Professional font
                display: ['Poppins', 'sans-serif'], // For headers
            }
        },
    },
    plugins: [],
}
