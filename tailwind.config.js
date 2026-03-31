/**
 * Tailwind CSS config for NativeWind
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1976d2",
        secondary: "#2a4a5a",
        accent: "#ffd700",
        background: "#0f0f1e",
        surface: "#1e1e2e",
        text: "#ffffff",
        muted: "#b0b0c0",
      },
    },
  },
  plugins: [],
};
