import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(265 45% 5%)",
        foreground: "hsl(280 20% 98%)",
        card: "hsl(266 40% 8% / <alpha-value>)",
        border: "hsl(272 35% 22%)",
        primary: {
          DEFAULT: "hsl(270 91% 65%)",
          foreground: "hsl(265 45% 6%)",
        },
        secondary: {
          DEFAULT: "hsl(270 28% 16%)",
          foreground: "hsl(280 20% 98%)",
        },
        muted: {
          DEFAULT: "hsl(270 24% 13%)",
          foreground: "hsl(272 18% 66%)",
        },
        accent: {
          DEFAULT: "hsl(291 92% 62%)",
          foreground: "hsl(265 45% 6%)",
        },
        destructive: {
          DEFAULT: "hsl(0 72% 51%)",
          foreground: "hsl(280 20% 98%)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, hsl(272 40% 30% / 0.3) 1px, transparent 1px), linear-gradient(to bottom, hsl(272 40% 30% / 0.3) 1px, transparent 1px)",
        "glow-radial":
          "radial-gradient(circle at 50% 0%, hsl(270 91% 65% / 0.18), transparent 60%)",
      },
      borderRadius: {
        lg: "0.375rem",
        md: "0.25rem",
        sm: "0.125rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "particle-drift": {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(var(--drift-x), var(--drift-y), 0)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
