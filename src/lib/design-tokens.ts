export const designTokens = {
  colors: {
    terracotta: "#C4714A",
    cream: "#F5F0E8",
    charcoal: "#1C1C1E",
    olive: "#6B7F3B",
    amber: "#D4A853",
  },
  spacing: {
    unit: 8,
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    "2xl": 48,
    "3xl": 64,
  },
  radius: {
    sm: 8,
    DEFAULT: 12,
    lg: 16,
    xl: 20,
    full: 9999,
  },
  shadows: {
    sm: "0 1px 2px rgba(28, 28, 30, 0.04), 0 1px 3px rgba(28, 28, 30, 0.06)",
    md: "0 4px 12px rgba(28, 28, 30, 0.08), 0 8px 24px rgba(28, 28, 30, 0.06)",
    lg: "0 8px 24px rgba(28, 28, 30, 0.1), 0 16px 48px rgba(28, 28, 30, 0.08)",
    xl: "0 16px 48px rgba(28, 28, 30, 0.12), 0 32px 64px rgba(28, 28, 30, 0.08)",
  },
  typeScale: {
    ratio: 1.25,
    base: 16,
  },
} as const;
