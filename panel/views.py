from django.shortcuts import render, redirect
from .forms import ImagenForm, Imagen, ServicioForm
from django.http import HttpResponse, JsonResponse, HttpRequest
from .models import Tema, Servicio, Negocio, Cita
from rest_framework import viewsets
from .serializers import ServicioSerializer, ImagenSerializer, NegocioSerializer, TemaSerializer, CitaSerializer
from django.contrib.auth.decorators import login_required
from rest_framework.authentication import SessionAuthentication
from rest_framework.permissions import IsAdminUser

# Create your views here.

@login_required
def panel_control(request):
    return render(request, 'panel/panel.html')


def personalizacion(request):
    return render(request, 'panel/personalizacion.html')


# def agregar_imagen_carrusel(request):
#     if request.method == 'POST':
#         archivo = request.FILES.getlist('imagen-drop')
#         print(archivo)
#         for a in archivo:
#             imagen = Imagen(imagen= a, categoria= 'carrusel')
#         imagen.save()
#         return HttpResponse('ola')
    

def agregar_servicio(request):
    if request.method == 'POST':
        print(request.POST)
        servicio = ServicioForm(request.POST)
        print(servicio)
        if servicio.is_valid():
            servicio.save()
            print('si')
            return HttpRequest
        else:
            return redirect('panel_control')


def gestion_inventario(request):
    return render(request, 'panel/inventario.html')


def gestion_servicios(request):
    return render(request, 'panel/gestion_servicios.html')


def obtener_tema(request):
    if request.method == 'GET':
        nombre_tema = []
        tema = Tema.objects.all()
        for x in tema:
            nombre_tema.append(x.nombre)
        return JsonResponse(nombre_tema, safe=False)


def obtener_servicios(request):
    if request.method == 'GET':
        servicios = []
        serviciosObj = Servicio.objects.all()
        for s in serviciosObj:
            servicio = {'id': s.id,'nombre': s.nombre, 'descripcion': s.descripcion, 'valor': s.valor}
            servicios.append(servicio)
        return JsonResponse(servicios, safe=False)
    
class ServicioViewSet(viewsets.ModelViewSet):
    """
    Este ViewSet provee automáticamente las acciones
    `list`, `create`, `retrieve`, `update`, y `destroy`.
    """
    queryset = Servicio.objects.all()
    serializer_class = ServicioSerializer
    authentication_classes = [SessionAuthentication] 
    permission_classes = [IsAdminUser]


class ImagenViewSet(viewsets.ModelViewSet):
    queryset = Imagen.objects.all()
    serializer_class = ImagenSerializer
    authentication_classes = [SessionAuthentication] 
    permission_classes = [IsAdminUser]


class NegocioViewSet(viewsets.ModelViewSet):
    queryset = Negocio.objects.all()
    serializer_class = NegocioSerializer
    authentication_classes = [SessionAuthentication] 
    permission_classes = [IsAdminUser]


class TemaViewSet(viewsets.ModelViewSet):
    queryset = Tema.objects.all()
    serializer_class = TemaSerializer
    authentication_classes = [SessionAuthentication] 
    permission_classes = [IsAdminUser]


class CitaViewSet(viewsets.ModelViewSet):
    queryset = Cita.objects.all()
    serializer_class = CitaSerializer
    authentication_classes = [SessionAuthentication] 
    permission_classes = [IsAdminUser]