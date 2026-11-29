import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { ink: "#0b1b33", mute: "#5b6b82", line: "#e3e8f0", accent: "#2f5bea", wash: "#f5f8fd", teal: "#0f9aa8" } } },
  plugins: [] } satisfies Config;
