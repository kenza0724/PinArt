from rest_framework import serializers
from .cloudinary_service import (
    ArtworkImageUploadError,
    upload_artwork_image,
)
from .models import Artwork

class ArtworkSerializer(serializers.ModelSerializer):
    owner_username = serializers.CharField(
        source='owner.username',
        read_only=True,
    )

    class Meta:
        model = Artwork
        fields = [
            'id',
            'owner',
            'owner_username',
            'title',
            'description',
            'image_url',
            'created_at',
            'updated_at',
        ]
        read_only_fields = [
            'id',
            'owner',
            'owner_username',
            'image_url',
            'created_at',
            'updated_at',
        ]
        

class ArtworkCreateSerializer(ArtworkSerializer):
    image = serializers.ImageField(
        write_only=True,
        required=True,
    )

    class Meta(ArtworkSerializer.Meta):
        fields = ArtworkSerializer.Meta.fields + ["image"]
        read_only_fields = ArtworkSerializer.Meta.read_only_fields

    def validate_image(self, image):
        allowed_content_types = {
            "image/jpeg",
            "image/jpg",
            "image/png",
            "image/webp",
        }

        maximum_size = 10 * 1024 * 1024

        if image.content_type not in allowed_content_types:
            raise serializers.ValidationError(
                "Only JPEG, PNG, WEBP images are supported."
            )

        if image.size > maximum_size:
            raise serializers.ValidationError(
                "The image must be smaller than 10 MB."
            )

        return image

    def create(self, validated_data):
        image = validated_data.pop("image")
        owner = validated_data.pop("owner", None)

        if owner is None:
            raise serializers.ValidationError(
                {"owner": "An authenticated owner is required."}
            )

        try:
            image_url = upload_artwork_image(image)
        except ArtworkImageUploadError as error:
            raise serializers.ValidationError(
                {"image": str(error)}
            )

        return Artwork.objects.create(
            owner=owner,
            image_url=image_url,
            **validated_data,
        )




        