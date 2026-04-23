/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        skySoft: "#e8f3ff",
        lilacSoft: "#f1eaff",
        mintSoft: "#e8f8ef",
        textMain: "#1e293b",
        accentBlue: "#2d6cdf",
        accentLilac: "#7c6adf",
        accentGreen: "#2f8c63"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"]
      },
      boxShadow: {
        glow: "0 8px 30px rgba(45, 108, 223, 0.16)"
      }
    }
  },
  plugins: []
};
