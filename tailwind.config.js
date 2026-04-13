/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06111f",
        slate: "#0f1b2d",
        mist: "#99acc4",
        sky: "#7dd3fc",
        aqua: "#5eead4",
        lime: "#c7f36b",
        peach: "#ffb780",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(125, 211, 252, 0.2), 0 24px 80px rgba(6, 17, 31, 0.38)",
        lime: "0 18px 48px rgba(199, 243, 107, 0.22)",
      },
      backgroundImage: {
        noise:
          "radial-gradient(circle at top, rgba(125, 211, 252, 0.12), transparent 38%), radial-gradient(circle at bottom right, rgba(94, 234, 212, 0.14), transparent 34%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.35", transform: "scale(1)" },
          "50%": { opacity: "0.6", transform: "scale(1.08)" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseSlow: "pulseSlow 10s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
