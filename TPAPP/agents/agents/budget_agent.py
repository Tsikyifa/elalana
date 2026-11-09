"""
Agent Budgétaire et de Surveillance Financière
Surveille les dépenses et propose des actions de régulation budgétaire.
"""
from decimal import Decimal
from travaux.models import Marche
from ..base_agent import BaseAgent
from ..models import AgentDecision
from ..rules.budget_rules import BudgetRules


class BudgetAgent(BaseAgent):
    """
    Agent qui surveille les budgets des marchés et génère des recommandations
    d'ajustement ou d'audit financier pour les directeurs et chefs de projet.
    """
    
    def __init__(self):
        super().__init__('budget')
        self.rules = BudgetRules()
    
    def run(self):
        """
        Exécute l'agent budgétaire et génère les recommandations
        """
        self.log_action(action="Démarrage de l'agent budgétaire")
        
        try:
            # Récupérer tous les marchés avec un montant défini
            marches = Marche.objects.exclude(montant__isnull=True).exclude(montant=0).select_related('axe').prefetch_related('avancements')
            self.log_action(
                action="Récupération des marchés",
                details=f"{marches.count()} marchés avec budget défini analysés"
            )
            
            recommandations = []
            
            for marche in marches:
                alerte = self._evaluer_budget_detaille(marche)
                if alerte:
                    # Éviter les doublons de recommandations en attente
                    existe = AgentDecision.objects.filter(
                        target_model='Marche',
                        target_id=str(marche.id),
                        decision_type='recommendation',
                        executed=False
                    ).exists()
                    
                    if not existe:
                        dec = self.create_decision(
                            decision_type='recommendation',
                            target_model='Marche',
                            target_id=str(marche.id),
                            reasoning=alerte['raison'],
                            action_taken=alerte['action_recommandee']
                        )
                        dec.executed = False
                        dec.save()
                    
                    recommandations.append({
                        'marche_id': str(marche.id),
                        'resume': marche.resume,
                        'type': alerte['type'],
                        'gravite': alerte['gravite'],
                        'raison': alerte['raison'],
                        'action': alerte['action_recommandee']
                    })
            
            self.log_action(
                action="Analyse budgétaire terminée",
                details=f"{len(recommandations)} alerte(s) et recommandation(s) budgétaire(s) générée(s)",
                success=True
            )
            
            return {
                'total_marches': marches.count(),
                'alertes': len(recommandations),
                'recommandations': recommandations
            }
            
        except Exception as e:
            self.log_action(
                action="Erreur lors de l'analyse budgétaire",
                success=False,
                error_message=str(e)
            )
            raise
    
    def _evaluer_budget_detaille(self, marche: Marche) -> dict:
        """
        Évalue les risques budgétaires et propose des actions concrètes
        """
        if not marche.montant:
            return None
        
        dernier_av = marche.avancements.order_by('-date_avancement').first()
        fin = float(dernier_av.avancement_financier) if (dernier_av and dernier_av.avancement_financier) else 0.0
        phy = float(dernier_av.avancement_physique) if (dernier_av and dernier_av.avancement_physique) else 0.0
        
        # Règle 1 : Consommation budgétaire élevée avec avancement physique faible
        if fin >= 85 and phy < 60:
            return {
                'type': 'risque_depassement',
                'gravite': 'CRITIQUE',
                'raison': f"Consommation financière très élevée ({fin}%) par rapport aux travaux réellement exécutés ({phy}%).",
                'action_recommandee': "Suspendre le visa des prochains décomptes et ordonner un contrôle contradictoire des attachements."
            }

        # Règle 2 : Dépassement budgétaire (avancement financier >= 95%)
        if fin >= 95:
            return {
                'type': 'depassement_budget',
                'gravite': 'ÉLEVÉE',
                'raison': f"Plafond budgétaire presque atteint ou dépassé : {fin}% décaissés.",
                'action_recommandee': "Instruire un avenant financier modificatif ou geler les dépenses non indispensables."
            }

        # Règle 3 : Coût kilométrique incohérent
        if marche.longueur_totale and marche.montant:
            if self.rules.regle_cout_incoherent(marche):
                cout_par_km = marche.montant / Decimal(str(marche.longueur_totale))
                return {
                    'type': 'cout_incoherent',
                    'gravite': 'MOYENNE',
                    'raison': f"Ratio coût au kilomètre atypique : {cout_par_km:,.0f} Ar/km pour {marche.longueur_totale} km.",
                    'action_recommandee': "Vérifier le bordereau des prix unitaires et la concordance avec le linéaire répertorié."
                }

        # Règle 4 : Budget anormalement bas
        if self.rules.regle_budget_anormalement_bas(marche):
            return {
                'type': 'budget_anormal',
                'gravite': 'VIGILANCE',
                'raison': f"Budget anormalement faible ({marche.montant:,.0f} Ar) pour un marché de travaux publics.",
                'action_recommandee': "Vérifier si le montant correspond à une tranche conditionnelle ou à une erreur de saisie."
            }

        return None
