"""
Agent de détection de retards et d'aide à la décision
Analyse les marchés et produit des recommandations d'actions prescriptives.
"""
from datetime import date, timedelta
from django.utils import timezone
from travaux.models import Marche, Avancement
from ..base_agent import BaseAgent
from ..models import AgentDecision
from ..rules.retard_rules import RetardRules


class RetardAgent(BaseAgent):
    """
    Agent qui détecte les marchés en retard et formule des recommandations
    d'aide à la décision pour les attachés de suivi et chefs de projet.
    """
    
    def __init__(self):
        super().__init__('retard')
        self.rules = RetardRules()
    
    def run(self):
        """
        Exécute l'agent de détection et génère les recommandations
        """
        self.log_action(action="Démarrage de l'agent de retard")
        
        try:
            # Récupérer tous les marchés en cours d'exécution avec pré-chargement optimisé
            marches_en_cours = Marche.objects.filter(
                etape_actuelle='EXE'
            ).select_related('axe').prefetch_related('avancements')
            
            self.log_action(
                action="Récupération des marchés",
                details=f"{marches_en_cours.count()} marchés en cours d'exécution analysés"
            )
            
            recommandations = []
            
            for marche in marches_en_cours:
                retard_info = self._evaluer_retard_detaille(marche)
                if retard_info['en_retard']:
                    # Éviter les doublons de recommandations en attente pour le même marché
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
                            reasoning=retard_info['raison'],
                            action_taken=retard_info['action_recommandee']
                        )
                        # Conserver executed=False pour validation par le décideur humain
                        dec.executed = False
                        dec.save()
                    
                    recommandations.append({
                        'marche_id': str(marche.id),
                        'resume': marche.resume,
                        'gravite': retard_info['gravite'],
                        'raison': retard_info['raison'],
                        'action': retard_info['action_recommandee']
                    })
            
            self.log_action(
                action="Détection des retards et génération des recommandations",
                details=f"{len(recommandations)} recommandation(s) formulée(s)",
                success=True
            )
            
            return {
                'total_marches': marches_en_cours.count(),
                'marches_en_retard': len(recommandations),
                'recommandations': recommandations
            }
            
        except Exception as e:
            self.log_action(
                action="Erreur lors de l'analyse des retards",
                success=False,
                error_message=str(e)
            )
            raise
    
    def _evaluer_retard_detaille(self, marche: Marche) -> dict:
        """
        Évalue le retard avec niveau de gravité et action prescriptive
        """
        dernier_av = marche.avancements.order_by('-date_avancement').first()
        date_fin = marche.date_fin_actualisee
        today = date.today()
        
        jours_retard = (today - date_fin).days if (date_fin and date_fin < today) else 0
        physique = float(dernier_av.avancement_physique) if (dernier_av and dernier_av.avancement_physique) else 0.0
        temporel = float(dernier_av.avancement_temporel) if dernier_av else 0.0
        ecart = temporel - physique
        
        # Cas 1 : Date de fin contractuelle dépassée de plus de 30 jours
        if jours_retard > 30:
            return {
                'en_retard': True,
                'gravite': 'CRITIQUE',
                'raison': f"Date de fin contractuelle dépassée de {jours_retard} jours (Avancement physique à {physique}%).",
                'action_recommandee': "Notifier le chef de projet : envoyer une mise en demeure formelle à l'entreprise titulaire et préparer l'application des pénalités contractuelles de retard."
            }
            
        # Cas 2 : Date de fin dépassée (< 30 jours)
        if jours_retard > 0:
            return {
                'en_retard': True,
                'gravite': 'ÉLEVÉE',
                'raison': f"Date de fin contractuelle dépassée depuis {jours_retard} jour(s).",
                'action_recommandee': "Convoquer l'entreprise pour justifier le dépassement et instruire un éventuel avenant de délai ou appliquer les pénalités."
            }
            
        # Cas 3 : Écart critique entre temps consommé et avancement physique (> 25%)
        if dernier_av and ecart > 25:
            return {
                'en_retard': True,
                'gravite': 'ÉLEVÉE',
                'raison': f"Écart critique de {ecart:.1f}% entre l'avancement temporel ({temporel}%) et l'avancement physique ({physique}%).",
                'action_recommandee': "Programmer une mission d'inspection inopinée sur site et exiger la remise d'un calendrier de rattrapage sous 8 jours ouvrés."
            }
            
        # Cas 4 : Avancement physique insuffisant (> 50% temps écoulé et < 30% travaux)
        if dernier_av and self.rules.regle_avancement_insuffisant(dernier_av):
            return {
                'en_retard': True,
                'gravite': 'MOYENNE',
                'raison': f"Avancement physique faible ({physique}%) alors que {temporel:.1f}% du délai contractuel est déjà consommé.",
                'action_recommandee': "Notifier le chef de projet : demander au titulaire un renforcement des moyens humains et matériels mobilisés sur le chantier."
            }
            
        # Cas 5 : Fin proche (< 30 jours) et avancement physique < 80%
        if self.rules.regle_date_fin_proche(marche):
            jours_restants = (date_fin - today).days
            return {
                'en_retard': True,
                'gravite': 'VIGILANCE',
                'raison': f"Échéance dans {jours_restants} jours mais avancement physique incomplet ({physique}%).",
                'action_recommandee': "Augmenter la fréquence des réunions de coordination hebdomadaires pour sécuriser la réception provisoire."
            }
            
        # Cas 6 : Retard standard constaté sur le modèle
        if dernier_av and dernier_av.est_en_retard:
            return {
                'en_retard': True,
                'gravite': 'VIGILANCE',
                'raison': f"Avancement temporel ({temporel}%) supérieur à l'avancement physique ({physique}%).",
                'action_recommandee': "Sensibiliser l'Attaché de suivi pour un suivi rapproché du rythme d'exécution."
            }

        return {'en_retard': False}
