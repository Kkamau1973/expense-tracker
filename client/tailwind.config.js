/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Source Serif 4'", "serif"],
        sans: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      colors: {
        ink: {
          950: "#0d1b2a",
          900: "#132638",
          800: "#1c3550",
          700: "#28496b",
        },
        bone: {
          50: "#faf9f6",
          100: "#f2f0ea",
          200: "#e7e3d8",
        },
        copper: {
          500: "#b5652d",
          600: "#9c5223",
          400: "#c98a52",
        },
        sage: {
          500: "#5f7a63",
        },
      },
    },
  },
  plugins: [],
};
