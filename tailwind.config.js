/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,jsx}",
        "./components/**/*.{js,jsx}",
        "./lib/**/*.{js,jsx}",
    ],
    theme: {
        extend: {
            colors: {
                ink: {
                    DEFAULT: "#111111",
                    soft: "#2b2b2b",
                },
                muted: "#6b6b6f",
                line: "#e6e6e6",
                surface: {
                    DEFAULT: "#f5f5f5",
                    strong: "#ebebeb",
                },
                accent: {
                    DEFAULT: "#ff5a1f",
                    soft: "#fff1eb",
                },
                sale: "#c8341b",
                success: "#0b7a4b",
            },
            fontFamily: {
                sans: [
                    "var(--font-sans)",
                    "ui-sans-serif",
                    "system-ui",
                    "sans-serif",
                ],
                display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
            },
            fontSize: {
                "display-xl": [
                    "clamp(3rem, 7vw, 6.5rem)",
                    { lineHeight: "0.9", letterSpacing: "-0.01em" },
                ],
                "display-lg": [
                    "clamp(2.25rem, 4.5vw, 4rem)",
                    { lineHeight: "0.95", letterSpacing: "-0.005em" },
                ],
                "display-md": [
                    "clamp(1.75rem, 3vw, 2.5rem)",
                    { lineHeight: "1", letterSpacing: "0" },
                ],
            },
            maxWidth: {
                page: "1440px",
            },
            borderRadius: {
                "4xl": "2rem",
            },
            boxShadow: {
                card: "0 1px 2px rgb(0 0 0 / 0.04), 0 12px 32px -16px rgb(0 0 0 / 0.18)",
                pop: "0 10px 40px -10px rgb(0 0 0 / 0.35)",
            },
            keyframes: {
                shimmer: {
                    "100%": { transform: "translateX(100%)" },
                },
                "fade-in": {
                    from: { opacity: "0" },
                    to: { opacity: "1" },
                },
                "slide-in-right": {
                    from: { transform: "translateX(100%)" },
                    to: { transform: "translateX(0)" },
                },
                "slide-up": {
                    from: { transform: "translateY(12px)", opacity: "0" },
                    to: { transform: "translateY(0)", opacity: "1" },
                },
            },
            animation: {
                shimmer: "shimmer 1.6s infinite",
                "fade-in": "fade-in 200ms ease-out",
                "slide-in-right": "slide-in-right 280ms cubic-bezier(0.2, 0.8, 0.2, 1)",
                "slide-up": "slide-up 240ms ease-out",
            },
        },
    },
    plugins: [],
};
