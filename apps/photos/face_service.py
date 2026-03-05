from deepface import DeepFace
from apps.people.models import Person
from .models import FaceMatch, Photo, StatusChoices

def recognize_faces(photo: Photo):
    try:
        results = DeepFace.represent(photo.image.path, enforce_detection=False)
        
        people_with_faces = Person.objects.exclude(face_encoding__isnull=True)
        
        matches = 0
        
        for face in results:
            new_encoding = face["embedding"]
            face_area = face["facial_area"]
            for person in people_with_faces:
                result = DeepFace.verify(person.face_encoding, new_encoding)
                
                if result["verified"]:
                    FaceMatch.objects.update_or_create(
                        photo=photo,
                        person=person,
                        defaults={
                            'confidence': 1-result["distance"],
                            'face_location': face_area
                        }
                    )
                    matches += 1
                    
                    
        Photo.objects.filter(pk=photo.pk).update(status=StatusChoices.DONE, faces_detected=matches)
        
    except Exception as e:
        Photo.objects.filter(pk=photo.pk).update(status=StatusChoices.FAILED)
        print(f"Error: {e}")
    