import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        terracotta: {
          DEFAULT: "#C4714A",
          light: "#D4896A",
          dark: "#A85A35",
        },
        cream: {
          DEFAULT: "#F5F0E8",
          dark: "#E8E0D4",
        },
        charcoal: {
          DEFAULT: "#1C1C1E",
          light: "#2C2C2E",
          muted: "#48484A",
        },
        olive: {
          DEFAULT: "#6B7F3B",
          light: "#8FA055",
          dark: "#556629",
        },
        amber: {
          DEFAULT: "#D4A853",
          light: "#E4C078",
        },
        fresh: {
          DEFAULT: "#6B7F3B",
          warning: "#D4A853",
          danger: "#C4714A",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["3.5rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-md": ["2.5rem", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "display-sm": ["2rem", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
      },
      borderRadius: {
        DEFAULT: "12px",
        lg: "16px",
        xl: "20px",
      },
      boxShadow: {
        sm: "0 1px 2px rgba(28, 28, 30, 0.04), 0 1px 3px rgba(28, 28, 30, 0.06)",
        DEFAULT: "0 2px 8px rgba(28, 28, 30, 0.06), 0 4px 16px rgba(28, 28, 30, 0.04)",
        md: "0 4px 12px rgba(28, 28, 30, 0.08), 0 8px 24px rgba(28, 28, 30, 0.06)",
        lg: "0 8px 24px rgba(28, 28, 30, 0.1), 0 16px 48px rgba(28, 28, 30, 0.08)",
        xl: "0 16px 48px rgba(28, 28, 30, 0.12), 0 32px 64px rgba(28, 28, 30, 0.08)",
      },
      animation: {
        shimmer: "shimmer 2s infinite linear",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(3deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-back": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
