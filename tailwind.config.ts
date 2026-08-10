import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        aur: {
          50: "#fffbeb",
          100: "#fef3c7",
          200: "#fde68a",
          300: "#fcd34d",
          400: "#fbbf24",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
          800: "#92400e",
          900: "#78350f",
          gold: "#E5A910",
          accent: "#FFC72C",
        },
        anthracite: {
          50: "#f6f6f7",
          100: "#e1e3e6",
          200: "#c3c7cc",
          300: "#9ea4ad",
          400: "#7b828d",
          500: "#5d6470",
          600: "#474d57",
          700: "#343840",
          800: "#22252a",
          900: "#141619",
          950: "#0b0c0e",
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
