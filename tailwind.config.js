/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        fg: "#1a1a1a",
        muted: "#6b6b6b",
        hairline: "#e8e8e8",
      },
      fontFamily: {
        lora: ["var(--font-lora)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
      keyframes: {
        heroFadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        heroFadeUp: "heroFadeUp 0.9s ease-out forwards",
      },
    },
  },
  plugins: [],
};
