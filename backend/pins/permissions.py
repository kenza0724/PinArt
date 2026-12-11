from rest_framework.permissions import BasePermission

class IsPinOwner(BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.user_id == request.user.id