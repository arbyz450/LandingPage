/** @type {import('tailwindcss').Config} */

// Display sizes follow the spec's fluid scale. Below about 380px wide the
// floors shrink with the viewport (the min() inside each clamp), so the longest
// heading words ("PRECONSTRUCTION", "HEADQUARTERS", "BUILDINGS") never overflow
// a plate or wrap mid-word at 320px. From 390px up the spec values apply.
const hero = "clamp(min(3.25rem, calc((100vw - 4rem) / 5.5)), 10vw, 11rem)";

module.exports = {
  // lib/ is scanned too: class names set from helpers (for example a state
  // class added with classList) must not be purged.
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#071630",
          950: "#040b18",
          900: "#071630",
          800: "#0c2147",
          700: "#14305f",
          600: "#1f4280",
        },
        // Radial highlight inside plates only.
        glow: "#173a74",
        // The signature blue: accent ink on white (8.16:1) and the light end of the satin.
        cobalt: { DEFAULT: "#0b4f96", light: "#1863b0" },
        // azure: focus ring, text on navy only. azure-light: labels on navy (never on the band or cobalt).
        azure: { DEFAULT: "#5b8cff", light: "#9cbcff", dark: "#2a55c9" },
        // Text inks on white: primary 18:1, body 9.31:1, meta 5.76:1.
        ink: { DEFAULT: "#071630", 2: "#3b4760", 3: "#5a6680" },
        ink2: "#3b4760",
        ink3: "#5a6680",
        rule: "#d9dee8",
        ice: "#dfe8f6",
        mist: "#f4f7fb",
        // Form field underline at rest (navy at 55% on white, 4.03:1).
        field: "#777f8d",
      },
      // The gradients live as CSS variables in globals.css; these keys expose
      // them as bg-* utilities. "ice-satin" (not "ice") so bg-ice stays a colour.
      backgroundImage: {
        satin: "var(--grad-satin)",
        "satin-hover": "var(--grad-satin-hover)",
        "ice-satin": "var(--grad-ice)",
        "ice-satin-hover": "var(--grad-ice-hover)",
        band: "var(--grad-band)",
        plate: "var(--grad-plate)",
        // Resolved on the element itself, so --hair follows the surface it sits on.
        hair: "linear-gradient(90deg, transparent 0%, var(--hair) 50%, transparent 100%)",
        "hair-left": "linear-gradient(90deg, var(--hair) 0%, transparent 100%)",
        wash: "var(--wash)",
        footer: "var(--grad-footer)",
        "scrim-hero-bottom": "var(--scrim-hero-bottom)",
        "scrim-hero-left": "var(--scrim-hero-left)",
        "scrim-film": "var(--scrim-film)",
        "scrim-process": "var(--scrim-process)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
      },
      // One fluid scale for every headline. Titles are set in capitals.
      fontSize: {
        hero: [hero, { lineHeight: "0.86", letterSpacing: "-0.02em" }],
        // Kept as an alias of `hero` until every page has migrated.
        "display-2xl": [hero, { lineHeight: "0.86", letterSpacing: "-0.02em" }],
        "display-xl": ["clamp(min(2.5rem, calc((100vw - 3rem) / 7)), 5.6vw, 6rem)", { lineHeight: "0.95", letterSpacing: "-0.015em" }],
        "display-lg": ["clamp(min(2rem, calc((100vw - 3rem) / 10)), 3.9vw, 4.1rem)", { lineHeight: "1", letterSpacing: "-0.01em" }],
        "display-md": ["clamp(1.6rem, 2.6vw, 2.75rem)", { lineHeight: "1.05", letterSpacing: "-0.005em" }],
        "display-sm": ["clamp(1.25rem, 1.6vw, 1.6rem)", { lineHeight: "1.15", letterSpacing: "0" }],
        // Inner-page H1 (ServiceHero): fits "OFFICE PRECONSTRUCTION SERVICES" inside a plate at 320px.
        "page-title": ["clamp(min(2.4rem, calc((100vw - 4rem) / 10)), 5.4vw, 5.6rem)", { lineHeight: "0.95", letterSpacing: "-0.015em" }],
        // Commitment words: sentence case, not uppercase.
        figure: ["clamp(3.2rem, 6.4vw, 6.4rem)", { lineHeight: "0.95", letterSpacing: "-0.02em" }],
      },
      borderRadius: { plate: "1.5rem", "plate-sm": "1rem" },
      boxShadow: {
        header: "0 1px 24px rgba(7, 22, 48, 0.08)",
        curtain: "0 40px 80px rgba(4, 11, 24, 0.45)",
      },
      maxWidth: { site: "92rem", measure: "34rem", narrative: "56rem" },
      zIndex: { header: "67", menu: "66" },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.19, 1, 0.22, 1)",
        wipe: "cubic-bezier(0.77, 0, 0.18, 1)",
        zoom: "cubic-bezier(0.2, 1, 0.22, 1)",
      },
    },
  },
  plugins: [],
};
