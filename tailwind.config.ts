import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: "#FBBF24",
          dark: "#0A0A0A",
          card: "#171717",
          border: "#262626",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-oswald)", "sans-serif"],
      },
      animation: {
  "spin-slow": "spin 5s linear infinite",
  "spin-reverse": "spin 3s linear infinite reverse",
  "loader": "loader 1.4s ease-in-out infinite",
},
    },
  },
  plugins: [],
};

export default config;