from rest_framework import serializers 

from .models import Pin  

class PinSerializer(serializers.ModelSerializer):
    artwork_title = serializers.CharField(
        source="artwork.title",
        read_only=True,
    )
    artwork_image_url = serializers.URLField(
        source="artwork.image_url",
        read_only=True,
    )
    gallery_name = serializers.CharField(
        source="gallery.name",
        read_only=True,
    )

    artwork_artist_name = serializers.CharField(
    source="artwork.owner.username",
    read_only=True,
)

    artwork_description = serializers.CharField(
        source="artwork.description",
        read_only=True,
    )

    class Meta:
        model = Pin  
        fields = [
            "id",
            "user",
            "artwork",
            "artwork_title",
            "artwork_image_url",
            "artwork_artist_name",
            "artwork_description",
            "gallery",
            "gallery_name",
            "created_at",
        ]
        read_only_fields = [
            "id",
            "user",
            "artwork_title",
            "artwork_image_url",
            "gallery_name",
            "created_at",
        ]

    def validate(self, attrs):
        request = self.context["request"]
        gallery = attrs["gallery"]
        artwork = attrs["artwork"]

        if gallery.owner_id != request.user.id:
            raise serializers.ValidationError(
                {
                    "gallery": (
                        "You can only pin artwork into your own galleries."
                    )
                }
            )
        
        if Pin.objects.filter(
            artwork=artwork,
            gallery=gallery,
        ).exists():
            raise serializers.ValidationError(
                {
                    "artwork":(
                        "This artwork is already pinned in this gallery."
                    )
                }
            )

        return attrs