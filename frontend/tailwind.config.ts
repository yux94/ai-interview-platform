import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#080b10",
        panel: "#101720",
        panelSoft: "#151f2b",
        line: "#273343",
        cyan: "#30d5c8",
        green: "#8ef6b1",
        ink: "#e8f1ff",
        muted: "#91a4ba"
      }
    }
  },
  plugins: []
};

export default config;

