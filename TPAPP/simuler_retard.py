#!/usr/bin/env python
"""
Script pour simuler un marché en retard.
Un marché est en retard si avancement_temporel > avancement_physique
"""
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'TPAPP.settings')
django.setup()

from travaux.models import Marche, Avancement
from datetime import date, timedelta

def simuler_marche_en_retard():
    """Modifier un avancement pour simuler un marché en retard"""
    
    # Récupérer un marché existant avec délai
    marche = Marche.objects.filter(etape_actuelle='EXE', delai_nombre__isnull=False).first()
    
    if not marche:
        print("Aucun marché avec délai trouvé. Création impossible.")
        return
    
    print(f"Marché sélectionné : {marche.num_marche or marche.resume}")
    print(f"Délai : {marche.delai_nombre} {marche.delai_unit}")
    print(f"Date OS : {marche.os_com}")
    
    # Modifier la date OS pour simuler un temps écoulé élevé
    # Mettre l'OS il y a 6 mois
    ancienne_date_os = marche.os_com
    marche.os_com = date.today() - timedelta(days=180)
    marche.save()
    print(f"Date OS modifiée à : {marche.os_com}")
    
    # Désactiver temporairement les signaux pour éviter l'erreur
    from django.db.models.signals import post_save
    from travaux.signals import notify_marche_en_retard
    post_save.disconnect(notify_marche_en_retard, sender=Avancement)
    
    # Créer un nouvel avancement avec peu de progrès physique
    nouvel_av = Avancement.objects.create(
        marche=marche,
        date_avancement=date.today(),
        avancement_physique=30,  # 30% de travaux physiques
        avancement_financier=25,
        situation_w='En_cours',
        detail_situation='Retard simulé pour test',
        observation='Simulation de retard (temps écoulé > travaux réalisés)'
    )
    
    # Réactiver le signal
    post_save.connect(notify_marche_en_retard, sender=Avancement)
    
    print(f"\n✅ Nouvel avancement créé pour simuler un retard !")
    print(f"  - Date avancement : {nouvel_av.date_avancement}")
    print(f"  - Avancement physique : {nouvel_av.avancement_physique}%")
    print(f"  - Avancement temporel : {nouvel_av.avancement_temporel}%")
    print(f"  - En retard : {nouvel_av.est_en_retard}")
    
    # Optionnel : restaurer l'ancienne date OS
    # marche.os_com = ancienne_date_os
    # marche.save()
    # print(f"\nDate OS restaurée à : {marche.os_com}")

if __name__ == '__main__':
    simuler_marche_en_retard()
