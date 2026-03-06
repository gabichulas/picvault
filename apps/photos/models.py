from django.db import models
from apps.events.models import Event
from apps.people.models import Person
# Create your models here.

class StatusChoices(models.TextChoices):
    PENDING = 'pending', 'Pending'
    PROCESSING = 'processing', 'Processing'
    DONE = 'done', 'Done'
    FAILED = 'failed', 'Failed'

class Photo(models.Model):
    event = models.ForeignKey(Event, on_delete=models.CASCADE)
    image = models.ImageField()
    status = models.CharField(max_length=20, choices=StatusChoices.choices, default=StatusChoices.PENDING)
    faces_detected = models.IntegerField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    processed_at = models.DateTimeField(null=True, blank=True)

    
    def __str__(self):
        return f"Photo {self.id} - {self.event}"

class FaceMatch(models.Model):
    photo = models.ForeignKey(Photo, on_delete=models.CASCADE)
    person = models.ForeignKey(Person, on_delete=models.CASCADE)
    confidence = models.FloatField()
    face_location = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    
    def __str__(self):
        return f"FaceMatch {self.photo.id} - {self.person.name}"


