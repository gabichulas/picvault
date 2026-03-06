from django.db import models
from apps.events.models import Event
from django.contrib.auth import get_user_model

User = get_user_model()

# Create your models here.

class Person(models.Model):
    name = models.CharField(max_length=200)
    thumbnail = models.ImageField(null=True)
    face_encoding = models.JSONField(null=True, blank=True)
    events = models.ManyToManyField(Event)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
        
    def __str__(self):
        return self.name


class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    pfp = models.ImageField()
    face_encoding = models.JSONField(null=True, blank=True)
    person = models.OneToOneField(Person, null=True, on_delete=models.SET_NULL)
    
    def __str__(self):
        return self.user.username
    
    
    