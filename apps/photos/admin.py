from django.contrib import admin
from .models import Photo, FaceMatch
# Register your models here.

admin.site.register([Photo, FaceMatch])