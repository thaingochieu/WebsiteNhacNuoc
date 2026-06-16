import type { Config } from "tailwindcss";

// In Tailwind v4, most config is handled in CSS via @theme
// This file is kept minimal for any JS-based config that's still needed
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
} satisfies Config;
