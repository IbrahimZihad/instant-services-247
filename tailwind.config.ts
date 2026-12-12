import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4fb",
          100: "#dce8f7",
          200: "#b9d0ee",
          300: "#8aafdf",
          400: "#5688c8",
          500: "#3168ab",
          600: "#1d5090",
          700: "#123f77",
          800: "#002868",
          900: "#001f52",
          950: "#001031",
        },
        ink: {
          DEFAULT: "#0a1a33",
          soft: "#22395a",
          muted: "#5b6f8a",
        },
        cream: "#f5f7fb",
        signal: "#f85a00",
        gold: "#f89800",
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      boxShadow: {
        card: "0 18px 50px -24px rgba(0, 20, 54, 0.28)",
        lift: "0 24px 60px -20px rgba(0, 20, 54, 0.38)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 1px 1px, rgba(0, 40, 104, 0.14) 1px, transparent 0)",
      },
      maxWidth: {
        shell: "76rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
