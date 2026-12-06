import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  // Colours, type and motion come from the Gooclaim Design System through `src/site/theme.ts`
  // (CSS variables, light + dark) — never a second palette here.
  theme: { extend: {} },
  plugins: [],
} satisfies Config;
