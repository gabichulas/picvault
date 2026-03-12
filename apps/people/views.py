from django.shortcuts import get_object_or_404
from rest_framework.views import APIView
from rest_framework.response import Response
from apps.events.models import Event
from apps.people.models import Person, UserProfile
from apps.people.person_service import create_embedding, find_matching_persons
from apps.people.serializers import PhotoSerializer, RegisterSerializer
from django.contrib.auth.models import User
from rest_framework.authtoken.models import Token
from django.db import transaction
from rest_framework.permissions import IsAuthenticated, AllowAny

from apps.photos.models import Photo


# Create your views here.

class RegisterView(APIView):
    permission_classes = [AllowAny]
    @transaction.atomic
    def post(self, request):
        serializer = RegisterSerializer(data= request.data)
        if serializer.is_valid():
            data = serializer.validated_data
            user = User.objects.create_user(
                username=data['username'],
                password=data['password']
            )
            token, _ = Token.objects.get_or_create(user=user)
            user_profile = UserProfile.objects.create(
                user=user,
                pfp=data['profile_picture'],
            )
            
            embedding=create_embedding(user_profile.pfp.path)
            UserProfile.objects.filter(pk=user_profile.pk).update(face_encoding=embedding[0]["embedding"])
            
            candidates = find_matching_persons(embedding[0]["embedding"])
            return Response({
                'token': token.key,
                'candidates': [{'person_id': p.id, 'name': p.name, 'confidence': c} for p, c in candidates]},
                status=201)
        return Response(serializer.errors, status=400)
            
            
class ClaimView(APIView):
    permission_classes = [IsAuthenticated]
    @transaction.atomic
    def post(self, request, person_id):
        event_id = request.data.get('event_id')
        
        if not event_id:
            return Response(
                {'error': 'Event does not exist.'},
                status=400
            )
        
        chosen_person = get_object_or_404(Person, id=person_id)
        event = get_object_or_404(Event, id=event_id)
        user_profile = get_object_or_404(UserProfile, user=request.user)
        
        is_already_claimed = UserProfile.objects.filter(person=chosen_person).exclude(user=request.user).exists()
        
        if is_already_claimed:
            return Response(
                {'error': 'This person has already been claimed by another user.'}, 
                status=403
            )
        
        if user_profile.person and user_profile.person != chosen_person:
            return Response(
                {'error': 'You have already claimed a different profile.'}, 
                status=400
            )
        
        user_profile.person = chosen_person
        user_profile.save()
        
        chosen_person.events.add(event)
        
        return Response({'success': True, 'person_id': person_id}, status=200)


class MyPhotosView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        user_profile = request.user.userprofile
        
        if not user_profile.person:
            return Response([])
        
        photos = Photo.objects.filter(facematch__person=user_profile.person).distinct()
        serializer = PhotoSerializer(photos, many=True)
        return Response(serializer.data)
    
