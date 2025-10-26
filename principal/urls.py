from django.urls import path
from . import views

urlpatterns = [

    path('', views.principal, name='principal'),
    path('obtener_imagenes/', views.obtener_imagenes_principal, name='obtener_imagenes'),
    path('eliminar_imagenes/', views.eliminar_imagenes_principal, name='eliminar_imagenes'),
    path('obtener_info_negocio/', views.obtener_info_negocio, name='info_negocio')
]