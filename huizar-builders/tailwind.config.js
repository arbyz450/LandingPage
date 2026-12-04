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
        // The signature blue: the far end of every navy gradient.
        cobalt: { DEFAULT: "#0b4f96", light: "#1863b0" },
        azure: { DEFAULT: "#5b8cff", light: "#9cbcff", dark: "#2a55c9" },
        ink: "#30364a",
        rule: "#d9dee8",
        ice: "#dfe8f6",
        mist: "#f3f5f9",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      // One fluid scale for every headline. Titles are set in capitals, so the
      // scale runs a little smaller than it would for lower case.
      fontSize: {
        "display-2xl": ["clamp(3rem, 9vw, 10rem)", { lineHeight: "0.9", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(2.5rem, 5.6vw, 6rem)", { lineHeight: "0.95", letterSpacing: "-0.015em" }],
        "display-lg": ["clamp(2rem, 3.9vw, 4.1rem)", { lineHeight: "1", letterSpacing: "-0.01em" }],
        "display-md": ["clamp(1.6rem, 2.6vw, 2.75rem)", { lineHeight: "1.05", letterSpacing: "-0.005em" }],
        "display-sm": ["clamp(1.2rem, 1.5vw, 1.5rem)", { lineHeight: "1.15" }],
      },
      borderRadius: { plate: "1.5rem" },
      maxWidth: { site: "92rem" },
      transitionTimingFunction: { expo: "cubic-bezier(0.19, 1, 0.22, 1)" },
    },
  },
  plugins: [],
};
