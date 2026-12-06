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
          50: "#effbf3",
          100: "#d8f6e2",
          200: "#b3ecc9",
          300: "#7fdca6",
          400: "#46c37c",
          500: "#22a85d",
          600: "#148a49",
          700: "#106e3c",
          800: "#105832",
          900: "#0e482b",
          950: "#052a18",
        },
        ink: {
          DEFAULT: "#0c1f16",
          soft: "#243a2e",
          muted: "#5c7265",
        },
        cream: "#f6f9f3",
        signal: "#ffd21f",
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
        card: "0 18px 50px -24px rgba(6, 42, 24, 0.35)",
        lift: "0 24px 60px -20px rgba(6, 42, 24, 0.45)",
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 1px 1px, rgba(16,110,60,0.16) 1px, transparent 0)",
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
