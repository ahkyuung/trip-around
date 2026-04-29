import type { Config } from "tailwindcss";

/**
 * Trip Around — Tailwind config
 *
 * Layers the Andong/dancheong palette on top of the base Tamagotchi tokens.
 * Drop this into your Next.js project root.
 *
 * Usage:
 *   bg-andong-red, text-andong-ink, bg-paper, text-fg-muted
 *   font-serif (Noto Serif KR), font-display (Silkscreen), font-sans (Inter)
 *   shadow-andong, rounded-card
 *
 * Semantic tokens (bg, fg, accent, border) come from CSS vars defined in
 * globals.css so dark mode + theming Just Work.
 */

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ——— Semantic (driven by CSS vars in globals.css) ———
        bg: "var(--bg)",
        "bg-elevated": "var(--bg-elevated)",
        "bg-subtle": "var(--bg-subtle)",
        "bg-muted": "var(--bg-muted)",

        fg: "var(--fg)",
        "fg-muted": "var(--fg-muted)",
        "fg-subtle": "var(--fg-subtle)",
        "fg-on-accent": "var(--fg-on-accent)",

        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        "accent-soft": "var(--accent-soft)",
        "accent-fg": "var(--accent-fg)",
        "accent-2": "var(--accent-2)",

        border: "var(--border)",
        "border-strong": "var(--border-strong)",
        "border-focus": "var(--border-focus)",

        success: "var(--success)",
        warning: "var(--warning)",
        danger: "var(--danger)",
        info: "var(--info)",

        // ——— Andong/dancheong palette (literal, for accent paint) ———
        andong: {
          red: "#C8403C",
          "red-soft": "#F2DAD7",
          stamp: "#B0322D",
          indigo: "#1B3A57",
          "indigo-soft": "#D7DEE8",
          gold: "#D9A441",
          "gold-soft": "#F6E8C7",
          sage: "#4A6B3A",
          "sage-soft": "#DAE3CB",
          paper: "#F4ECDC",
          "paper-deep": "#E9DFC8",
          ink: "#2A2118",
        },

        // ——— Tamagotchi base scales (kept available for utility) ———
        purple: {
          1: "#FEFCFE", 2: "#FBF7FE", 3: "#F7EDFE", 4: "#F2E2FC",
          5: "#EAD5F9", 6: "#E0C4F4", 7: "#D1AFEC", 8: "#BE93E4",
          9: "#9747FF", 10: "#8B3DEF", 11: "#6E33C2", 12: "#402060",
        },
        mauve: {
          1: "#FDFCFD", 2: "#FAF9FB", 3: "#F2EFF3", 4: "#EAE7EC",
          5: "#E3DFE6", 6: "#DBD8E0", 7: "#D0CDD7", 8: "#BCBAC7",
          9: "#8E8C99", 10: "#84828E", 11: "#65636D", 12: "#211F26",
        },
      },

      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"], // Noto Serif KR for KR display
        display: ["var(--font-display)"], // Silkscreen for eyebrows/labels
        mono: ["var(--font-mono)"],
      },

      fontSize: {
        // Mirror the design-system scale
        "3xs": ["10px", { lineHeight: "1.4" }],
        "2xs": ["12px", { lineHeight: "1.4" }],
        xs: ["13px", { lineHeight: "1.4" }],
        sm: ["14px", { lineHeight: "1.5" }],
        md: ["16px", { lineHeight: "1.5" }],
        lg: ["18px", { lineHeight: "1.5" }],
        xl: ["20px", { lineHeight: "1.4" }],
        "2xl": ["24px", { lineHeight: "1.25" }],
        "3xl": ["30px", { lineHeight: "1.2" }],
        "4xl": ["36px", { lineHeight: "1.15" }],
        "5xl": ["48px", { lineHeight: "1.1" }],
        "6xl": ["60px", { lineHeight: "1.08" }],
        "7xl": ["72px", { lineHeight: "1.0" }],
      },

      spacing: {
        "0.5": "2px",
        "1": "4px",
        "1.5": "6px",
        "2": "8px",
        "2.5": "10px",
        "3": "12px",
        "3.5": "14px",
        "4": "16px",
        "5": "20px",
        "6": "24px",
        "7": "28px",
        "8": "32px",
        "10": "40px",
        "12": "48px",
        "14": "56px",
        "16": "64px",
        "20": "80px",
        "24": "96px",
      },

      borderRadius: {
        xs: "4px",
        sm: "8px",
        md: "10px",
        lg: "12px",
        xl: "16px",
        "2xl": "20px",
        "3xl": "28px",
        card: "16px",
        pill: "9999px",
      },

      boxShadow: {
        xs: "0 1px 2px rgba(151, 71, 255, 0.06)",
        sm: "0 2px 8px -2px rgba(151, 71, 255, 0.10), 0 1px 2px rgba(20, 14, 36, 0.04)",
        md: "0 4px 20px -8px rgba(151, 71, 255, 0.18), 0 2px 6px -2px rgba(20, 14, 36, 0.06)",
        lg: "0 12px 40px -12px rgba(151, 71, 255, 0.28), 0 4px 10px -4px rgba(20, 14, 36, 0.08)",
        xl: "0 24px 60px -16px rgba(151, 71, 255, 0.30), 0 8px 16px -8px rgba(20, 14, 36, 0.10)",
        andong:
          "0 12px 32px -12px rgba(200, 64, 60, 0.25), 0 4px 12px -4px rgba(42, 33, 24, 0.10)",
      },

      transitionTimingFunction: {
        spring: "cubic-bezier(0.16, 1, 0.3, 1)",
      },

      transitionDuration: {
        fast: "120ms",
        base: "180ms",
        slow: "280ms",
      },

      backgroundImage: {
        "dancheong-stripe":
          "linear-gradient(to right, #C8403C 0 25%, #D9A441 25% 50%, #4A6B3A 50% 75%, #1B3A57 75% 100%)",
        "grad-warm":
          "linear-gradient(135deg, #F76808 0%, #E93D82 100%)",
      },

      keyframes: {
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(217, 164, 65, 0.6)" },
          "50%": { boxShadow: "0 0 0 12px rgba(217, 164, 65, 0)" },
        },
        "slide-up": {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
      },
      animation: {
        "pulse-gold": "pulse-gold 2s ease-out infinite",
        "slide-up": "slide-up 280ms cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
