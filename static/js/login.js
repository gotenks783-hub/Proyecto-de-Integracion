const btnCambiarFormLogin = document.getElementById('btnCambiarFormLogin')
const btnCambiarFormRegistro = document.getElementById('btnCambiarFormRegistro')

const formLogin = document.getElementById('formulario_login')
const formRegistro = document.getElementById('formulario_registro')

btnCambiarFormLogin.addEventListener('click', ()=>{

    cambiarForm()

})

btnCambiarFormRegistro.addEventListener('click', ()=>{

    cambiarForm()

})


function cambiarForm(){

    if (formLogin.classList.contains('oculto')){

        formLogin.classList.remove('oculto')
        formLogin.classList.add('animacion')
        formRegistro.classList.add('oculto')
        formRegistro.classList.remove('animacion')


    }else{
        formLogin.classList.add('oculto')
        formLogin.classList.remove('animacion')
        formRegistro.classList.add('animacion')
        formRegistro.classList.remove('oculto')

    }

}

const btnVerContraseña = document.getElementById('btnVerContraseña')
const inputContraseñaLogin = document.getElementById('id_password')

const btnVerContraseña1 = document.getElementById('btnVerContraseña1')
const btnVerContraseña2 = document.getElementById('btnVerContraseña2')

const inputContraseñaRegistro1 = document.getElementById('id_password1')
const inputContraseñaRegistro2 = document.getElementById('id_password2')

function verContraseña(btn, input){

    const icono = btn.querySelector('i')

    if (input.getAttribute('type') == 'password'){
        input.setAttribute('type', 'text')
        
        icono.classList.remove('bi-eye')
        icono.classList.add('bi-eye-slash')


    }else{
        input.setAttribute('type', 'password')
        icono.classList.add('bi-eye')
        icono.classList.remove('bi-eye-slash')
    }

}


btnVerContraseña.addEventListener('click', ()=>{

    verContraseña(btnVerContraseña, inputContraseñaLogin)

})

btnVerContraseña1.addEventListener('click', ()=>{

    verContraseña(btnVerContraseña1, inputContraseñaRegistro1)

})

btnVerContraseña2.addEventListener('click', ()=>{

    verContraseña(btnVerContraseña2, inputContraseñaRegistro2)

})