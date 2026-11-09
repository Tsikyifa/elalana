"""
Règles métier pour l'agent de détection de retard
"""
from datetime import date, timedelta


class RetardRules:
    """
    Ensemble de règles pour déterminer si un marché est en retard
    """
    
    # Seuils configurables
    SEUIL_AVANCEMENT_PHYSIQUE = 30  # 30% minimum attendu
    SEUIL_TEMPS_CONSOMME = 50  # 50% du temps écoulé
    
    def regle_avancement_insuffisant(self, avancement) -> bool:
        """
        Règle: L'avancement physique est insuffisant par rapport au temps consommé
        """
        if not avancement.avancement_physique:
            return False
        
        if avancement.avancement_temporel > self.SEUIL_TEMPS_CONSOMME:
            if avancement.avancement_physique < self.SEUIL_AVANCEMENT_PHYSIQUE:
                return True
        
        return False
    
    def regle_ecart_critique(self, avancement) -> bool:
        """
        Règle: L'écart entre avancement temporel et physique est critique (> 20%)
        """
        if not avancement.avancement_physique:
            return False
        
        ecart = avancement.avancement_temporel - avancement.avancement_physique
        return ecart > 20
    
    def regle_date_fin_proche(self, marche) -> bool:
        """
        Règle: La date de fin est proche (< 30 jours) et l'avancement est faible
        """
        date_fin = marche.date_fin_actualisee
        if not date_fin:
            return False
        
        jours_restants = (date_fin - date.today()).days
        
        if 0 < jours_restants < 30:
            dernier_avancement = marche.avancements.order_by('-date_avancement').first()
            if dernier_avancement and dernier_avancement.avancement_physique:
                return dernier_avancement.avancement_physique < 80
        
        return False
    
    def regle_avenants_non_justifies(self, marche) -> bool:
        """
        Règle: Beaucoup d'avenants de délai sans justification d'avancement
        """
        avenants = marche.ordres_service.filter(type_os='AVENANT_DELAI')
        if avenants.count() > 2:
            dernier_avancement = marche.avancements.order_by('-date_avancement').first()
            if dernier_avancement and dernier_avancement.avancement_physique:
                return dernier_avancement.avancement_physique < 50
        
        return False
