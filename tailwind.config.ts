import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#4b7697",
          "blue-light": "#7fa5c0",
          "blue-tag": "#c1cfd9",
          "bg-gray": "#e8e8e8",
          "text-dark": "#676767",
          stroke: "#d0d0d0",
          "stroke-dark": "#bcbcbc",
        },
      },
      fontFamily: {
        sans: ["var(--font-lato)", "Lato", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
