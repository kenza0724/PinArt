
from django.contrib import admin
from django.urls import include, path
from pins.views import GalleryPinListView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include("users.urls")),
    path('api/artworks/', include('artworks.urls')),
    path(
        "api/galleries/<int:gallery_id>/pins/",
        GalleryPinListView.as_view(),
        name="gallery-pins",
    ),
    path('api/galleries/', include('galleries.urls')),
    path("api/pins/", include("pins.urls")),
]
