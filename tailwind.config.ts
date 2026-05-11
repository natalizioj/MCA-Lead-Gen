import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f7ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          400: "#3b82f6",
          500: "#1d4ed8",
          600: "#1e40af",
          700: "#1e3a8a",
          900: "#0b1f4d"
        },
        accent: {
          500: "#16a34a",
          600: "#15803d"
        }
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"]
      },
      boxShadow: {
        card: "0 4px 24px -8px rgba(15, 23, 42, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
