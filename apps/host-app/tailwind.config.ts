import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx}",
    // Scan package sources so Tailwind picks up classes used in shared packages
    "../../packages/core/src/**/*.{ts,tsx}",
    "../../packages/project-a/src/**/*.{ts,tsx}",
    "../../packages/project-b/src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
