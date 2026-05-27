/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: "class",
    content: [
        "./app/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
        "./sections/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: "var(--bg)",
                text: "var(--text)",
                card: "var(--card)",
                border: "var(--border)",
                muted: "var(--muted)",
                nav: "var(--nav-text)",
                navHover: "var(--nav-hover)",
                navActive: "var(--nav-active)",
                button: "var(--button-bg)",
                buttonText: "var(--button-text)",
                buttonHover: "var(--button-hover)",
                tag: "var(--tag-bg)",
                tagText: "var(--tag-text)",
                tagBorder: "var(--tag-border)",
                input: "var(--input-bg)",
                inputText: "var(--input-text)",
                inputBorder: "var(--input-border)",
                inputPlaceholder: "var(--input-placeholder)",
            },
        },
    },
    plugins: [],
};