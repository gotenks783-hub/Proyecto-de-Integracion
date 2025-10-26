const btnGestionServicio = document.getElementById('btnGestionServicio')
const btnPersonalizacion = document.getElementById('btnPersonalizacion')
const btnGestionInventario = document.getElementById('btnGestionInventario')

let ubiPanel = window.localStorage.getItem('EstadoPanel') || '/panel/personalizacion/'

const contenidoPanel = document.getElementById('contenidoPanel')




fetch(ubiPanel).then(response => response.text()).then(html => {
    contenidoPanel.innerHTML = html
    comprobarSeccion()
})



btnGestionInventario.addEventListener('click', () => {
    fetch('/panel/inventario/').then(response => response.text()).then(html => {
        contenidoPanel.innerHTML = html
        window.localStorage.setItem('EstadoPanel', '/panel/inventario')
        comprobarSeccion()
    })

})

btnGestionServicio.addEventListener('click', () => {

    fetch('/panel/servicios/').then(response => response.text()).then(html => {
        contenidoPanel.innerHTML = html
        window.localStorage.setItem('EstadoPanel', '/panel/servicios')
        comprobarSeccion()
    })
})


btnPersonalizacion.addEventListener('click', () => {

    fetch('/panel/personalizacion/').then(response => response.text()).then(html => {
        contenidoPanel.innerHTML = html
        window.localStorage.setItem('EstadoPanel', '/panel/personalizacion')
        comprobarSeccion()
    })
})



// Seccion Personalizacion pa que no bugee

function comprobarSeccion() {


    iniciarSeccionPersonalizacion()
    inciarSeccionServicios()




}

function eliminarImagen(id, itemImagen){

    let token = document.querySelector('[name=csrfmiddlewaretoken]').value

    fetch(`/api/imagenes/${id}/`,{
        method: 'DELETE',
        headers: {

            'X-CSRFToken': token
        }}
    )
    .then(response => {

        if (response.ok){

            Swal.fire({
                position: "center",
                icon: "success",
                theme: 'bootstrap-5',
                title: "Se eliminó correctamente la imagen",
                showConfirmButton: false,
                timer: 1500
            });
              seccionImagenes.removeChild(itemImagen)

        }else{

             Swal.fire({
                    position: "center",
                    icon: "error",
                    theme: 'bootstrap-5',
                    title: "No se pudo eliminar la imagen",
                    text: 'Intenta de nuevo',
                    showConfirmButton: false,
                    timer: 1500
                });
        }

      

    })

}


function cargarImagenesPanel(){

fetch('/api/imagenes/')
            .then(response => response.json())
            .then(data => {
                let btns = seccionImagenes.querySelectorAll('button')
                let ImagenesCargadas = []
                for (let btn of btns){
                    let idCargado = btn.getAttribute('id').replace('btnEliminarImagen', '')
                    ImagenesCargadas.push(parseInt(idCargado))
                }
                for (let img of data){

                    if (!ImagenesCargadas.includes(img.id)){
                    let div = document.createElement('div')
                    div.classList.add('item-imagen')
                    div.innerHTML = `
                    <img class="rounded-3" src="${img.imagen}">
                    <button id='btnEliminarImagen${img.id}' class="bi bi-trash btn btn-eliminar btn-sm position-absolute end-0 m-1"></button>
                    `
                    seccionImagenes.appendChild(div)

                    }
                    
                
                }
            })

}



function comprobarTemaActual(temas){


    temas.forEach((btn)=>{

            if(btn.getAttribute('id').replace('btnTema', '').toLowerCase() == temaActual.toLowerCase()){
                 btn.classList.remove('bi-circle')
                btn.classList.add('bi-check-circle')
                }

        })

}



