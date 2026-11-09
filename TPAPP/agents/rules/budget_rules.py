"""
Règles métier pour l'agent budgétaire
"""
from decimal import Decimal


class BudgetRules:
    """
    Ensemble de règles pour l'analyse budgétaire
    """
    
    # Seuils configurables
    BUDGET_MINIMAL = Decimal('1000000')  # 1 million Ariary minimum
    DEPASSEMENT_SEUIL = 95  # 95% du budget
    COUT_MAX_PAR_KM = Decimal('500000000')  # 500 millions Ar/km max
    COUT_MIN_PAR_KM = Decimal('10000000')  # 10 millions Ar/km min
    
    def regle_budget_anormalement_bas(self, marche) -> bool:
        """
        Règle: Le budget est anormalement bas
        """
        if not marche.montant:
            return False
        
        return marche.montant < self.BUDGET_MINIMAL
    
    def regle_depassement_budget(self, avancement_financier: Decimal) -> bool:
        """
        Règle: L'avancement financier dépasse le seuil d'alerte
        """
        if not avancement_financier:
            return False
        
        return avancement_financier >= self.DEPASSEMENT_SEUIL
    
    def regle_cout_incoherent(self, marche) -> bool:
        """
        Règle: Le coût par km est incohérent (trop élevé ou trop bas)
        """
        if not marche.montant or not marche.longueur_totale:
            return False

        if marche.longueur_totale == 0:
            return False

        cout_par_km = marche.montant / Decimal(str(marche.longueur_totale))

        return cout_par_km > self.COUT_MAX_PAR_KM or cout_par_km < self.COUT_MIN_PAR_KM
    
    def regle_variation_budget(self, marche) -> bool:
        """
        Règle: Variation importante du budget entre avancements successifs
        """
        avancements = marche.avancements.order_by('-date_avancement')[:2]
        
        if len(avancements) < 2:
            return False
        
        if avancements[0].avancement_financier and avancements[1].avancement_financier:
            variation = abs(avancements[0].avancement_financier - avancements[1].avancement_financier)
            return variation > 20  # Variation de plus de 20%
        
        return False
