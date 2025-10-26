# from django.db import models
# from login.models import Usuario


# # Create your models here.

# class Cita(models.Model):

#     fecha = models.DateTimeField()
#     Estados = [
#         ('pendiente', 'Pendiente'),
#         ('cancelada', 'Cancelada'),
#         ('completada', 'Completada'),

#     ]
#     estado = models.CharField(choices=Estados , default='pendiente')
#     usuario = models.ForeignKey(Usuario, on_delete=models.CASCADE)