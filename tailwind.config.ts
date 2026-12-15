import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        navy: { 950: "#040D1F", 900: "#061430", 800: "#0A1F44", 700: "#12305F", 600: "#1B4180" },
        brand: { DEFAULT: "#3DBE5A", light: "#5FD679", dark: "#2A9A44" },
        sun: "#F2C230",
        mist: { 50: "#F7F9FB", 100: "#EEF2F6", 200: "#E1E7EE", 400: "#94A3B8", 600: "#5B6B80" },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
      },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(24px)" }, to: { opacity: "1", transform: "none" } },
        "slow-zoom": { from: { transform: "scale(1.08)" }, to: { transform: "scale(1)" } },
        glow: { "0%,100%": { opacity: "0.45" }, "50%": { opacity: "1" } },
      },
      animation: {
        "fade-up": "fade-up .9s cubic-bezier(.2,.7,.2,1) both",
        "slow-zoom": "slow-zoom 2.4s cubic-bezier(.2,.7,.2,1) both",
        glow: "glow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
