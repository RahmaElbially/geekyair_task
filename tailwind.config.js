/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                lightBlack: "#2E2F35",
                orangeColor: "#FF6D2C",
                titleColor: "#009387",
                darkGray: "#58595D"
            },
            fontFamily: {
                covered: ['"Covered By Your Grace"', 'cursive'],
            },
        },
    },
    plugins: [require('@tailwindcss/line-clamp'),]
}
