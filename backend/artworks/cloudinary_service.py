import cloudinary 
import cloudinary.uploader
from django.conf import settings
import logging

logger = logging.getLogger(__name__)

class ArtworkImageUploadError(Exception):
    pass

def upload_artwork_image(uploaded_file):
    cloudinary.config(
        cloud_name=settings.CLOUDINARY_CLOUD_NAME,
        api_key=settings.CLOUDINARY_API_KEY,
        api_secret=settings.CLOUDINARY_API_SECRET,
        secure=True,
    )

    try:
        result = cloudinary.uploader.upload(
            uploaded_file,
            folder="pinart/artworks",
            resource_type="image",
            allowed_formats=["jpg", "jpeg", "png", "webp"],
        )
    except Exception as error:
        logger.exception("Cloudinary upload failed")
        raise ArtworkImageUploadError(
            "Cloudinary upload failed."
        ) from error

    secure_url = result.get("secure_url")

    if not secure_url:
        raise ArtworkImageUploadError(
            "Cloudinary did not return an image URL."
        )

    return secure_url