import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171412",
        paper: "#fffdf8",
        mist: "#f5f1ea",
        gold: "#b48a42",
        clay: "#a95f45",
        teal: "#2f6f73"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(23, 20, 18, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
