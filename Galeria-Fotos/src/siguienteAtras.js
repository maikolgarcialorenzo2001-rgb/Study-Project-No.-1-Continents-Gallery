import { numeroFotos, imagenID } from "./abrirGaleria"
const imgGaleria = document.getElementById("imgGaleria")
const btnSiguiente = document.getElementById("btnSiguiente")
const btnAtras = document.getElementById("btnAtras")
let i = 1

btnSiguiente.addEventListener("click", (e) => {
  if (i < numeroFotos) {
    i++
    imgGaleria.setAttribute("src", `./img/${imagenID}/${i}.jpg`)
  }
  imgGaleria.setAttribute("dataset-imgOpen", `./img/${imagenID}/${i}.jpg`)
})

btnAtras.addEventListener("click", (e) => {
  if (i > 1 && i <= numeroFotos) {
    i--
    imgGaleria.setAttribute("src", `./img/${imagenID}/${i}.jpg`)
  }
  imgGaleria.setAttribute("dataset-imgOpen", `./img/${imagenID}/${i}.jpg`)
})

function resetI() {
  i = 2
}

function valueI(a){
 i = a
}

export { resetI }

document.addEventListener("keydown", (event) => {
  if (!galeria.classList.contains("hidden")) {
    if (event.key === "ArrowRight") {
      if (i < numeroFotos) {
        i++
        imgGaleria.setAttribute("src", `./img/${imagenID}/${i}.jpg`)
      }
      imgGaleria.setAttribute("dataset-imgOpen", `./img/${imagenID}/${i}.jpg`)
    }

    if (event.key === "ArrowLeft") {
      if (i > 1 && i <= numeroFotos) {
        i--
        imgGaleria.setAttribute("src", `./img/${imagenID}/${i}.jpg`)
      }
      imgGaleria.setAttribute("dataset-imgOpen", `./img/${imagenID}/${i}.jpg`)
    }
  }
})

export {valueI}