function iniciarSeccionPersonalizacion() {


    if (window.localStorage.getItem('EstadoPanel') === '/panel/personalizacion') {

        let errorNombre = document.getElementById('error_nombre')
        let errorDescripcion = document.getElementById('error_descripcion')
        let errorDireccion = document.getElementById('error_direccion')
        let errorHorario = document.getElementById('error_horario')
        let errorTelefono = document.getElementById('error_telefono')
        let errorEmail = document.getElementById('error_email')
       

        const btnDatosNegocio = document.getElementById('btnDatosNegocio')
        const btnGuardarDatosNegocio = document.getElementById('btnGuardarDatosNegocio')

        const formDatosNegocio = document.getElementById('formDatosNegocio')
        let inputsNegocio = formDatosNegocio.querySelectorAll('.form-control')

        const seccionTemas = document.getElementById('seccionTemas');
        const temas = seccionTemas.querySelectorAll('button')

        const temaActual = document.querySelector('body').getAttribute('data-tema')


        temas.forEach((btn)=>{

            if(btn.getAttribute('id').replace('btnTema', '').toLowerCase() == temaActual.toLowerCase()){
                 btn.classList.remove('bi-circle')
                btn.classList.add('bi-check-circle')
                }

        })


        

        console.log(temaActual)

        let temaNuevo = ''

        seccionTemas.addEventListener('click', (ev)=>{

            if (ev.target.classList.contains('bi-circle'))

                {

  temaNuevo = {
                    nombre: ev.target.id.replace('btnTema', '').toLowerCase()
                }
                fetch('/api/tema/1/', {
                    body: JSON.stringify(temaNuevo),
                    method: 'PUT',
                    headers : {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': formDatosNegocio.querySelector('[name=csrfmiddlewaretoken]').value
                    }

                }).then(response => {

                    if (response.ok){
                         Swal.fire({
                    position: "center",
                    icon: "success",
                    title: "Se cambió el tema correctamente",
                    showConfirmButton: false,
                    theme: 'bootstrap-5',
                    timer: 1500
                    });

                    document.querySelector('body').setAttribute('data-tema', temaNuevo.nombre)

                    temas.forEach((btn) => {

                            if (btn.getAttribute('id').replace('btnTema', '').toLowerCase() == temaNuevo.nombre.toLowerCase()) {
                                btn.classList.remove('bi-circle')   
                                btn.classList.add('bi-check-circle')
                            }else{
                                btn.classList.add('bi-circle')
                                btn.classList.remove('bi-check-circle')

                            }

                        })
                    

                    }else{

                    Swal.fire({
                    position: "center",
                    icon: "error",
                    title: "No se pudo cambiar el tema",
                    text: 'Intente de nuevo',
                    showConfirmButton: false,
                    theme: 'bootstrap-5',
                    timer: 1500
                    });

                    }

                })

                }
              

        })


        btnGuardarDatosNegocio.addEventListener('click', ()=>{
            console.log(formDatosNegocio)
            let form = new FormData(formDatosNegocio)
            console.log(form)
            fetch(`/api/negocio/1/`,{
                method: 'PATCH',
                body: form,
                headers: {

                    'X-CSRFToken': form.get('csrfmiddlewaretoken')

                }
            })
            .then(response => {

                if (!response.ok){

                     return response.json().then(errorData =>{

                        throw errorData                  
                      })
                     }
                return response.json()


            }).then(data =>{

                    errorNombre.innerHTML = ''
                    errorDescripcion.innerHTML = ''
                    errorDireccion.innerHTML = ''
                    errorHorario.innerHTML = ''
                    errorTelefono.innerHTML = ''
                    errorEmail.innerHTML = ''

                    console.log(data)
                    Swal.fire({
                    position: "center",
                    icon: "success",
                    title: "Se modificó correctamente los datos del negocio",
                    showConfirmButton: false,
                    theme: 'bootstrap-5',
                    timer: 1500
                    });

            })
            .catch(error =>{

                console.log(error)
                    errorNombre.innerHTML = 'nombre' in error ? error.nombre[0] : ''
                    errorDescripcion.innerHTML = 'descripcion' in error ? error.descripcion[0] : ''
                    errorDireccion.innerHTML = 'direccion' in error ? error.direccion[0] : ''
                    errorHorario.innerHTML =  'horario_atencion' in error ? error.horario_atencion[0] : ''
                    errorTelefono.innerHTML = 'telefono' in error ? error.telefono[0] : ''
                    errorEmail.innerHTML = 'email' in error ? error.email[0] : ''


                    Swal.fire({
                        position: "center",
                        icon: "error",
                        title: "No se pudo modificar los datos del negocio",
                        showConfirmButton: false ,
                        timer: 1500,
                        theme: 'bootstrap-5',
                      
                    });


            })


        })

       
        fetch('/api/negocio/1/')
        .then(response => response.json())
        .then(data =>{
                console.log(inputsNegocio[0])
            inputsNegocio[0].value = data.nombre
            inputsNegocio[1].value = data.descripcion
            inputsNegocio[2].value = data.direccion
            inputsNegocio[3].value = data.horario_atencion
            inputsNegocio[4].value = data.telefono
            inputsNegocio[5].value = data.email

        })


        btnDatosNegocio.addEventListener('click', ()=>{

            if (btnDatosNegocio.classList.contains('bi-lock')){

                btnDatosNegocio.classList.remove('bi-lock')
                btnDatosNegocio.classList.add('bi-unlock')

                btnGuardarDatosNegocio.removeAttribute('disabled')

                inputsNegocio.forEach((input)=>{

                    input.removeAttribute('disabled')
                })

            }else{
                btnDatosNegocio.classList.add('bi-lock')
                btnDatosNegocio.classList.remove('bi-unlock')

                btnGuardarDatosNegocio.setAttribute('disabled', 'disabled')

                inputsNegocio.forEach((input)=>{

                    input.setAttribute('disabled', 'disabled')
                
                })
            }


        })

        const seccionImagenes = document.getElementById('seccionImagenes')

    
    //     let formatoImg = `<div class="item-imagen">
    //     <img class="rounded-3" src="https://elcomercio.pe/resizer/v2/6Y2EDIISGFGVFANEVDCR5LCG34.jpg?auth=f58b5c647a09717054d85bb8b9a6bc624bfcb14fe9c60b5246730ea6a513e2b0&width=1198&height=690&quality=75&smart=true" alt="">
    //     <button class="btn btn-eliminar btn-sm position-absolute end-0 m-1"><i class="bi bi-trash"></i></button>
    // </div>`

        seccionImagenes.addEventListener('click', (ev)=>{

            if (ev.target.classList.contains('btn-eliminar')){

                let id = ev.target.id.replace('btnEliminarImagen', '')
                console.log(id)

                   Swal.fire({
                    title: "¿Estas seguro de eliminar la imagen?",
                    icon: "warning",
                    theme: 'bootstrap-5',
                    showCancelButton: true,
                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",
                    confirmButtonText: "Si"
                }).then((result) => {
                    if (result.isConfirmed) {
                            
                        eliminarImagen(id, ev.target.closest('div'))

                    }
                });

            }

        })

        cargarImagenesPanel()

        

        const dropZoneCarrusel = document.getElementById('drop-carrusel')
        const inputImagen = dropZoneCarrusel.querySelector('input')
        const formDrop = document.getElementById('form-drop')

        inputImagen.addEventListener('click', (ev) => {

            ev.preventDefault()

        })
        // const btnTemaAzul= document.getElementById('btnTemaAzul')
        // const btnTemaMorado= document.getElementById('btnTemaMorado')
        // const btnTemaClaro= document.getElementById('btnTemaClaro')

        // btnTemaAzul.addEventListener('click', ()=>{
        // })
        function actualizarTema(nombreTema) {

        
        }

        dropZoneCarrusel.addEventListener('dragover', (ev) => {

            ev.preventDefault()
            dropZoneCarrusel.classList.add('drop-activo')
            console.log('si')
        })

        dropZoneCarrusel.addEventListener('click', () => {

            inputImagen.click()

        })

        dropZoneCarrusel.addEventListener('dragleave', () => {

            dropZoneCarrusel.classList.remove('drop-activo')


        })

        dropZoneCarrusel.addEventListener('drop', (ev) => {


            ev.preventDefault()
            const files = ev.dataTransfer.files;

            if (files.length) {
                console.log(inputImagen.files)
                inputImagen.files = files
                let form = new FormData(formDrop)

                fetch('/api/imagenes/')
                    .then(response => response.json())
                    .then(data => {

                        if (data.length >= 5) {
                            Swal.fire({
                                position: "center",
                                icon: "error",
                                title: "No se pueden agregar más de 5 imagenes",
                                text: 'Borra una imagen para agregar otra',
                                showConfirmButton: false,
                                timer: 1500,
                                theme: 'bootstrap-5'
                            });
                        } else {
                            fetch(`/api/imagenes/`, {
                                method: 'POST',
                                body: form,
                            }
                            ).then(response => {

                                console.log(response)
                                if (response.ok) {

                                    Swal.fire({
                                        position: "center",
                                        icon: "success",
                                        title: "Se agregó correctamente la imagen",
                                        showConfirmButton: false,
                                        timer: 1500,
                                        theme: 'bootstrap-5'
                                    });


                                    cargarImagenesPanel()

                                } else {
                                    Swal.fire({
                                        position: "center",
                                        icon: "error",
                                        title: "No se pudo agregar la imagen",
                                        text: 'Intenta de nuevo',
                                        showConfirmButton: false,
                                        timer: 1500,
                                        theme: 'bootstrap-5'
                                    });

                                }

                            })
                        }


                    })




            }

            dropZoneCarrusel.classList.remove('drop-activo')

        })



    }

}

