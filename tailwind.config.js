/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        blush: "#f7d6de",
        rose: "#e55a7a",
        wine: "#561c2d",
        petal: "#fff5f6",
        ink: "#1f1020",
        gold: "#f0c675"
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        body: ["ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        bloom: "0 24px 80px rgba(86, 28, 45, 0.22)"
      },
      animation: {
        drift: "drift 16s ease-in-out infinite",
        rise: "rise 0.9s ease-out both",
        shimmer: "shimmer 10s linear infinite"
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -12px, 0)" }
        },
        rise: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        },
        shimmer: {
          from: { backgroundPosition: "0% 50%" },
          to: { backgroundPosition: "200% 50%" }
        }
      }
    }
  },
  plugins: []
};
