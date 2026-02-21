import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
  // @ts-expect-error: Tailwind's safelist is not typed in Config
  safelist: [
    "bg-red-500",
    "text-center",
    /^hover:/,
    /^toast-/, // for ReactToastify dynamic classes
  ],
};

export default config;