function inciarSeccionServicios() {

    if (window.localStorage.getItem('EstadoPanel') === '/panel/servicios') {




        // btnAgregarServicio.addEventListener('click', ()=>{

        //     validarFormAgregarServicio()
        // })
        const formServicio = document.getElementById('formServicio')
        const tbody = document.querySelector('tbody')
        const modalEditServicio = new bootstrap.Modal(document.getElementById('modalEditServicio'))
        const modalAgregarServicio = new bootstrap.Modal(document.getElementById('modalAgregarServicio'))

        const btnAgregarServicio = document.getElementById('btnAgregarServicio')

        tbody.innerHTML = ''


        fetch("/api/servicios")
            .then(response => response.json())
            .then(data => {
                for (let s of data) {

                    let tr = document.createElement('tr')
                    tr.innerHTML = `
                                <td>${s.nombre}</td>
                                <td class='text-break'>${s.descripcion}</td>
                                <td>$${s.valor}</td>
                                <td class='botones' style='width:15%'>
                                <button id='btnEditar${s.id}' class="btn btn-editar btn-sm">Editar</button>
                                <button id='btnEliminar${s.id}' class="btn btn-eliminar btn-sm">Eliminar</button>
                                </td>
                
                `
                    tr.setAttribute('id', `idFila${s.id}`)
                    tbody.appendChild(tr)

                }
            })

        btnAgregarServicio.addEventListener('click', (ev) => {

            ev.preventDefault()
            validarYEnviarFormServicio(formServicio, modalAgregarServicio)

        })


        tbody.addEventListener('click', (ev) => {

            if (ev.target.classList.contains('btn-eliminar')) {

                let id = ev.target.id.replace('btnEliminar', '')


                Swal.fire({
                    title: "¿Estas seguro de eliminar el servicio?",
                    icon: "warning",
                    theme: 'bootstrap-5',
                    showCancelButton: true,
                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",
                    confirmButtonText: "Si"
                }).then((result) => {
                    if (result.isConfirmed) {

                        eliminarServicio(id, ev.target.closest('tr'))

                    }
                });



            }

            if (ev.target.classList.contains('btn-editar')) {


                let id = ev.target.id.replace('btnEditar', '')
                let formEdit = document.getElementById('formModalEdit')

                fetch(`/api/servicios/${id}/`)
                    .then(response => response.json())
                    .then(data => {

                        formEdit.dataset.idEdit = id

                        document.querySelector('#id_nombre_edit').value = data.nombre
                        document.querySelector('#id_descripcion_edit').value = data.descripcion
                        document.querySelector('#id_valor_edit').value = data.valor


                        modalEditServicio.show()

                        let btnEditServicio = document.getElementById('btnEditServicio')

                        btnEditServicio.addEventListener('click', (ev) => {

                            ev.preventDefault()
                            editServicio(formEdit, modalEditServicio)

                        })

                    })




            }

        })


    }
}

