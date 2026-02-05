from django.contrib import admin
from .models import ContactMessage,Course

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ("full_name", "email", "phone", "created_at")

admin.site.register(Course)