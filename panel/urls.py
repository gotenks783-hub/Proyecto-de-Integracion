from django.urls import path
from . import views


urlpatterns = [

    path('', views.panel_control, name='panel_control'),
    path('personalizacion/', views.personalizacion, name='personalizacion'),
    # path('personalizacion/agregar_imagen/', views.agregar_imagen_carrusel, name='agregar_imagen'),
    path('inventario/', views.gestion_inventario, name='gestion_inventario'),
    path('servicios/', views.gestion_servicios, name='gestion_servicios'),
    path('agregar_servicio/', views.agregar_servicio, name='agregar_servicio'),
    path('obtener_tema/', views.obtener_tema, name='obtener_tema'),
    path('obtener_servicios/', views.obtener_servicios, name='obtener_servicios'),
    # path('actualizar_tema/<str: nombre_tema>', views.actualizar_tema, name='actualizar_tema'),
]