function editServicio(form, modalEditServicio) {

    let idEdit = form.dataset.idEdit

    let nombreServicioEdit = document.getElementById('id_nombre_edit').value
    let descripcionServicioEdit = document.getElementById('id_descripcion_edit').value
    let valorServicioEdit = document.getElementById('id_valor_edit').value

    let listaValores = [nombreServicioEdit, descripcionServicioEdit, valorServicioEdit]

    let mensajeEditServicio = document.getElementById('mensajeEditServicio')

    if (!nombreServicioEdit || !descripcionServicioEdit || !valorServicioEdit) {

        mensajeEditServicio.innerHTML = 'Los campos no pueden quedar vacios'
        return

    }

    let formEdit = new FormData(form)

    fetch(`/api/servicios/${idEdit}/`, {
        method: 'PATCH',
        body: formEdit,
        // DRF necesita el token CSRF para peticiones POST
        headers: {
            'X-CSRFToken': formEdit.get('csrfmiddlewaretoken')
        }
    }).then(response =>{


        if (response.ok){
            let fila = document.getElementById(`idFila${idEdit}`)

            let campos = fila.querySelectorAll('td')

            campos.forEach((campo, index) => {

                if (!campo.classList.contains('botones'))
                    campo.textContent = listaValores[index]

            })

            modalEditServicio.hide()

            Swal.fire({
                position: "center",
                icon: "success",
                title: "Se editó correctamente",
                showConfirmButton: false,
                timer: 1500,
                theme: 'bootstrap-5'
            });

        }else{

            Swal.fire({
                position: "center",
                icon: "error",
                title: "Error al editar el servicio",
                text: 'Intente de nuevo',
                showConfirmButton: false,
                timer: 1500,
                theme: 'bootstrap-5'
            });

        }

    })

    
   


}



