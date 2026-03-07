from deepface import DeepFace
from apps.people.models import Person

def create_embedding(path):
    embedding = DeepFace.represent(path)
    return embedding

def encode_face(person: Person):
    try:
        embedding = create_embedding(person.thumbnail.path)
        Person.objects.filter(pk=person.pk).update(face_encoding=embedding[0]["embedding"])
    except Exception as e:
        Person.objects.filter(pk=person.pk).update(face_encoding=None)
        print(f"Error: {e}")
        
def find_matching_persons(new_encoding, threshold=0.2):
    candidates = []
    people = Person.objects.exclude(face_encoding__isnull=True)
    
    for person in people:
        result = DeepFace.verify(
            [float(x) for x in person.face_encoding],
            [float(x) for x in new_encoding]
        )
        confidence = 1 - result["distance"]
        if confidence >= threshold:
            candidates.append((person, confidence))
    
    candidates.sort(key=lambda x: x[1], reverse=True)
    return candidates[:3]