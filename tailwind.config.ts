import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          deep: "#2D6A4F",
          light: "#74C69D",
          accent: "#B7E4C7",
          night: "#0D1F16",
          mist: "#F0F7F4",
          neural: "#52B788",
        },
        earth: "#6B4226",
        mist: "#F8FAF9",
        water: "#90E0EF",
        "text-primary": "#1B2D24",
        "text-secondary": "#4A7C5E",
      },
      fontFamily: {
        playfair: ["Playfair Display", "Georgia", "serif"],
        inter: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        "leaf-fall": "leafFall 8s ease-in-out infinite",
        "vine-grow": "vineGrow 1.5s ease-out forwards",
        "fade-up": "fadeUp 0.8s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        leafFall: {
          "0%": { transform: "translateY(-20px) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(100vh) rotate(360deg)", opacity: "0" },
        },
        vineGrow: {
          "0%": { height: "0%" },
          "100%": { height: "100%" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      backgroundImage: {
        "forest-gradient": "linear-gradient(135deg, #0D1F16 0%, #1a3a28 50%, #0D1F16 100%)",
        "mist-gradient": "linear-gradient(180deg, #F0F7F4 0%, #F8FAF9 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
