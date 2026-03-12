from rest_framework import serializers
# Make sure to import your model correctly
from .models import Photo

class PhotoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Photo
        
        fields = ['id', 'event', 'image', 'status'] 

        read_only_fields = ['id', 'status']

    def validate_image(self, value):
        max_size_mb = 10
        if value.size > max_size_mb * 1024 * 1024:
            raise serializers.ValidationError(f"Image size must be under {max_size_mb}MB.")

        valid_extensions = ['jpg', 'jpeg', 'png']
        extension = value.name.split('.')[-1].lower()
        if extension not in valid_extensions:
            raise serializers.ValidationError("Unsupported file format. Use JPG or PNG.")

        return value