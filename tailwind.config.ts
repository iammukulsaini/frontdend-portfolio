import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          light: "#FFFBF2",
          dark: "#0E0E12",
        },
        surface: {
          light: "#FFFFFF",
          dark: "#17171F",
          mutedLight: "#F5EFE0",
          mutedDark: "#1F1F2B",
        },
        ink: {
          light: "#111115",
          dark: "#FAF7EE",
          mutedLight: "#4A4A57",
          mutedDark: "#B8B5C4",
        },
        accent: {
          lime: "#C6FF3D",
          limeBright: "#D4FF5E",
          coral: "#FF5A4F",
          coralBright: "#FF7066",
          cobalt: "#2F5BFF",
          cobaltBright: "#5278FF",
          yellow: "#FFD21F",
          yellowBright: "#FFDC4D",
        },
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "system-ui", "sans-serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-space-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "hero-fluid": [
          "clamp(2.75rem, 6.8vw, 5.5rem)",
          { lineHeight: "0.96", letterSpacing: "-0.035em" },
        ],
        "section-fluid": [
          "clamp(2rem, 4.2vw, 3.35rem)",
          { lineHeight: "1.02", letterSpacing: "-0.03em" },
        ],
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px #111115",
        "brutal-md": "6px 6px 0px 0px #111115",
        "brutal-lg": "8px 8px 0px 0px #111115",
        "brutal-sm": "2px 2px 0px 0px #111115",
        "brutal-lime": "4px 4px 0px 0px #C6FF3D",
        "brutal-coral": "4px 4px 0px 0px #FF5A4F",
        "brutal-cobalt": "4px 4px 0px 0px #2F5BFF",
        "brutal-yellow": "4px 4px 0px 0px #FFD21F",
        "brutal-dark": "4px 4px 0px 0px #FAF7EE",
        "brutal-dark-lg": "6px 6px 0px 0px #C6FF3D, 0 0 24px rgba(198, 255, 61, 0.16)",
      },
      borderRadius: {
        chunky: "14px",
        card: "18px",
        pill: "9999px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "marquee-reverse": "marquee-reverse 34s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
