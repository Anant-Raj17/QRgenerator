import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        panel: "#f6efe0",
        ink: "#1c1c1c",
        accent: "#f25f4c"
      },
      fontFamily: {
        display: ["'Space Grotesk'", "ui-sans-serif", "system-ui"],
        body: ["'DM Sans'", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};

export default config;
