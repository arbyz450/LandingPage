/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f0e0c",
        charcoal: "#1b1916",
        stone: "#2a2724",
        bone: "#f4f0e8",
        sand: "#e7e0d3",
        taupe: "#8a8174",
        bronze: { DEFAULT: "#a8844f", light: "#c7a774", dark: "#7f6338" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { luxe: "0.28em" },
      maxWidth: { site: "84rem" },
    },
  },
  plugins: [],
};
