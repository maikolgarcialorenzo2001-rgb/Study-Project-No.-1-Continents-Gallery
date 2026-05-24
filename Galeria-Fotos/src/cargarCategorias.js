import data from "./datos/categorias"
const { categorias } = data
const contenedor = document.getElementById("container")

categorias.forEach((categoria) => {
  const plantilla = `<a href="#" id="${categoria.id}" class="relative continentes block w-45 h-60 md:w-52 lg:w-80 lg:mb-8 lg:h-44 overflow-hidden rounded-xl" data-numFtos="${categoria.numeroFotos}">
                <img class="w-full h-full object-cover" src="${categoria.imagenPortada}" alt="">

                <div class="absolute inset-0 bg-black/40 flex flex-col justify-end items-center pb-1 text-white">
                    <p class="font-bold text-lg drop-shadow-md">${categoria.nombre}</p>
                    <p class="text-sm drop-shadow">${categoria.numeroFotos}</p>
                </div>
            </a>`
  contenedor.innerHTML += plantilla
})

