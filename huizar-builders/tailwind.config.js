/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#040b18",
          900: "#071630",
          800: "#0c2147",
          700: "#14305f",
          600: "#1f4280",
        },
        azure: { DEFAULT: "#5b8cff", light: "#9cbcff", dark: "#2a55c9" },
        ice: "#dfe8f6",
        mist: "#f2f5fa",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      letterSpacing: { luxe: "0.3em" },
      maxWidth: { site: "92rem" },
      transitionTimingFunction: { expo: "cubic-bezier(0.19, 1, 0.22, 1)" },
    },
  },
  plugins: [],
};
