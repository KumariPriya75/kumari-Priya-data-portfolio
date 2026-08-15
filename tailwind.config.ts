import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F6F7F5",
        "paper-dark": "#0D1117",
        ink: "#12203B",
        "ink-dark": "#E8ECF1",
        teal: {
          DEFAULT: "#1F6F6F",
          light: "#2E8B8B",
          dark: "#134A4A",
        },
        amber: {
          DEFAULT: "#D9A404",
          light: "#F2C230",
        },
        grid: "#D7DEE2",
        "grid-dark": "#1C2833",
        panel: "#FFFFFF",
        "panel-dark": "#131B26",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, #E4E9EC 1px, transparent 1px), linear-gradient(to bottom, #E4E9EC 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, #1C2833 1px, transparent 1px), linear-gradient(to bottom, #1C2833 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "28px 28px",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "count-bar": {
          "0%": { width: "0%" },
          "100%": { width: "var(--bar-width)" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        rise: "rise 0.6s ease-out forwards",
        "count-bar": "count-bar 1.1s ease-out forwards",
      },
    },
  },
  plugins: [],
};
export default config;
