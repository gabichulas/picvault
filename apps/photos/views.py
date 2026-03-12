from rest_framework.generics import CreateAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser
from .serializers import PhotoSerializer

class PhotoUploadView(CreateAPIView):
    permission_classes = [IsAuthenticated]

    parser_classes = [MultiPartParser, FormParser]

    serializer_class = PhotoSerializer

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)