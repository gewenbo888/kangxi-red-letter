import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // ink — warm lacquered black, the ground of the throne room at night
        ink: {
          950: "#120d08",
          900: "#1a130b",
          800: "#241a10",
          700: "#322516",
          600: "#43331f",
          500: "#5a472e",
        },
        // lacquer — vermilion / cinnabar red: the Red Letter itself, the seal, the throne (PRIMARY)
        lacquer: {
          700: "#7e160f",
          600: "#9e1b16",
          500: "#b8281d",
          400: "#c8362b",
          300: "#d9534a",
          200: "#e8807a",
        },
        // gold — imperial yellow / gilt: sovereignty, the gold thread, highlight
        gold: {
          600: "#b88a1f",
          500: "#c9a227",
          400: "#d9b441",
          300: "#e9cd6e",
          200: "#f3dd95",
        },
        // jade — celadon green: the missionaries' learning, synthesis, the literati
        jade: {
          600: "#266056",
          500: "#357d6c",
          400: "#4f9c87",
          300: "#79bba8",
        },
        // azure — porcelain blue-and-white: Europe, the sea routes, the foreign
        azure: {
          600: "#2a5f80",
          500: "#3a7ca0",
          400: "#5d9cbf",
          300: "#8fc0d8",
        },
        // paper — aged xuan paper / parchment: light text & surfaces on ink
        paper: {
          50: "#f7efdc",
          100: "#efe4cb",
          200: "#ddccab",
          300: "#bdab83",
          500: "#8a7a5b",
          700: "#4d4230",
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "ui-serif", "Georgia", "serif"],
        serif: ['"EB Garamond"', "ui-serif", "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Serif SC"', "serif"],
      },
      boxShadow: {
        imperial: "inset 0 1px 0 rgba(243,221,149,0.10), 0 28px 70px -32px rgba(0,0,0,0.96)",
        glow: "0 0 48px -10px rgba(201,162,39,0.55)",
        glowlacquer: "0 0 44px -10px rgba(200,54,43,0.55)",
        seal: "0 0 0 1px rgba(200,54,43,0.55), 0 0 30px -6px rgba(200,54,43,0.45)",
      },
      keyframes: {
        fadeup: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        sealpulse: {
          "0%,100%": { transform: "scale(1)", opacity: "0.9" },
          "50%": { transform: "scale(1.04)", opacity: "1" },
        },
      },
      animation: {
        fadeup: "fadeup 0.8s cubic-bezier(0.2,0.7,0.2,1) both",
        sealpulse: "sealpulse 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
