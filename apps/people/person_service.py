from deepface import DeepFace
from apps.people.models import Person

def encode_face(person: Person):
    try:
        embeddings = DeepFace.represent(person.thumbnail.path)
        Person.objects.filter(pk=person.pk).update(face_encoding=embeddings[0]["embedding"])
    except Exception as e:
        Person.objects.filter(pk=person.pk).update(face_encoding=None)
        print(f"Error: {e}")