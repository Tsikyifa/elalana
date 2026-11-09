"""
Agent d'Alertes Automatiques
Génère des notifications dans le système pour les utilisateurs concernés
"""
from datetime import date, timedelta
from django.contrib.auth.models import User
from travaux.models import Marche, Notification
from ..base_agent import BaseAgent
from ..rules.alerte_rules import AlerteRules


class AlerteAgent(BaseAgent):
    """
    Agent qui génère automatiquement des notifications pour les utilisateurs
    """
    
    def __init__(self):
        super().__init__('alerte')
        self.rules = AlerteRules()
    
    def run(self):
        """
        Exécute l'agent d'alertes
        """
        self.log_action(action="Démarrage de l'agent d'alertes")
        
        try:
            notifications_crees = 0
            
            # 1. Alertes de retard
            notifications_crees += self._generer_alertes_retard()
            
            # 2. Alertes d'échéance
            notifications_crees += self._generer_alertes_echeance()
            
            # 3. Alertes de budget
            notifications_crees += self._generer_alertes_budget()
            
            self.log_action(
                action="Génération des alertes",
                details=f"{notifications_crees} notification(s) créée(s)",
                success=True
            )
            
            return {
                'total_notifications': notifications_crees
            }
            
        except Exception as e:
            self.log_action(
                action="Erreur lors de la génération des alertes",
                success=False,
                error_message=str(e)
            )
            raise
    
    def _generer_alertes_retard(self) -> int:
        """
        Génère des alertes pour les marchés en retard
        """
        count = 0
        marches = Marche.objects.filter(etape_actuelle='EXE')
        
        for marche in marches:
            dernier_avancement = marche.avancements.order_by('-date_avancement').first()
            
            if dernier_avancement and dernier_avancement.est_en_retard:
                users_to_notify = []
                if marche.axe and marche.axe.attache_suivi:
                    users_to_notify.append(marche.axe.attache_suivi)
                if hasattr(marche, 'chef_de_projet') and marche.chef_de_projet and marche.chef_de_projet not in users_to_notify:
                    users_to_notify.append(marche.chef_de_projet)
                
                for dest in users_to_notify:
                    notif = self._creer_notification(
                        user=dest,
                        type='marche_en_retard',
                        title=f"Marché en retard: {marche.resume}",
                        message=f"Le marché {marche.resume} est en retard. "
                               f"Avancement physique: {dernier_avancement.avancement_physique or 0}%, "
                               f"Avancement temporel: {dernier_avancement.avancement_temporel}%",
                        marche=marche
                    )
                    if notif:
                        count += 1
                        self.create_decision(
                            decision_type='notification',
                            target_model='Marche',
                            target_id=str(marche.id),
                            reasoning="Marché en retard détecté",
                            action_taken=f"Notification envoyée à {dest.username}"
                        )
        
        return count
    
    def _generer_alertes_echeance(self) -> int:
        """
        Génère des alertes pour les échéances proches
        """
        count = 0
        marches = Marche.objects.filter(etape_actuelle='EXE')
        
        for marche in marches:
            date_fin = marche.date_fin_actualisee
            if date_fin:
                jours_restants = (date_fin - date.today()).days
                
                # Alerte échéance
                if 0 < jours_restants <= 30:
                    dest = getattr(marche, 'chef_de_projet', None) or (marche.axe.attache_suivi if marche.axe else None)
                    if dest:
                        notif = self._creer_notification(
                            user=dest,
                            type='marche_en_retard' if jours_restants <= 0 else 'systeme',
                            title=f"Échéance proche: {marche.resume}",
                            message=f"Le marché {marche.resume} se termine dans {jours_restants} jours.",
                            marche=marche
                        )
                        if notif:
                            count += 1
                            self.create_decision(
                                decision_type='notification',
                                target_model='Marche',
                                target_id=str(marche.id),
                                reasoning=f"Échéance à {jours_restants} jours",
                                action_taken=f"Notification envoyée à {dest.username}"
                            )
        
        return count
    
    def _generer_alertes_budget(self) -> int:
        """
        Génère des alertes budgétaires
        """
        count = 0
        marches = Marche.objects.exclude(montant__isnull=True).exclude(montant=0)
        
        for marche in marches:
            dernier_avancement = marche.avancements.order_by('-date_avancement').first()
            
            if dernier_avancement and dernier_avancement.avancement_financier:
                if dernier_avancement.avancement_financier >= 90:
                    dest = getattr(marche, 'chef_de_projet', None) or (marche.axe.attache_suivi if marche.axe else None)
                    if dest:
                        notif = self._creer_notification(
                            user=dest,
                            type='systeme',
                            title=f"Alerte budget: {marche.resume}",
                            message=f"Le marché {marche.resume} a consommé "
                                   f"{dernier_avancement.avancement_financier}% du budget.",
                            marche=marche
                        )
                        if notif:
                            count += 1
                            self.create_decision(
                                decision_type='notification',
                                target_model='Marche',
                                target_id=str(marche.id),
                                reasoning=f"Consommation budgétaire à {dernier_avancement.avancement_financier}%",
                                action_taken=f"Notification envoyée à {dest.username}"
                            )
        
        return count
    
    def _creer_notification(self, user: User, type: str, title: str, message: str, marche: Marche = None):
        """
        Crée une notification dans le système avec dédoublonnage
        """
        related_id = str(marche.id) if marche else None
        
        # Vérification anti-doublon si la notification non lue existe déjà
        if related_id:
            existe = Notification.objects.filter(
                user=user,
                type=type,
                related_model='Marche',
                related_id=related_id,
                is_read=False
            ).exists()
            if existe:
                return None

        notification = Notification.objects.create(
            user=user,
            type=type,
            title=title,
            message=message,
            related_model='Marche' if marche else None,
            related_id=related_id,
            is_read=False
        )
        return notification
