from django.db.models.signals import post_save
from django.dispatch import receiver
from apps.photos.face_service import recognize_faces
from apps.photos.models import Photo, StatusChoices


@receiver(post_save, sender=Photo)
def face_detection_signal(sender, instance, created, **kwargs):
    if created:
        sender.objects.filter(pk=instance.pk).update(status=StatusChoices.PROCESSING)
        recognize_faces(instance)