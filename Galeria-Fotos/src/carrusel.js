const contenedor = document.getElementById("container")
const carrusel = document.getElementById("carrusel")
const imgGaleria = document.getElementById("imgGaleria")
import { numeroFotos, imagenID } from "./abrirGaleria"
import { valueI } from "./siguienteAtras"

contenedor.addEventListener("click", (e) => {
  if(e.target.closest("a")){
  for (let i = 0; i < numeroFotos; i++) {
    const plantilla = `<a href="#" id="${i+1}"><img src="./img/${imagenID}/${i+1}.jpg" alt="" class="carruselImg"></a>`

    carrusel.innerHTML += plantilla
  }
}

})

function resetPlantilla() {
  while(carrusel.firstChild){
    carrusel.removeChild(carrusel.firstChild)
  }
}

carrusel.addEventListener("click", (e) => {
    e.preventDefault()

    const imgenClick = e.target.closest("a").id
    const iPosition = imgenClick

    imgGaleria.setAttribute("src", `./img/${imagenID}/${imgenClick}.jpg`)

    valueI(iPosition)
 
})



export { resetPlantilla }
