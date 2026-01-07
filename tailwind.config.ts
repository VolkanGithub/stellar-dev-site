/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      perspective: {
        'tight': '500px',
        'normal': '1000px',
        'loose': '2000px',
      },
    },
  },
  plugins: [],
};