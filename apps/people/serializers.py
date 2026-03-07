from rest_framework import serializers
from django.contrib.auth import get_user_model
from apps.photos.models import Photo


User = get_user_model()


class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)
    profile_picture = serializers.ImageField()


class ClaimPersonSerializer(serializers.Serializer):
    person_id = serializers.IntegerField()
    



class PhotoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Photo
        fields = ['id', 'image', 'status', 'created_at']