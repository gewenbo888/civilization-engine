import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // deep space — the void every layer is suspended in
        ink: {
          950: "#05070f",
          900: "#080b18",
          800: "#0e1326",
          700: "#161d38",
          600: "#222c52",
          500: "#33406f",
        },
        // gilt gold — the unifying accent, starlight on navy
        gold: {
          600: "#b8901f",
          500: "#e8c24a",
          400: "#f2d472",
          300: "#f7e4a6",
        },
        // cool white neutrals — text on the void
        ghost: {
          50: "#f6f8ff",
          100: "#e7ecfa",
          200: "#bcc6e4",
          300: "#8593ba",
          500: "#586288",
          700: "#2a3252",
        },
      },
      fontFamily: {
        display: ['"Sora"', "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ['"Manrope"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        zh: ['"Noto Sans SC"', "sans-serif"],
      },
      boxShadow: {
        panel: "inset 0 1px 0 rgba(231,236,250,0.05), 0 24px 60px -28px rgba(0,0,0,0.96)",
        glow: "0 0 40px -8px rgba(232,194,74,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
