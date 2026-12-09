import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        ink: "var(--text)",
        muted: "var(--muted)",
        line: "var(--line)",
        violet: "var(--violet)",
        cyan: "var(--cyan)",
        warm: "var(--warm)",
        paper: "var(--paper)",
      },
      fontFamily: {
        sans: ["Kanit", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -14px, 0)" },
        },
        "grid-pan": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "64px 64px" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "grid-pan": "grid-pan 18s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
