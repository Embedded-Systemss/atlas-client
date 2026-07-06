import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(222 47% 5%)",
        foreground: "hsl(210 40% 98%)",
        card: "hsl(222 40% 8% / <alpha-value>)",
        border: "hsl(217 33% 20%)",
        primary: {
          DEFAULT: "hsl(190 95% 55%)",
          foreground: "hsl(222 47% 5%)",
        },
        secondary: {
          DEFAULT: "hsl(217 33% 17%)",
          foreground: "hsl(210 40% 98%)",
        },
        muted: {
          DEFAULT: "hsl(217 33% 14%)",
          foreground: "hsl(215 20% 65%)",
        },
        accent: {
          DEFAULT: "hsl(199 89% 48%)",
          foreground: "hsl(210 40% 98%)",
        },
        destructive: {
          DEFAULT: "hsl(0 72% 51%)",
          foreground: "hsl(210 40% 98%)",
        },
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, hsl(217 33% 20% / 0.3) 1px, transparent 1px), linear-gradient(to bottom, hsl(217 33% 20% / 0.3) 1px, transparent 1px)",
        "glow-radial":
          "radial-gradient(circle at 50% 0%, hsl(190 95% 55% / 0.15), transparent 60%)",
      },
      borderRadius: {
        lg: "1rem",
        md: "0.75rem",
        sm: "0.5rem",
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
