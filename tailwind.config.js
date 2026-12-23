/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#04101B",
        slate: "#0a1a2e",
        mist: "#ffffff",
        sky: "#9bf49f",
        aqua: "#9bf49f",
        lime: "#9bf49f",
        peach: "#9bf49f",
        white: "#ffffff",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Manrope", "sans-serif"],
      },
      boxShadow: {
        glow: "0 20px 50px rgba(4, 16, 27, 0.16)",
        lime: "0 12px 32px rgba(155, 244, 159, 0.16)",
      },
      backgroundImage: {
        noise:
          "radial-gradient(circle at top, rgba(4, 16, 27, 0.12), transparent 38%), radial-gradient(circle at bottom right, rgba(155, 244, 159, 0.14), transparent 34%)",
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
