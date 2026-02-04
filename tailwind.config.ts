import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "#2F3336",
        input: "#2F3336",
        ring: "#2F3336",
        background: "#000000", // Pure Black
        foreground: "#E7E9EA", // X Text Color
        primary: {
          DEFAULT: "#FFFFFF", // White Buttons
          foreground: "#000000", // Black text on buttons
        },
        secondary: {
          DEFAULT: "#16181C", // Cards/Hovers
          foreground: "#E7E9EA",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "#71767B", // X Muted
          foreground: "#71767B",
        },
        accent: {
          DEFAULT: "#1D9BF0", // X Blue only for accents like Verify
          foreground: "#FFFFFF",
        },
        popover: {
          DEFAULT: "#000000",
          foreground: "#E7E9EA",
        },
        card: {
          DEFAULT: "#000000",
          foreground: "#E7E9EA",
        },
        sidebar: {
          DEFAULT: "#000000",
          foreground: "#E7E9EA",
          primary: "#FFFFFF",
          "primary-foreground": "#000000",
          accent: "#16181C",
          "accent-foreground": "#E7E9EA",
          border: "#2F3336",
          ring: "#2F3336",
        },
        "post-hover": "#080808", // Subtle hover for posts
        "like-active": "#F91880", // X Like Pink
        "share-active": "#1D9BF0",
        "text-secondary": "#71767B",
        "text-tertiary": "#536471",
        divider: "#2F3336",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "like-pop": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.3)" },
          "100%": { transform: "scale(1)" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "like-pop": "like-pop 0.3s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
