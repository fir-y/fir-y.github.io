import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.tsx", "./components/**/*.tsx"],
  theme: { extend: {
    colors: { sunset: "#FB8421", ember: "#FA4B35", bloom: "#FE6AA4", indigo: "#392CDD", mint: "#BFE1C9", sky: "#7AA8DA", teal: "#2C82A3", ink: "#14173A" },
    fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
    keyframes: { float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-14px)" } } },
    animation: { float: "float 7s ease-in-out infinite" },
  } },
} satisfies Config;
