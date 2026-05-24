const contenedor = document.getElementById("container")
const galeria = document.getElementById("galeria")
const imgGaleria = document.getElementById("imgGaleria")
const carrusel = document.getElementById("carrusel")
const continente = document.getElementById("continente")

let numeroFotos
let imagenID

contenedor.addEventListener("click", (e) => {
  e.preventDefault()

  if (e.target.closest("a")) {
    galeria.classList.remove("hidden")
    galeria.classList.add("flex")
    carrusel.classList.remove("hidden")
    carrusel.classList.add("flex")
  }

  const cantidad = e.target.closest("a").dataset.numftos
  const idGaleriaImagen = e.target.closest("a").id

  imgGaleria.setAttribute("src", `./img/${idGaleriaImagen}/1.jpg`)

  numeroFotos = parseInt(cantidad)
  imagenID = idGaleriaImagen

  switch (imagenID) {
    case "america":
      continente.textContent = "América"
      break
    case "europa":
      continente.textContent = "Europa"
      break
    case "africa":
      continente.textContent = "África"
      break
    case "asia":
      continente.textContent = "Asia"
      break
    case "oceania":
      continente.textContent = "Oceanía"
      break
    case "antartida":
      continente.textContent = "Antártida"
      break
  }
})

export { numeroFotos, imagenID }
