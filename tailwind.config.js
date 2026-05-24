export default {
  content: ["./Galeria-Fotos/**/*.html", "./Galeria-Fotos/**/*.js"],
  theme: {
    extend: {
      screens: {
        mdx: "900px", //breakpoint intermedio
      },
    },
  },

  plugins: [require("@tailwindcss/cli")],
}
