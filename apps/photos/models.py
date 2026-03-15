from django.db import models
from apps.events.models import Event
from apps.people.models import Person

class StatusChoices(models.TextChoices):
    PENDING = 'pending', 'Pending'
    PROCESSING = 'processing', 'Processing'
    DONE = 'done', 'Done'
    FAILED = 'failed', 'Failed'

def photo_upload_path(instance, filename):
    return f"events/{instance.event.id}/{filename}"

class Photo(models.Model):
    event = models.ForeignKey(Event, on_delete=models.CASCADE, related_name='photos')
    image = models.ImageField(upload_to=photo_upload_path)
    status = models.CharField(
        max_length=20, 
        choices=StatusChoices.choices, 
        default=StatusChoices.PENDING,
        db_index=True 
    )
    faces_detected = models.IntegerField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    processed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Photo {self.id} - {self.event}"

class FaceMatch(models.Model):
    photo = models.ForeignKey(Photo, on_delete=models.CASCADE, related_name='face_matches')
    person = models.ForeignKey(Person, on_delete=models.CASCADE, related_name='face_matches')
    confidence = models.FloatField()
    face_location = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['photo', 'person'], 
                name='unique_person_per_photo'
            )
        ]

    def __str__(self):
        return f"FaceMatch {self.photo.id} - {self.person.name}"
    




