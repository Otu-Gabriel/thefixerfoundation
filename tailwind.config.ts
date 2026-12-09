import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B2148",
          deep: "#07152F",
          mid: "#16356F",
        },
        orange: {
          DEFAULT: "#F39212",
          deep: "#D4790A",
        },
        sand: {
          DEFAULT: "#F7F4EF",
          deep: "#EADFCF",
        },
        ink: "#172033",
        muted: "#5E6B7E",
        line: "#E6E1D8",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "sans-serif"],
        display: ["var(--font-fraunces)", "serif"],
      },
      boxShadow: {
        card: "0 18px 50px -28px rgba(11, 33, 72, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
