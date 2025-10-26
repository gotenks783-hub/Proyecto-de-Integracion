from rest_framework import serializers
from .models import Servicio, Negocio, Tema, Cita
from principal.models import Imagen

class ServicioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Servicio

        fields = ['id', 'nombre', 'descripcion', 'valor']


class ImagenSerializer(serializers.ModelSerializer):
    class Meta:
        model = Imagen

        fields = ['id', 'titulo', 'imagen', 'categoria']

class NegocioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Negocio

        fields = ['id', 'nombre', 'descripcion', 'direccion', 'horario_atencion', 'telefono', 'email']

class TemaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tema

        fields = ['id', 'nombre']

class CitaSerializer(serializers.ModelSerializer):

    class Meta:
        model = Cita
    
        fields = '__all__'