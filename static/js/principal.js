const indicadorImagen = document.querySelector('.carousel-indicators')
const espacioImagen = document.querySelector('.carousel-inner')


fetch('obtener_imagenes/')
  .then(response => response.json())
  .then(data => {

    imagenCarousel(data)
  

  })

function imagenCarousel(lista) {

  if (lista.length == 0){

    document.getElementById('carouselExampleIndicators').innerHTML = ''

  }else{


  lista.forEach((img, indice)=>{

    let isActive = indice == 0

    indicadorImagen.innerHTML += `<button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="${isActive ? '0': indice}" class="active" aria-current="true" aria-label="Slide ${indice + 1}"></button>`


    espacioImagen.innerHTML += `<div data-bs-interval="15000" class="carousel-item ${isActive ? 'active':''}">
      <img src="${img.url}" class="d-block w-100" alt="${img.titulo}">
    </div>`


  })

  }

  
}



function agregarServiciosPrincipal(array){

  const seccionServicio = document.getElementById('seccionServicios')


    for (let s of array){


      let div = document.createElement('div')
      div.classList.add('item-servicio')
      div.classList.add('tarjeta')
      div.classList.add('p-5')

      div.innerHTML = `

     <h3 class="texto-principal">${s.nombre}</h3>
     <p class="texto-secundario text-break">${s.descripcion}</p>
    

    `
    seccionServicio.appendChild(div)

    }


}

fetch("/panel/obtener_servicios").then(response => response.json()).then(data =>{
    agregarServiciosPrincipal(data)

  })


const btnAgendarCita = document.getElementById('btnAgendarCita')

btnAgendarCita.addEventListener('click', ()=>{

alert('Se vienen cositas... 😁')

})


const seccionNegocio = document.getElementById('infoNegocio')

let titulo = document.getElementById('tituloPagina')
let descripcion = document.getElementById('descripcionPagina')

let campos = seccionNegocio.querySelectorAll('li')

fetch('obtener_info_negocio/')
.then(response => response.json())
.then(data => {
  console.log(data)

  titulo.textContent = data.nombre
  descripcion.textContent = data.descripcion
  campos[0].textContent += data.direccion
  campos[1].textContent += data.horario_atencion
  campos[2].textContent += data.telefono
  campos[3].textContent += data.email
})