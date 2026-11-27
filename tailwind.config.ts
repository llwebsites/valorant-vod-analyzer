import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        valorant: {
          red: "#FF4655",
          dark: "#0F1923",
          darker: "#0A0E13",
          teal: "#00F0FF",
        },
      },
    },
  },
  plugins: [],
};
export default config;
