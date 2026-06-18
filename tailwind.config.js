import { fileURLToPath } from "url";
import path from "path";

const dir = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('tailwindcss').Config} */
export default {
  // Absolute paths so utility scanning works regardless of the process cwd
  // (the dev server is launched from the monorepo root, not this folder).
  content: [
    path.join(dir, "index.html"),
    path.join(dir, "src/**/*.{ts,tsx}"),
  ],
  theme: {
    extend: {
      colors: {
        // Variable-backed so a single root class flips the whole site light/dark.
        ink: {
          DEFAULT: "rgb(var(--c-bg) / <alpha-value>)",
          900: "rgb(var(--c-bg-900) / <alpha-value>)",
          800: "rgb(var(--c-bg-800) / <alpha-value>)",
          700: "rgb(var(--c-bg-700) / <alpha-value>)",
          600: "rgb(var(--c-bg-600) / <alpha-value>)",
        },
        cloud: {
          DEFAULT: "rgb(var(--c-fg) / <alpha-value>)",
          muted: "rgb(var(--c-fg-muted) / <alpha-value>)",
          dim: "rgb(var(--c-fg-dim) / <alpha-value>)",
        },
        // Hairlines / faint surfaces — white on dark, near-black on light.
        line: "rgb(var(--c-line) / <alpha-value>)",
        iris: {
          DEFAULT: "rgb(var(--style-accent) / <alpha-value>)",
          400: "rgb(var(--style-accent) / <alpha-value>)",
          600: "rgb(var(--style-accent) / <alpha-value>)",
        },
        sky: {
          DEFAULT: "rgb(var(--style-accent-2) / <alpha-value>)",
          400: "rgb(var(--style-accent-2) / <alpha-value>)",
        },
        sunset: {
          DEFAULT: "#FF8A5B",
          400: "#FFA77E",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
        mono: ['"Space Mono"', "ui-monospace", "monospace"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        playfair: ['"Playfair Display"', "Georgia", "serif"],
        retro: ['"Monoton"', "cursive"],
        poppins: ['"Poppins"', "system-ui", "sans-serif"],
        orbitron: ['"Orbitron"', "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      opacity: {
        8: "0.08",
        12: "0.12",
        15: "0.15",
      },
      maxWidth: {
        wrap: "1240px",
      },
      backgroundImage: {
        "iris-grad":
          "linear-gradient(120deg, rgb(var(--style-accent)) 0%, rgb(var(--style-accent)) 45%, rgb(var(--style-accent-2)) 100%)",
        "sunset-grad": "linear-gradient(120deg, #FF8A5B 0%, #FFB37E 100%)",
        "noise": "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};
