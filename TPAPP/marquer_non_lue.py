#!/usr/bin/env python
"""
Script pour marquer la notification comme non lue
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'TPAPP.settings')
django.setup()

from travaux.models import Notification

def marquer_non_lue():
    """Marquer la notification comme non lue"""
    
    notification = Notification.objects.filter(type='marche_en_retard').first()
    
    if not notification:
        print("Aucune notification de retard trouvée.")
        return
    
    notification.is_read = False
    notification.save()
    
    print(f"✅ Notification marquée comme non lue !")
    print(f"  - ID : {notification.id}")
    print(f"  - Titre : {notification.title}")
    print(f"  - Lu : {notification.is_read}")

if __name__ == '__main__':
    marquer_non_lue()