function eliminarServicio(id, fila) {

    const csrftToken = document.querySelector('[name=csrfmiddlewaretoken]').value

    fetch(`/api/servicios/${id}/`, {
        method: 'DELETE',
        headers: {

            'X-CSRFToken': csrftToken
        }
    })
        .then(response => {

            if (response.ok) {

                fila.remove()
                Swal.fire({
                    position: "center",
                    icon: "success",
                    theme: 'bootstrap-5',
                    title: "Se eliminó correctamente el servicio",
                    showConfirmButton: false,
                    timer: 1500
                });



            } else {

                Swal.fire({
                    position: "center",
                    icon: "error",
                    theme: 'bootstrap-5',
                    title: "No se pudo eliminar el servicio",
                    text: 'Intente de nuevo',
                    showConfirmButton: false,
                    timer: 1500
                });

            }

        })
}



function validarYEnviarFormServicio(form, modalAgregarServicio) {

    let nombreServicio = document.getElementById('id_nombre').value
    let descripcionServicio = document.getElementById('id_descripcion').value
    let valorServicio = document.getElementById('id_valor').value
    let mensajeAgregarServicio = document.getElementById('mensajeAgregarServicio')


    if (!nombreServicio || !descripcionServicio || !valorServicio) {
        mensajeAgregarServicio.classList.remove('oculto');
        mensajeAgregarServicio.innerHTML = 'Los campos no pueden quedar vacios';
        setTimeout(() => {
            mensajeAgregarServicio.classList.add('oculto');
        }, 5000);
        return; // Detiene la función si falta algo
    }

    const formData = new FormData(form);

    // ==========================================================
    // 🔥 LÓGICA NUEVA: Envío con FETCH a la API
    // ==========================================================
    fetch('/api/servicios/', {
        method: 'POST',
        body: formData,
        // DRF necesita el token CSRF para peticiones POST
        headers: {
            'X-CSRFToken': formData.get('csrfmiddlewaretoken')
        }
    })
        .then(response => {
            // DRF nos dirá si algo salió mal (ej: 'valor' no es un número)
            if (!response.ok) { // Si la respuesta NO es 2xx (ej: es un error 400)
                // Convertimos la respuesta de error a JSON y la "rechazamos"
                // para que caiga en el .catch()
                return response.json().then(errors => Promise.reject(errors));
            }
            // Si la respuesta es 201 (Created), convertimos el nuevo
            // objeto creado (el nuevo servicio) a JSON
            return response.json();
        })
        .then(nuevoServicio => {
            // ¡ÉXITO!
            mensajeAgregarServicio.classList.remove('oculto', 'alert-danger');
            mensajeAgregarServicio.classList.add('alert-success'); // Opcional: clase de éxito
            Swal.fire({
                position: "center",
                icon: "success",
                title: "Se agregó correctamente el servicio",
                showConfirmButton: false,
                timer: 1500,
                theme: 'bootstrap-5'
            });
            modalAgregarServicio.hide()
            mensajeAgregarServicio.innerHTML = ''
            form.reset(); // Limpia el formulario

            // (Opcional, pero recomendado): Añade la nueva fila a la tabla
            // sin tener que recargar toda la lista.
            const tbody = document.querySelector('tbody');
            let tr = document.createElement('tr');
            tr.innerHTML = `
        <th scope="row">${nuevoServicio.id}</th>
        <td>${nuevoServicio.nombre}</td>
        <td class'text-break'>${nuevoServicio.descripcion}</td>
        <td>$${nuevoServicio.valor}</td>
        <td class="w-25">
            <button id='btnEditar${nuevoServicio.id}' class="btn btn-editar btn-sm">Editar</button>
            <button id='btnEliminar${nuevoServicio.id}' class="btn btn-eliminar btn-sm">Eliminar</button>
        </td>
    `;
            tbody.appendChild(tr);

            setTimeout(() => {
                mensajeAgregarServicio.classList.add('oculto');
                mensajeAgregarServicio.classList.remove('alert-success');
            }, 5000);

        })
        .catch(errors => {
            // ¡ERROR DE VALIDACIÓN DE DRF!
            // 'errors' será un objeto como: { 'valor': ['Un número válido es requerido.'] }
            console.error(errors);
            mensajeAgregarServicio.classList.remove('oculto')
            // Muestra el primer error que encuentre
            let errorMsg = Object.values(errors)[0][0];
            mensajeAgregarServicio.innerHTML = errorMsg;
        });


}