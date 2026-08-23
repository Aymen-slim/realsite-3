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
          blue: "#3a657f",
          "blue-light": "#6d94ad",
          "blue-tag": "#c5d4de",
          "bg-gray": "#eef1f3",
          "text-dark": "#5a636b",
          stroke: "#d7dce0",
          "stroke-dark": "#b8c0c6",
          ink: "#14191d",
          navy: "#163044",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "sans-serif"],
        display: ["var(--font-display)", "Cormorant Garamond", "serif"],
      },
      scale: {
        108: "1.08",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
