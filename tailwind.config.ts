import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#FCFAF7",
        section: "#F7F2EE",
        "parchment-light": "#FFFDFC",
        mauve: "#74445F",
        "dusty-rose": "#BFA7B3",
        plum: "#5D334B",
        ink: "#3F3038",
        "soft-border": "#E9DFE4",
      },
      boxShadow: {
        invitation: "0 22px 54px rgba(63, 48, 56, 0.08)",
        soft: "0 14px 34px rgba(93, 51, 75, 0.07)",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
