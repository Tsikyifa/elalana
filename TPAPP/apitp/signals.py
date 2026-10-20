"""
Signals pour créer automatiquement un UserProfile lors de la création d'un User
"""
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.contrib.auth import get_user_model
from .models import UserProfile

User = get_user_model()


@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    """
    Crée automatiquement un UserProfile lors de la création d'un User
    """
    if created:
        UserProfile.objects.get_or_create(user=instance)
