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
        background: {
          DEFAULT: "#FFFFFF",
          secondary: "#F5F5F7",
          tertiary: "#EBEBED",
        },
        text: {
          DEFAULT: "#1D1D1F",
          secondary: "#6E6E73",
          muted: "#AEAEB2",
        },
        accent: {
          DEFAULT: "#0071E3",
          light: "#E8F1FB",
        },
        success: "#34C759",
        error: "#FF3B30",
        border: {
          DEFAULT: "rgba(0, 0, 0, 0.08)",
          subtle: "rgba(0, 0, 0, 0.08)"
        }
      },
      boxShadow: {
        subtle: "0 2px 12px rgba(0, 0, 0, 0.07)",
        large: "0 8px 40px rgba(0, 0, 0, 0.10)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
      letterSpacing: {
        tighter: "-0.025em",
        tight: "-0.015em",
        normal: "0",
        wide: "0.025em",
        wider: "0.05em",
        widest: "0.1em",
        hero: "-0.025em"
      },
      lineHeight: {
        tight: "1.04",
      }
    },
  },
  plugins: [],
};

export default config;
