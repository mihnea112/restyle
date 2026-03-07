// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Primary UI/body font – Inter (from brand book)
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],

        // Headings / big titles – Anton, with Inter as fallback
        heading: ["var(--font-anton)", "var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-anton)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        "page-bg": "var(--color-page-bg)",
        "text-main": "var(--color-text-main)",
      },
    },
  },
  plugins: [],
};

export default config;
