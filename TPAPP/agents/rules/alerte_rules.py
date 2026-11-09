"""
Règles métier pour l'agent d'alertes
"""
from datetime import date, timedelta


class AlerteRules:
    """
    Ensemble de règles pour déterminer quand générer des alertes
    """
    
    # Périodes d'alerte configurables (en jours)
    ECHEANCE_ALERTES = [30, 15, 7, 3, 1]  # Jours avant la fin
    BUDGET_SEUILS = [90, 95, 98]  # Pourcentages de consommation
    
    def doit_generer_alerte_echeance(self, jours_restants: int) -> bool:
        """
        Détermine si une alerte d'échéance doit être générée
        """
        return jours_restants in self.ECHEANCE_ALERTES
    
    def doit_generer_alerte_budget(self, pourcentage: float) -> bool:
        """
        Détermine si une alerte budgétaire doit être générée
        """
        return any(pourcentage >= seuil for seuil in self.BUDGET_SEUILS)
    
    def frequence_alerte_retard(self, dernier_avancement_date: date) -> bool:
        """
        Détermine si une nouvelle alerte de retard doit être générée
        (évite les alertes trop fréquentes)
        """
        if not dernier_avancement_date:
            return True
        
        # Une alerte par semaine maximum pour les retards
        return (date.today() - dernier_avancement_date).days >= 7
    
    def priorite_alerte(self, type_alerte: str) -> int:
        """
        Retourne la priorité de l'alerte (1 = basse, 5 = critique)
        """
        priorites = {
            'marche_en_retard': 4,
            'echeance_proche': 3,
            'alerte_budget': 3,
            'depassement_budget': 5,
            'information': 1
        }
        return priorites.get(type_alerte, 2)
