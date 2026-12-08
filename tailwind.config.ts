import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        roseSoft: {
          50: "#FFF8FA",
          100: "#FDF2F6",
          200: "#FCE7F3",
          300: "#FBCFE8",
          400: "#F472B6",
          500: "#EC4899",
          600: "#DB2777",
          700: "#BE185D",
        },
      },
      boxShadow: {
        glass: "0 8px 32px rgba(219, 39, 119, 0.06)",
        "card-hover": "0 16px 40px -12px rgba(219, 39, 119, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
