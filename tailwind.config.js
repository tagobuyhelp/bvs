/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '480px',
      },
      fontFamily: {
        sans: ["var(--font-open-sans)", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "sans-serif"],
        accent: ["var(--font-nunito)", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#2E7D32",
          hover: "#255D29",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#8D6E63",
          hover: "#6F564E",
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#FBC02D",
          hover: "#F9A825",
          foreground: "#0f172a",
        },
        success: {
          DEFAULT: "#81C784",
          hover: "#66BB6A",
          foreground: "#0f172a",
        },
        info: {
          DEFAULT: "#4FC3F7",
          hover: "#29B6F6",
          foreground: "#0f172a",
        },
        darkText: "#263238",
      },
      animation: {
        'spin-slow': 'spin 3s linear infinite',
      },
    },
  },
  plugins: [],
};
