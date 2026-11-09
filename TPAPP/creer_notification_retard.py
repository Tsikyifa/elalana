#!/usr/bin/env python
"""
Script pour créer manuellement une notification de retard
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'TPAPP.settings')
django.setup()

from travaux.models import Notification
from travaux.models import Marche
from datetime import date

def creer_notification_retard():
    """Créer une notification de retard pour le marché simulé"""
    
    # Récupérer le marché
    marche = Marche.objects.filter(num_marche='012/2026').first()
    
    if not marche:
        print("Marché non trouvé.")
        return
    
    print(f"Marché : {marche.num_marche or marche.resume}")
    
    # Vérifier si le marché est en retard
    dernier_av = marche.avancements.first()
    if dernier_av:
        print(f"En retard : {dernier_av.est_en_retard}")
        print(f"Avancement temporel : {dernier_av.avancement_temporel}%")
        print(f"Avancement physique : {dernier_av.avancement_physique}%")
    
    # Créer la notification
    notification = Notification.objects.create(
        user_id=1,  # ID de l'utilisateur admin (tsiky)
        title='Marché en retard',
        message=f'Le marché {marche.num_marche or marche.resume} est en retard. Avancement temporel: {dernier_av.avancement_temporel if dernier_av else 0}%, Avancement physique: {dernier_av.avancement_physique if dernier_av else 0}%',
        type='marche_en_retard',
        related_model='Marche',
        related_id=marche.id,
        is_read=False
    )
    
    print(f"\n✅ Notification créée !")
    print(f"  - ID : {notification.id}")
    print(f"  - Titre : {notification.title}")
    print(f"  - Message : {notification.message}")
    print(f"  - Type : {notification.type}")
    print(f"  - Lu : {notification.is_read}")

if __name__ == '__main__':
    creer_notification_retard()
