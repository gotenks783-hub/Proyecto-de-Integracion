from django.db import models
from login.models import Usuario

# Create your models here.

class Servicio(models.Model):

    nombre = models.CharField(max_length=20, unique=True)
    descripcion = models.CharField(max_length=200)
    valor = models.DecimalField(max_digits=10, decimal_places=0)

    def __str__(self):
        return self.nombre
    
class Tema(models.Model):

    nombre= models.CharField(max_length=20)

class Negocio(models.Model):
    
    nombre = models.CharField(max_length=50)
    descripcion = models.CharField(max_length=1000)
    direccion = models.CharField(max_length=100)
    horario_atencion = models.CharField(max_length=200)
    telefono = models.CharField(max_length=12)
    email = models.EmailField(max_length=50)

class Cita(models.Model):

    Estados = [
        ('pendiente', 'Pendiente'),
        ('cancelada', 'Cancelada'),
        ('completada', 'Completada'),

    ]

    fecha = models.DateTimeField(max_length=50)
    estado = models.CharField(choices=Estados , default='pendiente')
    fecha_creacion = models.DateTimeField(max_length=50)
    servicio = models.ForeignKey(Servicio, on_delete=models.CASCADE)
    usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE)

