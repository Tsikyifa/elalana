import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'TPAPP.settings')
django.setup()

from django.contrib.auth import get_user_model
from apitp.models import UserProfile

User = get_user_model()
user = User.objects.get(username='tsiky')
print(f"User: {user.username}, ID: {user.id}")

profile, created = UserProfile.objects.get_or_create(user=user)
print(f"Profile exists: {not created}, Phone: {profile.phone_number}")

profile.phone_number = '+261372922736'
profile.save()
print(f"Phone updated: {profile.phone_number}")
