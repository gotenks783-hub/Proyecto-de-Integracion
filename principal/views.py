from django.shortcuts import render
from .models import Imagen
from panel.models import Negocio
from django.http import JsonResponse, HttpResponse

# Create your views here.

def principal(request):
        return render(request, 'principal/principal.html')
    
def obtener_imagenes_principal(request):
    imagenes = Imagen.objects.all()
    lista_imagenes = []
    for img in imagenes:
        lista_imagenes.append(
            {
                'titulo': img.titulo,
                'url': img.imagen.url
            }
        )
    return JsonResponse(lista_imagenes, safe=False)
    

def eliminar_imagenes_principal(request):
     imagenes = Imagen.objects.all().delete()
     return JsonResponse(imagenes, safe=False)

def obtener_info_negocio(request):
    info = Negocio.objects.get(id=1)
    dicc_info = {
         'nombre': info.nombre,
         'descripcion': info.descripcion,
         'direccion': info.direccion,
         'horario_atencion': info.horario_atencion,
         'telefono': info.telefono,
         'email': info.email
    }
    
    return JsonResponse(dicc_info, safe=False)