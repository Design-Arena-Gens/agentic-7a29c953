import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-roboto)", ...defaultTheme.fontFamily.sans],
      },
      colors: {
        primary: {
          DEFAULT: "#3f51b5",
          foreground: "#ffffff",
          50: "#eef0ff",
          100: "#dcdffd",
          200: "#b8bdf6",
          300: "#949af0",
          400: "#6f77e9",
          500: "#3f51b5",
          600: "#35449a",
          700: "#2a377e",
          800: "#202a63",
          900: "#151c47",
        },
        muted: "#f5f7fb",
        "muted-foreground": "#52606d",
        border: "#e2e8f0",
      },
      spacing: {
        0: "0px",
        1: "4px",
        2: "8px",
        3: "12px",
        4: "16px",
        5: "20px",
        6: "24px",
        7: "28px",
        8: "32px",
        9: "36px",
        10: "40px",
      },
      boxShadow: {
        card: "0px 12px 32px 0px rgba(15, 23, 42, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
