import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Noto Serif SC"', "Georgia", "serif"],
        han: ['"Noto Serif SC"', '"Cormorant Garamond"', "serif"],
        body: ['"Inter"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        cosmos: "#06050d",
        ink: "#0c0a18",
        paper: "#f7f5ed",
        bone: "#cdc7b5",
        zhen: "#22d3ee",
        shan: "#f5b942",
        mei: "#f472b6",
        muted: "#5b5b6e",
      },
    },
  },
  plugins: [],
};

export default config;
