import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0A0A0C",
        panel: "#121215",
        ink: "#FAFAFA",
        muted: "#8E8E98",
        accent: "#FF570A",
        mint: "#25E2A8",
        diff: "#FF4D4D",
      },
      borderColor: { hair: "rgba(255,255,255,0.08)" },
      fontFamily: {
        sans: ["var(--font-geist)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: { display: "-0.03em" },
    },
  },
  plugins: [],
};

export default config;
