from rest_framework import serializers

from .models import Gallery

class GallerySerializer(serializers.ModelSerializer):
    owner_username = serializers.CharField(
        source='owner.username',
        read_only=True
    )
    artwork_count = serializers.SerializerMethodField()

    def get_artwork_count(self, obj):
        annotated_count = getattr(obj, "artwork_count", None)

        if annotated_count is not None:
            return annotated_count

        return obj.pins.count()

    class Meta:
        model = Gallery
        fields = [
            'id',
            'owner',
            'owner_username',
            'artwork_count',
            'name',
            'description',
            'created_at',
            'updated_at',
        ]
        read_only_fields = [
            'id',
            'owner',
            'owner_username',
            'created_at',
            'updated_at',
        ]
