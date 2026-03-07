from rest_framework import serializers

from apps.events.models import Event

class EventSerializer(serializers.ModelSerializer):
    ph_name = serializers.CharField(source='ph.name', read_only=True)
    class Meta:
        model = Event
        fields = ['id', 'name', 'date', 'ph', 'ph_name']