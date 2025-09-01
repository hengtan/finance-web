// tailwind.config.js
const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
        "./app/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./pages/**/*.{ts,tsx}",
        "./src/**/*.{ts,tsx}",
    ],
    theme: {
        container: { center: true, padding: "1.5rem" },
        extend: {
            fontFamily: {
                sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
            },
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
                secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
                destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
                muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
                accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
                popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
                card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
            },
            borderRadius: { xl: "1rem", "2xl": "1.25rem", "3xl": "1.5rem" },
            boxShadow: {
                "soft-lg": "0 10px 25px -5px rgba(0,0,0,.35), 0 10px 10px -5px rgba(0,0,0,.25)",
            },
            keyframes: {
                "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
                "blur-in": { from: { filter: "blur(12px)" }, to: { filter: "blur(0)" } },
            },
            animation: {
                "fade-in": "fade-in .5s ease-out both",
                "blur-in": "blur-in .6s ease-out both",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};