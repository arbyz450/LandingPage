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
      letterSpacing: { luxe: "0.3em" },
      // One fluid type scale for every headline on the site.
      fontSize: {
        "display-2xl": ["clamp(3.4rem, 9.6vw, 10.5rem)", { lineHeight: "0.88", letterSpacing: "-0.015em" }],
        "display-xl": ["clamp(2.8rem, 6.4vw, 6.75rem)", { lineHeight: "0.98", letterSpacing: "-0.015em" }],
        "display-lg": ["clamp(2.25rem, 4.4vw, 4.5rem)", { lineHeight: "1.04", letterSpacing: "-0.01em" }],
        "display-md": ["clamp(2rem, 3.2vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.005em" }],
        "display-sm": ["clamp(1.5rem, 2vw, 2rem)", { lineHeight: "1.18" }],
      },
      maxWidth: { site: "92rem" },
      transitionTimingFunction: { expo: "cubic-bezier(0.19, 1, 0.22, 1)" },
    },
  },
  plugins: [],
};
