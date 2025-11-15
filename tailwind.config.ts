import type { Config } from "tailwindcss";
import tokens from "./brand/tokens.json";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: tokens.spacing["4"],
        sm: tokens.spacing["6"],
        lg: tokens.spacing["8"],
      },
      screens: {
        sm: tokens.breakpoints.sm,
        md: tokens.breakpoints.md,
        lg: tokens.breakpoints.lg,
        xl: tokens.breakpoints.xl,
        "2xl": tokens.breakpoints["2xl"],
      },
    },
    extend: {
      fontFamily: {
        sans: [tokens.font.latinFamily, 'sans-serif'],
        cairo: [tokens.font.arabicFamily, 'sans-serif'],
      },
      fontSize: tokens.font.sizes,
      lineHeight: {
        tight: `${tokens.font.lineHeights.tight}`,
        normal: `${tokens.font.lineHeights.normal}`,
        relaxed: `${tokens.font.lineHeights.relaxed}`,
      },
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          foreground: "var(--color-on-primary)",
          hover: "var(--color-primary-hover)",
        },
        secondary: {
          DEFAULT: "var(--color-secondary)",
          foreground: "var(--color-on-secondary)",
          hover: "var(--color-secondary-hover)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          foreground: "var(--color-on-accent)",
          hover: "var(--color-accent-hover)",
        },
        destructive: {
          DEFAULT: "var(--color-error)",
          foreground: "var(--color-on-error)",
        },
        success: {
          DEFAULT: "var(--color-success)",
          foreground: "var(--color-on-success)",
        },
        warning: {
          DEFAULT: "var(--color-warning)",
          foreground: "var(--color-on-warning)",
        },
        info: {
          DEFAULT: "var(--color-info)",
          foreground: "var(--color-on-info)",
        },
        muted: {
          DEFAULT: "var(--color-muted)",
          foreground: "var(--color-on-muted)",
        },
        background: "var(--color-bg)",
        foreground: "var(--color-fg)",
        card: {
          DEFAULT: "var(--color-card)",
          foreground: "var(--color-fg)",
          hover: "var(--color-card-hover)",
        },
        border: "var(--color-border)",
        input: "var(--color-input)",
        ring: "var(--color-primary)",
      },
      borderRadius: {
        none: tokens.radius.none,
        sm: tokens.radius.sm,
        md: tokens.radius.md,
        lg: tokens.radius.lg,
        xl: tokens.radius.xl,
        "2xl": tokens.radius["2xl"],
        "3xl": tokens.radius["3xl"],
        full: tokens.radius.full,
      },
      spacing: tokens.spacing,
      boxShadow: tokens.shadows,
      transitionDuration: {
        fast: tokens.transition.fast,
        normal: tokens.transition.normal,
        slow: tokens.transition.slow,
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("tailwindcss-rtl"),
  ],
};

export default config;

