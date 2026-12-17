import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FAF9F5",
          100: "#F5ECDA",
          200: "#F3EAD8",
          300: "#F3EBDD",
        },
        sand: {
          DEFAULT: "#E0D0B0",
          200: "#EADFC8",
          300: "#E6D8BC",
        },
        ink: "#1C2B22",
        forest: {
          DEFAULT: "#1F4D3A",
          900: "#16382A",
          950: "#122C21",
          700: "#3A4A3F",
        },
        grape: {
          DEFAULT: "#6B4FA0",
          700: "#4A3378",
          100: "#E7DEF1",
        },
        alert: "#A8271E",
        gold: { DEFAULT: "#E2A72E", light: "#F2C14E" },
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        shell: "1200px",
      },
      keyframes: {
        tick: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        steam: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "40%": { opacity: ".9" },
          "100%": { opacity: "0", transform: "translateY(-16px)" },
        },
        chip: {
          "0%": { opacity: "0", transform: "translateY(14px) scale(.9)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        bob: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        pulse2: {
          "0%": { boxShadow: "0 0 0 0 rgba(127,211,164,.7)" },
          "70%": { boxShadow: "0 0 0 8px rgba(127,211,164,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(127,211,164,0)" },
        },
        printfeed: {
          "0%": { transform: "translateY(-92%)" },
          "100%": { transform: "translateY(0)" },
        },
        fadeup: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        tick: "tick 32s linear infinite",
        "tick-slow": "tick 46s linear infinite",
        steam: "steam 2.4s ease-in-out infinite",
        chip: "chip .6s ease both",
        bob: "bob 4s ease-in-out infinite",
        pulse2: "pulse2 2s infinite",
        fadeup: "fadeup .5s ease both",
      },
    },
  },
  plugins: [],
};

export default config;
