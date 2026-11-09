"""
Agent de Rapports et de Synthèse Analytique
Génère des rapports statistiques globaux et détaillés sur l'état des marchés.
Optimisé pour éliminer les requêtes N+1 et avec mise en cache légère.
"""
from datetime import date, timedelta
from django.db.models import Sum, Count, Avg
from django.core.cache import cache
from travaux.models import Marche, Avancement
from ..base_agent import BaseAgent


class RapportAgent(BaseAgent):
    """
    Agent qui compile des rapports synthétiques sur les marchés routiers
    avec agrégations optimisées.
    """
    
    def __init__(self):
        super().__init__('rapport')
    
    def run(self):
        """
        Exécute l'agent de rapports
        """
        self.log_action(action="Démarrage de l'agent de rapports")
        
        try:
            rapport = self._generer_rapport_global()
            
            self.log_action(
                action="Génération du rapport",
                details="Rapport global généré avec succès",
                success=True
            )
            
            return rapport
            
        except Exception as e:
            self.log_action(
                action="Erreur lors de la génération du rapport",
                success=False,
                error_message=str(e)
            )
            raise
    
    def _generer_rapport_global(self) -> dict:
        """
        Génère un rapport global consolidé en une seule passe optimisée
        """
        cache_key = "agent_rapport_global_cache"
        cached_report = cache.get(cache_key)
        if cached_report:
            return cached_report

        # Requête de base optimisée (1 seule requête pour tous les marchés avec leurs avancements)
        marches = list(Marche.objects.all().select_related('axe').prefetch_related('avancements'))
        total_marches = len(marches)
        
        marches_en_cours = 0
        marches_acheves = 0
        marches_en_retard = 0
        budget_total = 0.0
        
        regions = {}
        financements = {}
        
        avancements_physiques = []
        avancements_financiers = []
        
        for marche in marches:
            if marche.etape_actuelle == 'EXE':
                marches_en_cours += 1
            
            if marche.montant:
                budget_total += float(marche.montant)
            
            # Dernier avancement (en mémoire sans requête SQL supplémentaire)
            avs = sorted(marche.avancements.all(), key=lambda a: a.date_avancement or date.min, reverse=True)
            dernier_av = avs[0] if avs else None
            
            est_acheve = any(a.situation_w == 'Acheve' for a in avs)
            if est_acheve:
                marches_acheves += 1
            
            is_retard = dernier_av.est_en_retard if dernier_av else False
            if is_retard and marche.etape_actuelle == 'EXE':
                marches_en_retard += 1
            
            if dernier_av:
                if dernier_av.avancement_physique is not None:
                    avancements_physiques.append(float(dernier_av.avancement_physique))
                if dernier_av.avancement_financier is not None:
                    avancements_financiers.append(float(dernier_av.avancement_financier))
            
            # Statistiques par région
            reg = marche.region or "Non défini"
            if reg not in regions:
                regions[reg] = {
                    'total': 0,
                    'en_cours': 0,
                    'en_retard': 0,
                    'budget_total': 0.0
                }
            regions[reg]['total'] += 1
            if marche.etape_actuelle == 'EXE':
                regions[reg]['en_cours'] += 1
            if is_retard and marche.etape_actuelle == 'EXE':
                regions[reg]['en_retard'] += 1
            if marche.montant:
                regions[reg]['budget_total'] += float(marche.montant)
            
            # Statistiques par financement
            fin = marche.financement or "Non défini"
            if fin not in financements:
                financements[fin] = {
                    'total': 0,
                    'budget_total': 0.0
                }
            financements[fin]['total'] += 1
            if marche.montant:
                financements[fin]['budget_total'] += float(marche.montant)
        
        avg_phy = sum(avancements_physiques) / len(avancements_physiques) if avancements_physiques else 0.0
        avg_fin = sum(avancements_financiers) / len(avancements_financiers) if avancements_financiers else 0.0
        
        rapport = {
            'date_generation': date.today().isoformat(),
            'statistiques_generales': {
                'total_marches': total_marches,
                'marches_en_cours': marches_en_cours,
                'marches_acheves': marches_acheves,
                'marches_en_retard': marches_en_retard
            },
            'statistiques_budgetaires': {
                'budget_total': budget_total,
                'budget_moyen': (budget_total / total_marches) if total_marches > 0 else 0.0
            },
            'statistiques_avancement': {
                'avancement_moyen_physique': round(avg_phy, 2),
                'avancement_moyen_financier': round(avg_fin, 2)
            },
            'par_region': regions,
            'par_financement': financements
        }
        
        # Mettre en cache pour 5 minutes
        cache.set(cache_key, rapport, timeout=300)
        return rapport
    
    def generer_rapport_marche(self, marche_id: str) -> dict:
        """
        Génère un rapport détaillé pour un marché spécifique
        """
        try:
            marche = Marche.objects.select_related('axe').prefetch_related('avancements', 'ordres_service').get(id=marche_id)
        except Marche.DoesNotExist:
            return {'error': 'Marché non trouvé'}
        
        dernier_avancement = marche.avancements.order_by('-date_avancement').first()
        
        rapport = {
            'marche': {
                'id': str(marche.id),
                'resume': marche.resume,
                'num_marche': marche.num_marche,
                'axe': str(marche.axe.designation) if marche.axe else None,
                'montant': float(marche.montant) if marche.montant else 0,
                'financement': marche.financement,
                'detail_financement': marche.detail_financement,
                'etape': marche.etape_actuelle,
                'categorie': marche.categorie,
                'responsable': marche.responsable,
                'tiers': marche.tiers,
                'titulaire': marche.titulaire,
                'est_anticipe': marche.est_anticipe,
                'description': marche.description
            },
            'delai': {
                'os_com': marche.os_com.isoformat() if marche.os_com else None,
                'delai_unit': marche.delai_unit,
                'delai_nombre': marche.delai_nombre,
                'delai_jours': marche.delai_jours
            },
            'axe_details': {
                'longueur_total': float(marche.axe.longueur_total) if marche.axe else 0,
                'type_axe': marche.axe.type_axe if marche.axe else None
            },
            'avancement': {
                'date': dernier_avancement.date_avancement.isoformat() if dernier_avancement else None,
                'physique': float(dernier_avancement.avancement_physique) if dernier_avancement and dernier_avancement.avancement_physique else 0,
                'financier': float(dernier_avancement.avancement_financier) if dernier_avancement and dernier_avancement.avancement_financier else 0,
                'temporel': float(dernier_avancement.avancement_temporel) if dernier_avancement else 0,
                'en_retard': dernier_avancement.est_en_retard if dernier_avancement else False,
                'situation': dernier_avancement.situation_w if dernier_avancement else None
            },
            'dates': {
                'debut': marche.date_demarrage_effective.isoformat() if marche.date_demarrage_effective else None,
                'fin': marche.date_fin_actualisee.isoformat() if marche.date_fin_actualisee else None
            },
            'localisation': {
                'region': str(marche.region) if marche.region else None,
                'districts': [str(d) for d in marche.districts_touches]
            }
        }
        
        return rapport
