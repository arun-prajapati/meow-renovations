// Tailwind build for this site. After adding new Tailwind classes, rebuild css/tailwind.css:
//   npx tailwindcss@3.4.17 -c tailwind.config.js -o css/tailwind.css --minify
module.exports = Object.assign({
  content: ["./*.html", "./*/index.html", "./blogs/*.html", "./js/**/*.js", "./scripts/*.mjs"],
}, {
        theme: {
          extend: {
            colors: {
              cream: "#F6F1E8",
              sand: "#EDE3D2",
              bone: "#FBF8F2",
              taupe: "#A89684",
              clay: "#8B7355",
              ink: "#1F1B16",
              stone: "#6B6359",
              softgrey: "#E8E4DC",
              accent: "#C9A66B",
            },
            fontFamily: {
              display: ["Fraunces", "serif"],
              sans: ["Manrope", "system-ui", "sans-serif"],
            },
          },
        },
      });
