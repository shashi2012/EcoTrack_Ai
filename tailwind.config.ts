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
        // Core EcoTrack palette — deep canopy + moss/lichen accents
        canopy: {
          DEFAULT: "#0E1A13",
          50: "#F3F7F1",
          100: "#E1ECDC",
          200: "#B8D1AE",
          300: "#86AC76",
          400: "#5E8A4D",
          500: "#3F6B33",
          600: "#2B4F23",
          700: "#203B1B",
          800: "#162815",
          900: "#0E1A13",
          950: "#080F0A",
        },
        moss: {
          DEFAULT: "#4C7C59",
          light: "#6FA17B",
          dark: "#365B41",
        },
        lichen: {
          DEFAULT: "#9FC131",
          light: "#BFE05A",
          dark: "#7B9A22",
        },
        bark: {
          DEFAULT: "#1C2B20",
          light: "#26392B",
        },
        mist: {
          DEFAULT: "#EDF2E9",
          dim: "#D9E3D3",
        },
        clay: {
          DEFAULT: "#C9714B",
          light: "#DA9472",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "canopy-glow":
          "radial-gradient(120% 120% at 10% 0%, rgba(159,193,49,0.16) 0%, rgba(14,26,19,0) 55%)",
        "moss-gradient": "linear-gradient(135deg, #4C7C59 0%, #9FC131 100%)",
        "contour-lines":
          "repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 18px, rgba(159,193,49,0.08) 19px)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.25)",
        glow: "0 0 40px rgba(159, 193, 49, 0.25)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.95)", opacity: "0.7" },
          "70%": { transform: "scale(1.15)", opacity: "0" },
          "100%": { transform: "scale(0.95)", opacity: "0" },
        },
      },
      animation: {
        "spin-slow": "spin-slow 28s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.5s cubic-bezier(0.4,0,0.6,1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
