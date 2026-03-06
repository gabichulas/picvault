from django.db.models.signals import post_save
from django.dispatch import receiver
from apps.people.models import Person
from apps.people.person_service import encode_face

@receiver(post_save, sender=Person)
def encode_face_signal(instance, created, **kwargs):
    if created and instance.thumbnail:
        encode_face(instance)