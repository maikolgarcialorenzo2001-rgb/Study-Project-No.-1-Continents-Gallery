import { resetI } from "./siguienteAtras"
import { resetPlantilla } from "./carrusel"
const galeria = document.getElementById("galeria")
const btnCerrar = document.getElementById("btnCerrar")
const carrusel = document.getElementById("carrusel")

btnCerrar.addEventListener("click", () => {
  galeria.classList.remove("flex")
  galeria.classList.add("hidden")
  carrusel.classList.remove("flex")
  carrusel.classList.add("hidden")
  resetI()
  resetPlantilla()
})

document.addEventListener("keydown", (event) => {
  if (!galeria.classList.contains("hidden")) {
    if (event.key === "Escape") {
      galeria.classList.remove("flex")
      galeria.classList.add("hidden")
      carrusel.classList.remove("flex")
      carrusel.classList.add("hidden")
      resetI()
      resetPlantilla()
    }
  }
})
