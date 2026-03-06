from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()


class RegisterSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)
    profile_picture = serializers.ImageField()


class ClaimPersonSerializer(serializers.Serializer):
    person_id = serializers.IntegerField()