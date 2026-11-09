#!/usr/bin/env python
"""
Script pour vérifier les notifications de l'utilisateur connecté
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'TPAPP.settings')
django.setup()

from travaux.models import Notification
from django.contrib.auth.models import User

def verifier_notifications():
    """Vérifier les notifications et les utilisateurs"""
    
    # Lister tous les utilisateurs
    users = User.objects.all()
    print("Utilisateurs :")
    for u in users:
        print(f"  - ID: {u.id}, Username: {u.username}, Email: {u.email}")
    
    # Vérifier les notifications de retard
    notifications = Notification.objects.filter(type='marche_en_retard')
    print(f"\nNotifications de retard ({notifications.count()}):")
    for n in notifications:
        print(f"  - ID: {n.id}, User ID: {n.user_id}, Titre: {n.title}, Lu: {n.is_read}")

if __name__ == '__main__':
    verifier_notifications()
