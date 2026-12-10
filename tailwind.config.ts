import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/data/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f6f6f5",
          100: "#e8e7e3",
          200: "#d1cfc8",
          300: "#b2aea3",
          400: "#918b7d",
          500: "#77705f",
          600: "#5f594b",
          700: "#4e4940",
          800: "#3b3730",
          900: "#26241f",
          950: "#14130f"
        },
        sand: {
          50: "#fbf8f3",
          100: "#f5efe3",
          200: "#ebdfc8",
          300: "#dfc9a3",
          400: "#d0ad78",
          500: "#c29557",
          600: "#b07f45",
          700: "#93663a",
          800: "#785234",
          900: "#63452e"
        },
        sage: {
          50: "#f4f7f4",
          100: "#e5ece5",
          200: "#cbd9cc",
          300: "#a7bfa9",
          400: "#7f9f82",
          500: "#5f8263",
          600: "#4a674d",
          700: "#3c533f",
          800: "#314335",
          900: "#29372d"
        }
      },
      fontFamily: {
        sans: [
          "var(--font-sans)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif"
        ],
        display: ["var(--font-display)", "Georgia", "Cambria", "Times New Roman", "serif"]
      },
      maxWidth: {
        "8xl": "88rem"
      },
      boxShadow: {
        card: "0 1px 2px rgba(20, 19, 15, 0.04), 0 12px 32px -16px rgba(20, 19, 15, 0.18)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
