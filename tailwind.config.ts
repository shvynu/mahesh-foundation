import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

/**
 * Palette: white · deep blue · gold · a whisper of saffron.
 * All colours are CSS variables (see src/styles/globals.css) so light/dark mode
 * and future re-theming only touch one file.
 */
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        card: "hsl(var(--card) / <alpha-value>)",
        muted: "hsl(var(--muted) / <alpha-value>)",
        "muted-foreground": "hsl(var(--muted-foreground) / <alpha-value>)",
        border: "hsl(var(--border) / <alpha-value>)",
        primary: "hsl(var(--primary) / <alpha-value>)",
        "primary-foreground": "hsl(var(--primary-foreground) / <alpha-value>)",
        navy: { DEFAULT: "#0B1F4B", 950: "#060f2a", 900: "#0B1F4B", 800: "#12306b" },
        gold: { DEFAULT: "hsl(var(--gold) / <alpha-value>)", soft: "hsl(var(--gold-soft) / <alpha-value>)" },
        saffron: "hsl(var(--saffron) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        hindi: ["var(--font-hindi)", "sans-serif"],
      },
      borderRadius: { xl: "1rem", "2xl": "1.5rem", "3xl": "2rem" },
      boxShadow: {
        soft: "0 1px 2px hsl(220 40% 10% / .04), 0 12px 40px -12px hsl(220 40% 10% / .14)",
        glow: "0 0 0 1px hsl(var(--gold) / .35), 0 20px 60px -20px hsl(var(--gold) / .35)",
      },
      keyframes: {
        "splash-out": { "0%": { opacity: "1" }, "100%": { opacity: "0", visibility: "hidden" } },
        "splash-bar": { "0%": { transform: "scaleX(0)" }, "100%": { transform: "scaleX(1)" } },
        "fade-up": { "0%": { opacity: "0", transform: "translateY(24px)" }, "100%": { opacity: "1", transform: "none" } },
        "page-in": { "0%": { opacity: "0", transform: "translateY(8px)" }, "100%": { opacity: "1", transform: "none" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
      },
      animation: {
        "splash-out": "splash-out .6s ease .9s forwards",
        "splash-bar": "splash-bar .9s ease forwards",
        marquee: "marquee 40s linear infinite",
        "fade-up": "fade-up .8s cubic-bezier(.22,1,.36,1) both",
        "page-in": "page-in .45s cubic-bezier(.22,1,.36,1) both",
      },
    },
  },
  plugins: [typography],
};
export default config;
