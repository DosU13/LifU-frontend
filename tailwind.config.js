/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        pouch: "#9ca3af",
        sack: "#22c55e",
        chest: "#3b82f6",
        safe: "#a855f7",
        vault: "#f97316",
        sanctum: "#eab308",
      },
    },
  },
  plugins: [],
};
