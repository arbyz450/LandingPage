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
      // One fluid type scale for every headline on the site.
      fontSize: {
        "display-2xl": ["clamp(4rem, 10.5vw, 11rem)", { lineHeight: "0.92", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(3rem, 7vw, 7.5rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.25rem, 5vw, 5.25rem)", { lineHeight: "1.04", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(2rem, 3.4vw, 3.5rem)", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
        "display-sm": ["clamp(1.6rem, 2.2vw, 2.25rem)", { lineHeight: "1.15" }],
      },
      maxWidth: { site: "92rem" },
      transitionTimingFunction: { expo: "cubic-bezier(0.19, 1, 0.22, 1)" },
    },
  },
  plugins: [],
};
