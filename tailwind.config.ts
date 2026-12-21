import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", sm: "1.5rem", lg: "2rem" },
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        "brand-green": "#237A24",
        "deep-green": "#18551F",
        "leaf-green": "#58B947",
        "harvest-yellow": "#F7D64A",
        "soft-yellow": "#FFF6CC",
        cream: "#FFFDF5",
        surface: "#FFFFFF",
        "text-primary": "#243124",
        "text-muted": "#667366",
        border: "#E7EBDD",
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1200px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(36, 49, 36, 0.04), 0 8px 24px -12px rgba(36, 49, 36, 0.12)",
        lift: "0 2px 4px rgba(36, 49, 36, 0.05), 0 18px 40px -18px rgba(24, 85, 31, 0.28)",
      },
      backgroundImage: {
        weave:
          "repeating-linear-gradient(45deg, rgba(35,122,36,0.05) 0 1px, transparent 1px 14px), repeating-linear-gradient(-45deg, rgba(35,122,36,0.05) 0 1px, transparent 1px 14px)",
        "weave-light":
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 16px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.06) 0 1px, transparent 1px 16px)",
      },
      keyframes: {
        "fade-down": {
          from: { opacity: "0", transform: "translateY(-6px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-down": "fade-down 180ms ease-out",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
