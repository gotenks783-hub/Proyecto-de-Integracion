from django.shortcuts import render, redirect
from django.http import HttpResponse
from .models import Usuario
from .forms import RegistroForm, LoginForm
from django.contrib.auth import login, authenticate, logout

# Create your views here.

# def registro(request):
#     if request.method == 'GET':
#         form = RegistroForm()
#         return render(request, 'login/registro.html', {'form': form})
#     else:
#         form = RegistroForm(request.POST)
#         if form.is_valid():
#             usuario = form.save(commit=False)
#             usuario.save()
#             return render(request,'login/registro_exitoso.html' )
#         else:
#             print(form)
#             return render(request, 'login/registro.html', {'form': form})


# def login_usuario(request):
#     if request.method == 'GET':
#         form = LoginForm()
#         return render(request, 'login/login.html', {'form': form})
#     else:
#         form = LoginForm(request.POST)
#         print(form)
#         if form.is_valid():
#             email = request.POST['email']
#             contraseña = request.POST['password']
#             usuario = authenticate(request, email=email, password= contraseña)
#             print(usuario)
#             if usuario is None:
#                 error = 'Credenciales incorrectas'
#                 return render(request, 'login/login.html', {'form': form, 'error': error})
#             else:
#                 login(request, usuario)
#                 return redirect('/')
#         return render(request, 'login/login.html', {'form': form})
    

def cerrar_sesion(request):
    logout(request)
    return redirect('login_registro')


def login_registro(request):
    if request.method == 'POST':
        if 'btnLogin' in request.POST:
            comprobar_form = True
            form = LoginForm(request.POST)
            if form.is_valid():
                email = form.cleaned_data.get('email').lower()
                contraseña = form.cleaned_data.get('password')
                usuario = authenticate(request, email= email, password= contraseña)
                if usuario is not None:
                    login(request, usuario)
                    return redirect('/')
                else:
                    error = 'Credenciales incorrectas'
                    return render(request, 'login/login.html', {'form': form,'error': error, 'comprobar_form': comprobar_form})
            else:
                return render(request, 'login/login.html', {'form': form})
        else:
            form = RegistroForm(request.POST)
            comprobar_form = False
            if form.is_valid():
                form.save()
                return redirect('/')
            else:
                return render(request, 'login/login.html', {'form': form, 'comprobar_form': comprobar_form})
    else:
        comprobar_form = True
        return render(request, 'login/login.html', {'comprobar_form': comprobar_form})
