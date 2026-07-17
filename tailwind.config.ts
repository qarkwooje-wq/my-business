import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      // -- Brand Colors --
      // Placeholders — designer replaces these during planning.
      // Neutral gray by default so an unstyled build reads cleanly.
      // Do NOT treat these defaults as the project's identity.
      colors: {
        clay: {
          50: "#f7f2ea",
          100: "#efe6d6",
          200: "#dfcbad",
          300: "#cbae85",
          400: "#ab8b62",
          500: "#8b6f47",
          600: "#6f5738",
          700: "#57432c",
          800: "#3e2f20",
          900: "#281f16",
        },
        sage: {
          50: "#eef2ef",
          100: "#dce6e0",
          200: "#b8ccc1",
          300: "#93b2a3",
          400: "#6e9885",
          500: "#4a5d53",
          600: "#3b4a42",
          700: "#2c3831",
          800: "#1d2621",
          900: "#0f130f",
        },
        peach: {
          100: "#fbe9dc",
          300: "#f0c7a4",
          500: "#e8a87c",
          700: "#c17f4f",
        },
        paper: { DEFAULT: "#faf6f0", soft: "#f3ece1" },
        ink: { DEFAULT: "#2b2724", soft: "#6b5f52", faint: "#a89a89" },
      },
      // -- Font Family --
      fontFamily: {
        display: ["var(--font-gowun-batang)", "serif"],
        sans: ["var(--font-noto-sans-kr)", "system-ui", "sans-serif"],
        accent: ["var(--font-eb-garamond)", "serif"],
      },
      // -- Animations --
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
