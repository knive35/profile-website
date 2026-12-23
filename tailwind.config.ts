import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        page: "var(--page)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        link: "var(--link)",
        cobalt: "#2138c9",
        sun: "#ffc93c",
        night: "#11142b",
      },
      fontFamily: {
        sans: ["var(--font-grotesk)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
