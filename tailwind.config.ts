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
        background: "var(--background)",
        foreground: "var(--foreground)",
        ecru: {
          DEFAULT: "#F9F8F5",
          50: "#FCFCFB",
          100: "#F9F8F5",
          200: "#F0EDE6",
          300: "#E5E1D5",
          muted: "#EFECE6",
        },
        emerald: {
          DEFAULT: "#1B3B2B",
          deep: "#1B3B2B",
          dark: "#12271C",
          light: "#28543D",
          soft: "#34664B",
          subtle: "rgba(27, 59, 43, 0.08)",
        },
        gold: {
          DEFAULT: "#D4AF37",
          champagne: "#D4AF37",
          light: "#EAD77B",
          dark: "#B89326",
          subtle: "rgba(212, 175, 55, 0.15)",
        },
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
