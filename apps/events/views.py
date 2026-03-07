from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from apps.events.models import Event
from apps.events.serializers import EventSerializer

# Create your views here.
class ListEventsView(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        events = Event.objects.select_related('ph').all()
        serializer = EventSerializer(events, many=True)
        return Response(serializer.data)