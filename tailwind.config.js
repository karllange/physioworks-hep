// Tailwind build config. Run `npm run build:css` after changing classes in any page or script.
// The compiled file (styles/tailwind.css) is committed so GitHub Pages needs no build step.
module.exports = {
  content: [
    "./index.html",
    "./patient.html",
    "./hep-safety.js",
    "./scripts/*.js"
  ],
  theme: {
    extend: {
      colors: {
        blue: { 50: "#EEF1FC", 100: "#DCE3FA", 200: "#B9C6F4", 300: "#8A9FEA", 400: "#5672DC", 500: "#2A4BCB", 600: "#0F35BD", 700: "#0527AA", 800: "#041F87", 900: "#03196B", 950: "#020F45" },
        pw: { blue: "#0527AA", red: "#C80513", ink: "#0B1433", muted: "#5E6886", line: "#E4E8F1", surface: "#F5F7FB" }
      },
      fontFamily: {
        display: ["'Plus Jakarta Sans'", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  }
};
