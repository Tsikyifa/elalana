"""
Agent Conversationnel (QueryAgent) - ELALANA
Répond aux questions des utilisateurs en interrogeant la base de données routière
avec des règles structurées, un extracteur d'entités métier et une mémoire contextuelle multi-tours.
100% déterministe (sans LLM externe).
"""
import re
from datetime import date, timedelta
from difflib import SequenceMatcher
from django.db.models import Sum, Count, Avg, Q
from django.utils import timezone

from travaux.models import Marche, Avancement, Axe, Localisation, OS, Bac, PKDistrict, ConventionProgramme
from ..base_agent import BaseAgent
from .rapport_agent import RapportAgent
from .entity_extractor import EntityExtractor, strip_accents


class QueryAgent(BaseAgent):
    """
    Agent conversationnel qui analyse les questions en langage naturel,
    extrait les entités routières et résout les questions contextuelles (multi-tours).
    """

    def __init__(self):
        super().__init__('query')
        self.patterns = self._init_patterns()
        self.conversation_history = []
        self.last_marche_id = None
        self.last_marche_resume = None
        self.last_marches_list = []
        self.last_axe = None

    def _similarity(self, str1: str, str2: str) -> float:
        """Calcule la similarité entre deux chaînes (0-1)"""
        return SequenceMatcher(None, str1.lower(), str2.lower()).ratio()

    def _normalize_text(self, text: str) -> str:
        """Normalise le texte pour faciliter la reconnaissance"""
        clean = strip_accents(text)
        clean = re.sub(r'[!?.,;:\-\*•_]{1,}', ' ', clean)
        clean = ' '.join(clean.split())
        return clean

    def run(self, question: str, user=None, context: dict = None) -> dict:
        """
        Analyse une question et retourne la réponse avec le contexte mis à jour.
        """
        self.log_action(action="Réception d'une question", details=question)

        # Charger le contexte existant si fourni
        if context:
            self.conversation_history = context.get('conversation_history', []) or []
            self.last_marche_id = context.get('last_marche_id')
            self.last_marche_resume = context.get('last_marche_resume')
            self.last_marches_list = context.get('last_marches_list', []) or []
            self.last_axe = context.get('last_axe')

        try:
            question_norm = self._normalize_text(question)

            # 1. Extraction d'entités
            extracted_axe = EntityExtractor.extract_axe(question)
            extracted_ordinal = EntityExtractor.extract_ordinal_index(question)
            has_anaphora = EntityExtractor.has_anaphora(question)
            extracted_pk = EntityExtractor.extract_pk_range(question)
            extracted_entreprise = EntityExtractor.extract_entreprise(question)
            extracted_os = EntityExtractor.extract_os_type(question)
            extracted_region = EntityExtractor.extract_region(question)
            extracted_date_info = EntityExtractor.extract_year_or_date(question)

            # 2. Détermination de l'intention (Intent)
            type_question = self._resoudre_intention(
                question_norm,
                extracted_axe=extracted_axe,
                extracted_ordinal=extracted_ordinal,
                has_anaphora=has_anaphora,
                extracted_entreprise=extracted_entreprise,
                extracted_os=extracted_os,
                extracted_region=extracted_region,
                extracted_date_info=extracted_date_info
            )

            # 3. Exécution du gestionnaire de requête
            reponse = self._executer_requete(
                type_question=type_question,
                question=question,
                question_norm=question_norm,
                user=user,
                extracted_axe=extracted_axe,
                extracted_ordinal=extracted_ordinal,
                has_anaphora=has_anaphora,
                extracted_entreprise=extracted_entreprise,
                extracted_os=extracted_os,
                extracted_region=extracted_region,
                extracted_date_info=extracted_date_info
            )

            # 4. Suggestions contextuelles
            suggestions = reponse.get('suggestions') or self._get_suggestions(question, type_question)

            # 5. Mettre à jour l'historique
            self.conversation_history.append({
                'question': question,
                'type': type_question,
                'message': reponse.get('message', '')
            })
            if len(self.conversation_history) > 10:
                self.conversation_history = self.conversation_history[-10:]

            self.log_action(
                action="Question traitée avec succès",
                details=f"Type: {type_question}",
                success=True
            )

            updated_context = {
                'conversation_history': self.conversation_history,
                'last_marche_id': self.last_marche_id,
                'last_marche_resume': self.last_marche_resume,
                'last_marches_list': self.last_marches_list,
                'last_axe': self.last_axe
            }

            return {
                'question': question,
                'type': type_question,
                'reponse': reponse,
                'suggestions': suggestions,
                'context': updated_context
            }

        except Exception as e:
            self.log_action(
                action="Erreur lors du traitement de la question",
                success=False,
                error_message=str(e)
            )
            return {
                'question': question,
                'erreur': str(e),
                'suggestions': ["Quels marchés sont en retard ?", "Budget total", "Statistiques globales"]
            }

    def _resoudre_intention(self, question_norm: str, **kwargs) -> str:
        """Résout l'intention en combinant entités extraites, contexte et patterns"""
        has_anaphora = kwargs.get('has_anaphora', False)
        extracted_ordinal = kwargs.get('extracted_ordinal')
        extracted_axe = kwargs.get('extracted_axe')
        extracted_entreprise = kwargs.get('extracted_entreprise')
        extracted_os = kwargs.get('extracted_os')
        extracted_region = kwargs.get('extracted_region')
        extracted_date_info = kwargs.get('extracted_date_info')

        # Cas Bac
        if any(w in question_norm for w in ['bac', 'bacs', 'traversee', 'franchissement']):
            return 'bacs_statut'

        # Cas Ordre de Service (OS)
        if extracted_os or any(w in question_norm for w in ['ordre de service', 'os com', 'ordre service']):
            return 'os_marche'

        # Cas Entreprise / Titulaire
        if extracted_entreprise or ('titulaire' in question_norm and not has_anaphora and not extracted_ordinal):
            if any(w in question_norm for w in ['qui', 'quel est le titulaire', 'qui est le titulaire']) and (has_anaphora or self.last_marche_id):
                return 'titulaire_marche'
            return 'marches_par_entreprise'

        # Cas relatif / anaphorique avec contexte existant ou ordinal
        if has_anaphora or extracted_ordinal is not None:
            if any(w in question_norm for w in ['budget', 'cout', 'montant', 'prix', 'argent']):
                return 'budget_marche'
            if any(w in question_norm for w in ['avancement', 'progression', 'etat', 'ou en est']):
                return 'avancement_marche'
            if any(w in question_norm for w in ['titulaire', 'entreprise', 'qui']):
                return 'titulaire_marche'
            # Par défaut pour une référence relative ("le premier", "ce marché") : afficher le détail
            return 'detail_marche'

        # Cas Axe routier mentionné
        if extracted_axe:
            if any(w in question_norm for w in ['retard', 'retards', 'derriere']):
                return 'marches_en_retard_axe'
            if any(w in question_norm for w in ['budget', 'cout', 'montant']):
                return 'budget_axe'
            return 'marches_par_axe'

        # Cas Année / Date précise (ex : "Marchés commencés en 2023", "Marchés de 2026")
        if extracted_date_info:
            if any(w in question_norm for w in ['budget', 'cout', 'montant', 'financement']):
                return 'budget_par_annee'
            return 'marches_par_annee'

        # Cas Région seule (ex : "Marchés dans Atsinanana", "Chantiers en Analamanga")
        if extracted_region:
            if any(w in question_norm for w in ['retard', 'retards', 'derriere']):
                return 'marches_en_retard_region'
            if any(w in question_norm for w in ['budget', 'cout', 'montant']):
                return 'budget_region'
            return 'marches_par_region'

        # Cas Convention de Programme
        if any(w in question_norm for w in ['convention', 'programme']):
            if any(w in question_norm for w in ['budget', 'cout', 'montant']):
                return 'budget_convention'
            return 'budget_convention'

        # Sinon, matching par patterns classiques
        return self._identifier_type_question(question_norm)

    def _init_patterns(self) -> dict:
        """Initialise les expressions régulières de reconnaissance"""
        return {
            'marches_en_retard': [
                r'quels? march[ée]s? (sont|est) (en )?retard',
                r'march[ée]s? en retard',
                r'liste des march[ée]s? en retard',
                r'projets? en retard',
                r'chantiers? en retard',
                r'travaux? en retard',
                r'retard.*march[ée]',
            ],
            'marches_par_region': [
                r'march[ée]s? (dans|en|pour la r[ée]gion|de la r[ée]gion) [a-z\- ]+',
                r'chantiers? (dans|en|pour la r[ée]gion) [a-z\- ]+',
                r'projets? (dans|en|pour la r[ée]gion) [a-z\- ]+',
            ],
            'marches_par_annee': [
                r'march[ée]s? (commenc[ée]s?|d[ée]but[ée]s?|lanc[ée]s?|d[ée]marr[ée]s?) en 20[1-3][0-9]',
                r'march[ée]s? (de|en) 20[1-3][0-9]',
                r'chantiers? (de|en|commenc[ée]s? en) 20[1-3][0-9]',
                r'march[ée]s? (termin[ée]s?|achev[ée]s?|fin) en 20[1-3][0-9]',
            ],
            'liste_marches': [
                r'liste (des|de) (tous?|tout) (les )?march[ée]s?',
                r'tous? (les )?march[ée]s?',
                r'affiche (les|des) march[ée]s?',
                r'montre (les|des) march[ée]s?',
                r'voir (les|des) march[ée]s?',
                r'march[ée]s? (disponibles?|existants?)',
                r'combien (de )?march[ée]s?',
            ],
            'numeros_marches': [
                r'num[ée]ros? (de |des )?march[ée]s?',
                r'liste (des )?num[ée]ros? (de )?march[ée]s?',
                r'r[ée]f[ée]rence (des )?march[ée]s?'
            ],
            'avancement_marche': [
                r'avancement (du|de la|des|d\'un) march[ée]',
                r'avancement (du|de la) projet',
                r'o[ùu] en est (le|la|ce) march[ée]',
                r'progression (du|de la) march[ée]'
            ],
            'detail_marche': [
                r'd[ée]tail (du|de la|de ce) march[ée]',
                r'infos? (sur|du|de la) march[ée]',
                r'description (du|de la) march[ée]',
                r'fiche (du|de ce) march[ée]'
            ],
            'budget_marche': [
                r'budget (du|de la|de ce) march[ée]',
                r'combien co[uû]te (le|ce) march[ée]',
                r'montant (du|de ce) march[ée]'
            ],
            'marches_ce_mois': [
                r'march[ée]s? (qui|que) (se )?termine (ce|cet) mois',
                r'[ée]ch[ée]ance (ce|cet) mois',
                r'fin (ce|cet) mois',
                r'[ée]ch[ée]ances? [àa] venir'
            ],
            'budget_total': [
                r'budget total',
                r'budget global',
                r'montant total',
                r'somme totale',
                r'co[uû]t global'
            ],
            'budget_par_region': [
                r'budget par r[ée]gion',
                r'budget (par|dans) chaque r[ée]gion',
                r'r[ée]partition budg[ée]taire'
            ],
            'axes_plus_retards': [
                r'quels? axes? (ont|a) (le plus de|plus de) retard',
                r'axes? les plus probl[ée]matiques',
                r'routes? avec le plus de retard'
            ],
            'axes_avec_marches': [
                r'quels? axes? ont des march[ée]s',
                r'axes? avec march[ée]s',
                r'liste des axes'
            ],
            'statistiques_globales': [
                r'statistiques? (globales?|g[ée]n[ée]rales?)',
                r'bilan',
                r'situation globale',
                r'r[ée]sum[ée] global',
                r'overview'
            ],
            'marches_par_financement': [
                r'march[ée]s? par (type de )?financement',
                r'r[ée]partition par financement',
                r'bailleurs'
            ],
            'marches_en_cours': [
                r'march[ée]s? en cours',
                r'chantiers? en cours',
                r'travaux? en cours',
                r'march[ée]s? actifs'
            ],
            'marches_termines': [
                r'march[ée]s? termin[ée]s?',
                r'projets? termin[ée]s?',
                r'travaux? achev[ée]s?'
            ],
            'budget_convention': [
                r'budget (pour|de la|des) convention[s]? (de )?programme',
                r'budget convention programme',
                r'montant convention programme',
                r'convention programme budget',
                r'convention de programme budget'
            ]
        }

    def _identifier_type_question(self, question_norm: str) -> str:
        """Identifie le type par pattern regex ou fuzzy keyword"""
        for type_q, patterns in self.patterns.items():
            for pattern in patterns:
                if re.search(pattern, question_norm):
                    return type_q

        # Mots-clés discriminants
        if 'retard' in question_norm:
            return 'marches_en_retard'
        if 'budget' in question_norm and 'region' in question_norm:
            return 'budget_par_region'
        if 'budget' in question_norm and 'convention' in question_norm:
            return 'budget_convention'
        if 'convention' in question_norm and 'programme' in question_norm:
            return 'budget_convention'
        if 'budget' in question_norm or 'montant' in question_norm:
            return 'budget_total'
        if 'statistique' in question_norm or 'bilan' in question_norm:
            return 'statistiques_globales'
        if 'en cours' in question_norm:
            return 'marches_en_cours'
        if 'termine' in question_norm or 'acheve' in question_norm:
            return 'marches_termines'
        if 'axe' in question_norm or 'route' in question_norm:
            return 'axes_avec_marches'
        if 'liste' in question_norm:
            return 'liste_marches'

        return 'inconnu'

    def _executer_requete(self, type_question: str, **kwargs) -> dict:
        """Route vers le bon gestionnaire de réponse"""
        handlers = {
            'marches_en_retard': self._reponse_marches_en_retard,
            'marches_en_retard_axe': self._reponse_marches_en_retard_axe,
            'marches_par_axe': self._reponse_marches_par_axe,
            'budget_axe': self._reponse_budget_axe,
            'marches_par_entreprise': self._reponse_marches_par_entreprise,
            'titulaire_marche': self._reponse_titulaire_marche,
            'os_marche': self._reponse_os_marche,
            'bacs_statut': self._reponse_bacs_statut,
            'liste_marches': self._reponse_liste_marches,
            'numeros_marches': self._reponse_numeros_marches,
            'avancement_marche': self._reponse_avancement_marche,
            'detail_marche': self._reponse_detail_marche,
            'budget_marche': self._reponse_budget_marche,
            'marches_ce_mois': self._reponse_marches_ce_mois,
            'budget_total': self._reponse_budget_total,
            'budget_par_region': self._reponse_budget_par_region,
            'axes_plus_retards': self._reponse_axes_plus_retards,
            'axes_avec_marches': self._reponse_axes_avec_marches,
            'marches_par_region': self._reponse_marches_par_region,
            'marches_en_retard_region': self._reponse_marches_en_retard_region,
            'budget_region': self._reponse_budget_region,
            'marches_par_annee': self._reponse_marches_par_annee,
            'budget_par_annee': self._reponse_budget_par_annee,
            'statistiques_globales': self._reponse_statistiques_globales,
            'marches_par_financement': self._reponse_marches_par_financement,
            'marches_en_cours': self._reponse_marches_en_cours,
            'marches_termines': self._reponse_marches_termines,
            'budget_convention': self._reponse_budget_convention
        }

        handler = handlers.get(type_question)
        if handler:
            return handler(**kwargs)

        return {
            'message': "Je n'ai pas pu identifier précisément votre demande routière. Essayez de reformuler ou utilisez les suggestions ci-dessous.",
            'suggestions': [
                "Quels marchés sont en retard ?",
                "Budget total",
                "Budget convention de programme",
                "Marchés sur la RN 7",
                "État des bacs",
                "Statistiques globales"
            ]
        }

    # =========================================================================
    # GESTIONNAIRES DE RÉPONSES
    # =========================================================================

    def _trouver_marche_cible(self, **kwargs) -> tuple:
        """Trouve le marché concerné en priorisant ordinal, anaphore et recherche textuelle"""
        extracted_ordinal = kwargs.get('extracted_ordinal')
        has_anaphora = kwargs.get('has_anaphora', False)
        question_norm = kwargs.get('question_norm', '')

        # 1. Résolution ordinale (ex: "le premier", "le 2e", "le dernier")
        if extracted_ordinal is not None and self.last_marches_list:
            target_idx = extracted_ordinal
            if target_idx == -1:
                target_idx = len(self.last_marches_list) - 1
            if 0 <= target_idx < len(self.last_marches_list):
                target_id = self.last_marches_list[target_idx]
                try:
                    marche = Marche.objects.get(id=target_id)
                    return marche, f"Marché n°{target_idx + 1} de la sélection précédente"
                except Marche.DoesNotExist:
                    pass

        # 2. Référence anaphorique ("ce marché", "son budget")
        if (has_anaphora or not question_norm) and self.last_marche_id:
            try:
                marche = Marche.objects.get(id=self.last_marche_id)
                return marche, f"Marché précédent ({marche.resume})"
            except Marche.DoesNotExist:
                pass

        # 3. Recherche par numéro de marché (num_marche)
        nums = re.findall(r'[0-9]+/[0-9]+|[0-9]{3,}', question_norm)
        for num in nums:
            m = Marche.objects.filter(num_marche__icontains=num).first()
            if m:
                return m, f"Marché N° {m.num_marche}"

        # 4. Recherche par intitulé / résumé
        for m in Marche.objects.all():
            if m.resume and len(m.resume) > 4:
                resume_norm = strip_accents(m.resume)
                if resume_norm in question_norm or question_norm in resume_norm:
                    return m, m.resume
                if self._similarity(resume_norm, question_norm) > 0.6:
                    return m, m.resume

        return None, None

    def _reponse_marches_en_retard(self, **kwargs) -> dict:
        """Retourne la liste des marchés en retard"""
        marches = Marche.objects.filter(etape_actuelle='EXE').select_related('axe').prefetch_related('avancements')
        marches_en_retard = []

        for marche in marches:
            dernier_avancement = marche.avancements.order_by('-date_avancement').first()
            if dernier_avancement and dernier_avancement.est_en_retard:
                marches_en_retard.append({
                    'id': str(marche.id),
                    'num_marche': marche.num_marche,
                    'resume': marche.resume,
                    'axe': str(marche.axe.designation) if marche.axe else None,
                    'titulaire': marche.titulaire,
                    'montant': float(marche.montant) if marche.montant else 0,
                    'avancement_physique': float(dernier_avancement.avancement_physique) if dernier_avancement.avancement_physique else 0,
                    'avancement_temporel': float(dernier_avancement.avancement_temporel),
                    'date_fin': marche.date_fin_actualisee.isoformat() if marche.date_fin_actualisee else None
                })

        # Mémorisation dans le contexte
        self.last_marches_list = [m['id'] for m in marches_en_retard]
        if marches_en_retard:
            self.last_marche_id = marches_en_retard[0]['id']
            self.last_marche_resume = marches_en_retard[0]['resume']

        return {
            'message': f"⚠️ {len(marches_en_retard)} marché(s) en retard détecté(s) en phase d'exécution.",
            'resultats': marches_en_retard,
            'suggestions': [
                "Détail du 1er marché",
                "Budget de ce marché",
                "Titulaire de ce marché",
                "Ordres de service"
            ]
        }

    def _reponse_marches_en_retard_axe(self, **kwargs) -> dict:
        """Retourne les marchés en retard sur un axe spécifique"""
        extracted_axe = kwargs.get('extracted_axe')
        variations = EntityExtractor.get_axe_search_variations(extracted_axe)

        axe_filter = Q()
        for v in variations:
            axe_filter |= Q(axe__designation__icontains=v)
            axe_filter |= Q(resume__icontains=v)

        marches = Marche.objects.filter(
            axe_filter,
            etape_actuelle='EXE'
        ).select_related('axe').prefetch_related('avancements')

        retards = []
        for marche in marches:
            dernier_avancement = marche.avancements.order_by('-date_avancement').first()
            if dernier_avancement and dernier_avancement.est_en_retard:
                retards.append({
                    'id': str(marche.id),
                    'num_marche': marche.num_marche,
                    'resume': marche.resume,
                    'axe': str(marche.axe.designation) if marche.axe else extracted_axe,
                    'titulaire': marche.titulaire,
                    'avancement_physique': float(dernier_avancement.avancement_physique) if dernier_avancement.avancement_physique else 0,
                    'avancement_temporel': float(dernier_avancement.avancement_temporel),
                    'date_fin': marche.date_fin_actualisee.isoformat() if marche.date_fin_actualisee else None
                })

        self.last_marches_list = [m['id'] for m in retards]
        self.last_axe = extracted_axe

        return {
            'message': f"{len(retards)} marché(s) en retard sur l'axe {extracted_axe}.",
            'resultats': retards,
            'suggestions': [
                f"Tous les marchés sur {extracted_axe}",
                "Détail du 1er marché",
                "Budget total"
            ]
        }

    def _reponse_marches_par_axe(self, **kwargs) -> dict:
        """Retourne tous les marchés situés sur un axe donné"""
        extracted_axe = kwargs.get('extracted_axe')
        variations = EntityExtractor.get_axe_search_variations(extracted_axe)

        axe_filter = Q()
        for v in variations:
            axe_filter |= Q(axe__designation__icontains=v)
            axe_filter |= Q(resume__icontains=v)

        marches = Marche.objects.filter(
            axe_filter
        ).select_related('axe').prefetch_related('avancements')[:20]

        resultats = []
        for m in marches:
            dernier_av = m.avancements.order_by('-date_avancement').first()
            resultats.append({
                'id': str(m.id),
                'num_marche': m.num_marche,
                'resume': m.resume,
                'axe': str(m.axe.designation) if m.axe else extracted_axe,
                'titulaire': m.titulaire,
                'montant': float(m.montant) if m.montant else 0,
                'etape': m.etape_actuelle,
                'avancement_physique': float(dernier_av.avancement_physique) if dernier_av and dernier_av.avancement_physique else 0
            })

        self.last_marches_list = [m['id'] for m in resultats]
        self.last_axe = extracted_axe
        if resultats:
            self.last_marche_id = resultats[0]['id']
            self.last_marche_resume = resultats[0]['resume']

        return {
            'message': f"📍 {len(resultats)} marché(s) trouvé(s) sur l'axe {extracted_axe}.",
            'resultats': resultats,
            'suggestions': [
                f"Marchés en retard sur {extracted_axe}",
                "Budget de cet axe",
                "Détail du 1er marché"
            ]
        }

    def _reponse_budget_axe(self, **kwargs) -> dict:
        """Calcule le budget total engagé sur un axe"""
        extracted_axe = kwargs.get('extracted_axe')
        variations = EntityExtractor.get_axe_search_variations(extracted_axe)

        axe_filter = Q()
        for v in variations:
            axe_filter |= Q(axe__designation__icontains=v)
            axe_filter |= Q(resume__icontains=v)

        marches = Marche.objects.filter(axe_filter)
        total = marches.aggregate(total=Sum('montant'))['total'] or 0
        count = marches.count()

        return {
            'message': f"💰 Budget cumulé sur {extracted_axe} : {total:,.2f} Ar pour {count} marché(s).",
            'budget_total': float(total),
            'nombre_marches': count,
            'suggestions': [
                f"Marchés sur {extracted_axe}",
                f"Marchés en retard sur {extracted_axe}",
                "Budget global"
            ]
        }

    def _reponse_marches_par_entreprise(self, **kwargs) -> dict:
        """Trouve les chantiers confiés à une entreprise titulaire"""
        extracted_entreprise = kwargs.get('extracted_entreprise')
        if not extracted_entreprise:
            return {
                'message': "Veuillez préciser le nom de l'entreprise ou du titulaire recherché.",
                'suggestions': ["Marchés en retard", "Budget total", "Statistiques globales"]
            }

        marches = Marche.objects.filter(
            titulaire__icontains=extracted_entreprise
        ).select_related('axe').prefetch_related('avancements')

        resultats = []
        for m in marches:
            dernier_av = m.avancements.order_by('-date_avancement').first()
            resultats.append({
                'id': str(m.id),
                'num_marche': m.num_marche,
                'resume': m.resume,
                'axe': str(m.axe.designation) if m.axe else None,
                'titulaire': m.titulaire,
                'montant': float(m.montant) if m.montant else 0,
                'etape': m.etape_actuelle,
                'avancement_physique': float(dernier_av.avancement_physique) if dernier_av and dernier_av.avancement_physique else 0
            })

        self.last_marches_list = [m['id'] for m in resultats]
        if resultats:
            self.last_marche_id = resultats[0]['id']

        return {
            'message': f"🏗️ {len(resultats)} marché(s) associé(s) à l'entreprise '{extracted_entreprise}'.",
            'resultats': resultats,
            'suggestions': [
                "Détail du premier marché",
                "Budget de ce marché",
                "Marchés en retard"
            ]
        }

    def _reponse_titulaire_marche(self, **kwargs) -> dict:
        """Retourne le titulaire et les intervenants du marché ciblé"""
        marche, motif = self._trouver_marche_cible(**kwargs)
        if not marche:
            return {
                'message': "Marché introuvable pour déterminer le titulaire.",
                'suggestions': ["Marchés en cours", "Quels marchés sont en retard ?"]
            }

        self.last_marche_id = str(marche.id)
        self.last_marche_resume = marche.resume

        return {
            'message': f"Titulaire du marché {marche.resume} :",
            'resultats': [{
                'id': str(marche.id),
                'resume': marche.resume,
                'titulaire': marche.titulaire or "Non renseigné",
                'tiers': marche.tiers or "Non renseigné",
                'responsable': marche.responsable or "Non renseigné",
                'financement': marche.financement
            }],
            'suggestions': [
                "Détail de ce marché",
                "Budget de ce marché",
                "Avancement de ce marché"
            ]
        }

    def _reponse_os_marche(self, **kwargs) -> dict:
        """Vérifie les ordres de service (OS de commencement, arrêt, reprise)"""
        marche, motif = self._trouver_marche_cible(**kwargs)
        if not marche:
            # Si aucun marché spécifié, lister les marchés sans OS de commencement
            sans_os = Marche.objects.filter(etape_actuelle='EXE', os_com__isnull=True)[:10]
            resultats = [{
                'id': str(m.id),
                'num_marche': m.num_marche,
                'resume': m.resume,
                'axe': str(m.axe.designation) if m.axe else None,
                'titulaire': m.titulaire
            } for m in sans_os]
            return {
                'message': f"⚠️ {len(resultats)} marché(s) en phase EXE sans date d'OS de commencement renseignée :",
                'resultats': resultats,
                'suggestions': ["Détail du 1er marché", "Marchés en retard"]
            }

        self.last_marche_id = str(marche.id)
        ordres = marche.ordres_service.all().order_by('-date_os')
        os_list = [{
            'type': os_item.get_type_os_display(),
            'date': os_item.date_os.isoformat(),
            'delai_sup': f"{os_item.delai_supplementaire} {os_item.delai_unit}" if os_item.delai_supplementaire else None
        } for os_item in ordres]

        return {
            'message': f"📋 Ordres de service pour le marché : {marche.resume}",
            'resultats': [{
                'id': str(marche.id),
                'resume': marche.resume,
                'os_commencement': marche.os_com.isoformat() if marche.os_com else "Non renseigné",
                'delai_contractuel': f"{marche.delai_nombre} {marche.delai_unit}" if marche.delai_nombre else None,
                'historique_os': os_list
            }],
            'suggestions': [
                "Avancement de ce marché",
                "Budget de ce marché",
                "Détail de ce marché"
            ]
        }

    def _reponse_bacs_statut(self, **kwargs) -> dict:
        """Retourne l'état opérationnel des bacs fluviaux"""
        bacs = Bac.objects.all().select_related('axe')

        axe = kwargs.get('axe')
        if axe:
            variations = get_axe_search_variations(axe)
            query_filter = Q()
            for v in variations:
                query_filter |= Q(axe__designation__icontains=v)
            bacs = bacs.filter(query_filter)

        region = kwargs.get('region')
        if region:
            bacs = bacs.filter(region__icontains=region)

        total = bacs.count()
        operationnels = bacs.filter(etat_bac='Operationel').count()
        en_maintenance = bacs.filter(etat_bac__in=['En maintenance', 'Fonctionnel_degrade', 'degrade', 'Hors_usage']).count()

        resultats = []
        for b in bacs[:15]:
            nom = b.localite or b.riviere or f"Bac #{b.id}"
            if b.riviere and b.localite:
                nom = f"Bac de {b.localite} ({b.riviere})"

            resultats.append({
                'id': str(b.id),
                'nom': nom,
                'axe': str(b.axe.designation) if b.axe else "Axe non défini",
                'region': b.region,
                'etat': b.get_etat_bac_display() if hasattr(b, 'get_etat_bac_display') else b.etat_bac,
                'propulsion': b.propulsion,
                'type': 'bac'
            })

        prefix = f" sur l'axe {axe}" if axe else ""
        if region:
            prefix += f" (région {region})"

        return {
            'message': f"🚢 Parc des Bacs{prefix} : {total} bac(s) au total, dont {operationnels} opérationnel(s) et {en_maintenance} nécessitant maintenance/vigilance.",
            'resultats': resultats,
            'suggestions': [
                "Marchés en retard",
                "Statistiques globales",
                "Budget total"
            ]
        }

    def _reponse_detail_marche(self, **kwargs) -> dict:
        """Retourne le rapport détaillé complet d'un marché"""
        marche, motif = self._trouver_marche_cible(**kwargs)

        if not marche:
            marches_dispos = Marche.objects.all()[:5]
            return {
                'message': "Marché introuvable. Veuillez préciser le nom, le numéro ou choisir dans la liste :",
                'suggestions': [f"Détail du marché {m.num_marche or m.resume[:20]}" for m in marches_dispos]
            }

        self.last_marche_id = str(marche.id)
        self.last_marche_resume = marche.resume

        rapport_agent = RapportAgent()
        rapport = rapport_agent.generer_rapport_marche(str(marche.id))

        if 'error' in rapport:
            return {'message': f"Erreur lors de la génération : {rapport['error']}"}

        return {
            'message': f"📄 Fiche détaillée : {marche.resume}",
            'resultats': [rapport],
            'suggestions': [
                "Avancement de ce marché",
                "Budget de ce marché",
                "Ordres de service",
                "Marchés en retard"
            ]
        }

    def _reponse_budget_marche(self, **kwargs) -> dict:
        """Retourne le budget et le financement d'un marché spécifique"""
        marche, motif = self._trouver_marche_cible(**kwargs)

        if not marche:
            return {
                'message': "Marché non identifié pour afficher son budget. Spécifiez le numéro ou choisissez le premier.",
                'suggestions': ["Détail du 1er marché", "Budget total", "Marchés en retard"]
            }

        self.last_marche_id = str(marche.id)
        self.last_marche_resume = marche.resume

        return {
            'message': f"💰 Budget du marché : {marche.resume}",
            'resultats': [{
                'id': str(marche.id),
                'resume': marche.resume,
                'num_marche': marche.num_marche,
                'montant': float(marche.montant) if marche.montant else 0,
                'financement': marche.financement,
                'detail_financement': marche.detail_financement
            }],
            'suggestions': [
                "Avancement de ce marché",
                "Détail de ce marché",
                "Ordres de service"
            ]
        }

    def _reponse_avancement_marche(self, **kwargs) -> dict:
        """Retourne la progression physique, financière et temporelle du marché"""
        marche, motif = self._trouver_marche_cible(**kwargs)

        if not marche:
            return {
                'message': "Marché non identifié pour afficher l'avancement.",
                'suggestions': ["Détail du 1er marché", "Quels marchés sont en retard ?"]
            }

        self.last_marche_id = str(marche.id)
        self.last_marche_resume = marche.resume

        dernier_av = marche.avancements.order_by('-date_avancement').first()

        return {
            'message': f"📊 Avancement des travaux : {marche.resume}",
            'resultats': [{
                'id': str(marche.id),
                'resume': marche.resume,
                'avancement_physique': float(dernier_av.avancement_physique) if dernier_av and dernier_av.avancement_physique else 0,
                'avancement_financier': float(dernier_av.avancement_financier) if dernier_av and dernier_av.avancement_financier else 0,
                'avancement_temporel': float(dernier_av.avancement_temporel) if dernier_av else 0,
                'situation': dernier_av.situation_w if dernier_av else "Non renseignée",
                'est_en_retard': dernier_av.est_en_retard if dernier_av else False
            }],
            'suggestions': [
                "Budget de ce marché",
                "Détail de ce marché",
                "Ordres de service"
            ]
        }

    def _reponse_liste_marches(self, **kwargs) -> dict:
        """Retourne un échantillon de marchés"""
        marches = Marche.objects.all().select_related('axe')[:15]
        resultats = [{
            'id': str(m.id),
            'num_marche': m.num_marche,
            'resume': m.resume,
            'axe': str(m.axe.designation) if m.axe else None,
            'montant': float(m.montant) if m.montant else 0,
            'financement': m.financement,
            'etape': m.etape_actuelle
        } for m in marches]

        self.last_marches_list = [m['id'] for m in resultats]
        if resultats:
            self.last_marche_id = resultats[0]['id']

        return {
            'message': f"📋 {len(resultats)} marché(s) listé(s) :",
            'resultats': resultats,
            'suggestions': ["Détail du 1er marché", "Marchés en retard", "Budget total"]
        }

    def _reponse_numeros_marches(self, **kwargs) -> dict:
        """Retourne les numéros officiels de marché"""
        marches = Marche.objects.exclude(num_marche__isnull=True).exclude(num_marche='')[:20]
        resultats = [{'id': str(m.id), 'num_marche': m.num_marche, 'resume': m.resume} for m in marches]
        return {
            'message': f"🔢 {len(resultats)} référence(s) de marchés :",
            'resultats': resultats,
            'suggestions': ["Détail du 1er marché", "Marchés en retard"]
        }

    def _reponse_marches_ce_mois(self, **kwargs) -> dict:
        """Retourne les marchés arrivant à échéance ce mois-ci"""
        today = date.today()
        debut_mois = today.replace(day=1)
        fin_mois = (today.replace(day=28) + timedelta(days=4)).replace(day=1) - timedelta(days=1)

        marches = Marche.objects.filter(etape_actuelle='EXE')
        echeances = []

        for m in marches:
            date_fin = m.date_fin_actualisee
            if date_fin and debut_mois <= date_fin <= fin_mois:
                echeances.append({
                    'id': str(m.id),
                    'resume': m.resume,
                    'date_fin': date_fin.isoformat(),
                    'jours_restants': (date_fin - today).days
                })

        return {
            'message': f"⏱️ {len(echeances)} marché(s) arrivent à échéance ce mois-ci.",
            'resultats': echeances,
            'suggestions': ["Détail du 1er marché", "Marchés en retard"]
        }

    def _reponse_budget_total(self, **kwargs) -> dict:
        """Retourne la masse budgétaire globale des travaux"""
        total = Marche.objects.aggregate(total=Sum('montant'))['total'] or 0
        count = Marche.objects.count()
        return {
            'message': f"💰 Budget total consolidé : {total:,.2f} Ar sur {count} marché(s).",
            'budget_total': float(total),
            'nombre_marches': count,
            'budget_moyen': float(total / count) if count > 0 else 0,
            'suggestions': ["Budget par région", "Marchés en retard", "Statistiques globales"]
        }

    def _reponse_budget_convention(self, **kwargs) -> dict:
        """Retourne le budget des conventions de programme"""
        conventions = ConventionProgramme.objects.all()

        total_souhaite = conventions.aggregate(total=Sum('montant_souhaite'))['total_souhaite'] or 0
        total_minima = conventions.aggregate(total=Sum('montant_minima'))['total_minima'] or 0
        count = conventions.count()
        longueur_totale = conventions.aggregate(total=Sum('longueur'))['long__sum'] or 0

        # Par année
        annees = {}
        for conv in conventions:
            annee = conv.annee
            if annee not in annees:
                annees[annee] = {'montant_souhaite': 0, 'montant_minima': 0, 'count': 0, 'longueur': 0}
            annees[annee]['montant_souhaite'] += float(conv.montant_souhaite) if conv.montant_souhaite else 0
            annees[annee]['montant_minima'] += float(conv.montant_minima) if conv.montant_minima else 0
            annees[annee]['count'] += 1
            annees[annee]['longueur'] += float(conv.longueur) if conv.longueur else 0

        annees_list = sorted(annees.items(), key=lambda x: x[0], reverse=True)

        return {
            'message': f"📋 Budget des Conventions de Programme : {total_souhaite:,.2f} Ar (souhaité) sur {count} convention(s) pour {longueur_totale:,.2f} km.",
            'budget_total_souhaite': float(total_souhaite),
            'budget_total_minima': float(total_minima),
            'nombre_conventions': count,
            'longueur_totale': float(longueur_totale),
            'par_annee': [{'annee': a, 'montant_souhaite': v['montant_souhaite'], 'montant_minima': v['montant_minima'], 'count': v['count'], 'longueur': v['longueur']} for a, v in annees_list],
            'suggestions': ["Budget total", "Marchés en retard", "Statistiques globales"]
        }

    def _reponse_budget_par_region(self, **kwargs) -> dict:
        """Retourne la répartition financière par région"""
        regions = {}
        for m in Marche.objects.all():
            reg = m.region or "Non défini"
            if reg not in regions:
                regions[reg] = 0
            if m.montant:
                regions[reg] += float(m.montant)

        return {
            'message': "🗺️ Répartition budgétaire par région :",
            'resultats': regions,
            'suggestions': ["Budget total", "Marchés en retard", "Statistiques globales"]
        }

    def _reponse_axes_plus_retards(self, **kwargs) -> dict:
        """Identifie les axes cumulant le plus de retards"""
        axes = Axe.objects.all().prefetch_related('marches__avancements')
        resultats = []

        for axe in axes:
            marches_exe = axe.marches.filter(etape_actuelle='EXE')
            retards = 0
            for m in marches_exe:
                av = m.avancements.order_by('-date_avancement').first()
                if av and av.est_en_retard:
                    retards += 1

            if retards > 0:
                resultats.append({
                    'axe': str(axe.designation),
                    'retards': retards,
                    'total_marches': marches_exe.count()
                })

        resultats.sort(key=lambda x: x['retards'], reverse=True)
        return {
            'message': "🚨 Axes routiers prioritaires cumulant des retards :",
            'resultats': resultats[:10],
            'suggestions': ["Quels marchés sont en retard ?", "Budget total"]
        }

    def _reponse_statistiques_globales(self, **kwargs) -> dict:
        """Synthèse globale des indicateurs de l'application"""
        total = Marche.objects.count()
        en_cours = Marche.objects.filter(etape_actuelle='EXE').count()
        total_budget = Marche.objects.aggregate(total=Sum('montant'))['total'] or 0

        return {
            'message': "📊 Tableau de bord global du Ministère :",
            'total_marches': total,
            'marches_en_cours': en_cours,
            'budget_total': float(total_budget),
            'suggestions': [
                "Quels marchés sont en retard ?",
                "Budget par région",
                "Marchés qui se terminent ce mois"
            ]
        }

    def _reponse_marches_par_financement(self, **kwargs) -> dict:
        """Répartition des marchés selon la source de financement"""
        financements = {}
        for m in Marche.objects.all():
            f = m.financement or "Non défini"
            financements[f] = financements.get(f, 0) + 1

        return {
            'message': "🏛️ Répartition des marchés par bailleur de fonds :",
            'resultats': financements,
            'suggestions': ["Budget total", "Statistiques globales"]
        }

    def _reponse_marches_en_cours(self, **kwargs) -> dict:
        """Liste des marchés actifs"""
        marches = Marche.objects.filter(etape_actuelle='EXE').select_related('axe')[:20]
        resultats = [{
            'id': str(m.id),
            'num_marche': m.num_marche,
            'resume': m.resume,
            'axe': str(m.axe.designation) if m.axe else None,
            'titulaire': m.titulaire
        } for m in marches]

        self.last_marches_list = [m['id'] for m in resultats]
        return {
            'message': f"🚀 {len(resultats)} marché(s) actuellement en cours d'exécution.",
            'resultats': resultats,
            'suggestions': ["Détail du 1er marché", "Quels marchés sont en retard ?"]
        }

    def _reponse_marches_termines(self, **kwargs) -> dict:
        """Liste des marchés achevés"""
        marches = Marche.objects.filter(avancements__situation_w='Acheve').distinct().select_related('axe')[:20]
        resultats = [{
            'id': str(m.id),
            'num_marche': m.num_marche,
            'resume': m.resume,
            'axe': str(m.axe.designation) if m.axe else None
        } for m in marches]

        return {
            'message': f"✅ {len(resultats)} marché(s) achevé(s).",
            'resultats': resultats,
            'suggestions': ["Statistiques globales", "Budget total"]
        }

    def _reponse_axes_avec_marches(self, **kwargs) -> dict:
        """Liste des axes routiers portant des travaux"""
        axes = Axe.objects.all().prefetch_related('marches')
        resultats = []
        for a in axes:
            c = a.marches.count()
            if c > 0:
                resultats.append({
                    'axe': str(a.designation),
                    'type_axe': a.get_type_axe_display() if hasattr(a, 'get_type_axe_display') else a.type_axe,
                    'nombre_marches': c
                })

        resultats.sort(key=lambda x: x['nombre_marches'], reverse=True)
        return {
            'message': f"🛣️ {len(resultats)} axe(s) routier(s) disposant de chantiers enregistrés.",
            'resultats': resultats,
            'suggestions': ["Quels marchés sont en retard ?", "Budget total"]
        }

    # =========================================================================
    # RECHERCHE PAR RÉGION ET PAR DATE
    # =========================================================================

    def _get_marches_pour_region(self, region_code: str, region_nom: str):
        """
        Trouve tous les marchés rattachés à une région :
        1. Via les PKDistrict (districts traversés par l'axe) et PKMarche
        2. Via la propriété `region` calculée du marché
        3. Via le texte (résumé ou description)
        """
        matching_ids = set()
        clean_nom = strip_accents(region_nom).lower()
        clean_code = (region_code or '').upper()

        # 1. Tous les axes traversant cette région via PKDistrict
        axes_ids = set(PKDistrict.objects.filter(
            Q(district__region=clean_code) | Q(district__region__icontains=clean_nom)
        ).values_list('axe_id', flat=True))

        marches_sur_axes = Marche.objects.filter(axe_id__in=axes_ids).select_related('axe').prefetch_related('segments_pk')

        for m in marches_sur_axes:
            if m.segments_pk.exists():
                if clean_code in m.regions_touchees:
                    matching_ids.add(m.id)
                elif m.region and clean_nom in strip_accents(m.region).lower():
                    matching_ids.add(m.id)
            else:
                matching_ids.add(m.id)

        # 2. Vérifier aussi pour tous les autres marchés (propriété region ou texte)
        tous_marches = Marche.objects.exclude(id__in=matching_ids).select_related('axe').prefetch_related('segments_pk')
        for m in tous_marches:
            reg_val = m.region or ''
            if clean_nom in strip_accents(reg_val).lower():
                matching_ids.add(m.id)
            elif clean_nom in strip_accents(m.resume or '').lower() or clean_nom in strip_accents(m.description or '').lower():
                matching_ids.add(m.id)

        return Marche.objects.filter(id__in=matching_ids).select_related('axe')

    def _reponse_marches_par_region(self, **kwargs) -> dict:
        """Retourne la liste des marchés dans une région donnée"""
        region_info = kwargs.get('extracted_region')
        if not region_info:
            return self._reponse_liste_marches(**kwargs)

        code = region_info.get('code', '')
        nom = region_info.get('nom', '')

        marches = self._get_marches_pour_region(code, nom)
        total = marches.count()

        if total == 0:
            return {
                'message': f"📍 Région {nom} : Aucun marché ni chantier n'est actuellement répertorié dans cette région.",
                'suggestions': [
                    "Marchés en retard",
                    "Budget par région",
                    "Marchés sur la RN 7",
                    "Statistiques globales"
                ]
            }

        budget_total = sum(m.montant or 0 for m in marches)
        self.last_marches_list = [str(m.id) for m in marches[:10]]
        if self.last_marches_list:
            self.last_marche_id = self.last_marches_list[0]
            self.last_marche_resume = marches[0].resume

        resultats = []
        for m in marches[:10]:
            avancement = m.avancements.order_by('-date_avancement').first()

            resultats.append({
                'id': str(m.id),
                'resume': m.resume,
                'num_marche': m.num_marche,
                'axe': str(m.axe.designation) if m.axe else "Axe non défini",
                'titulaire': m.titulaire or "Non renseigné",
                'montant': float(m.montant) if m.montant else 0,
                'region': m.region or nom,
                'avancement_physique': float(avancement.avancement_physique) if avancement and avancement.avancement_physique is not None else None,
                'avancement_temporel': float(avancement.avancement_temporel) if avancement and avancement.avancement_temporel is not None else None,
                'est_en_retard': bool(avancement.est_en_retard) if avancement else False
            })

        budget_str = f"{budget_total:,.0f} Ar".replace(',', ' ')
        return {
            'message': f"📍 Région {nom} : {total} marché(s) identifié(s) pour un volume de {budget_str} :",
            'resultats': resultats,
            'suggestions': [
                f"Budget dans {nom}",
                "Quels marchés sont en retard ?",
                "Statistiques globales",
                "Budget total"
            ]
        }

    def _reponse_marches_en_retard_region(self, **kwargs) -> dict:
        """Retourne les marchés en retard dans une région spécifique"""
        region_info = kwargs.get('extracted_region')
        if not region_info:
            return self._reponse_marches_en_retard(**kwargs)

        code = region_info.get('code', '')
        nom = region_info.get('nom', '')

        marches = self._get_marches_pour_region(code, nom)
        marches_retard = []
        for m in marches:
            av = m.avancements.order_by('-date_avancement').first()
            if av and av.est_en_retard:
                marches_retard.append((m, av))

        if not marches_retard:
            return {
                'message': f"✅ Région {nom} : Aucun marché en retard identifié dans cette région sur les {marches.count()} marché(s) analysé(s).",
                'suggestions': [
                    f"Marchés dans {nom}",
                    "Marchés en retard",
                    "Statistiques globales"
                ]
            }

        resultats = []
        for m, av in marches_retard[:10]:
            resultats.append({
                'id': str(m.id),
                'resume': m.resume,
                'num_marche': m.num_marche,
                'axe': str(m.axe.designation) if m.axe else "Axe non défini",
                'titulaire': m.titulaire or "Non renseigné",
                'montant': float(m.montant) if m.montant else 0,
                'region': m.region or nom,
                'avancement_physique': float(av.avancement_physique) if av.avancement_physique is not None else None,
                'avancement_temporel': float(av.avancement_temporel) if av.avancement_temporel is not None else None,
                'est_en_retard': True
            })

        return {
            'message': f"⚠️ Région {nom} : {len(marches_retard)} marché(s) en retard détecté(s) :",
            'resultats': resultats,
            'suggestions': [
                f"Budget dans {nom}",
                "Statistiques globales",
                "Quels marchés sont en retard ?"
            ]
        }

    def _reponse_budget_region(self, **kwargs) -> dict:
        """Retourne le budget alloué aux chantiers d'une région"""
        region_info = kwargs.get('extracted_region')
        if not region_info:
            return self._reponse_budget_total(**kwargs)

        code = region_info.get('code', '')
        nom = region_info.get('nom', '')

        marches = self._get_marches_pour_region(code, nom)
        total = marches.count()
        budget_total = sum(m.montant or 0 for m in marches)
        budget_str = f"{budget_total:,.0f} Ar".replace(',', ' ')

        resultats = []
        for m in marches[:10]:
            resultats.append({
                'id': str(m.id),
                'resume': m.resume,
                'num_marche': m.num_marche,
                'axe': str(m.axe.designation) if m.axe else "Axe non défini",
                'titulaire': m.titulaire or "Non renseigné",
                'montant': float(m.montant) if m.montant else 0,
                'region': m.region or nom
            })

        return {
            'message': f"💰 Budget des chantiers dans la région {nom} : {budget_str} répartis sur {total} marché(s).",
            'resultats': resultats,
            'suggestions': [
                f"Marchés dans {nom}",
                "Budget par région",
                "Budget total"
            ]
        }

    def _reponse_marches_par_annee(self, **kwargs) -> dict:
        """Filtre les marchés selon une année précise (commencement, fin ou année d'exercice)"""
        date_info = kwargs.get('extracted_date_info')
        if not date_info:
            return self._reponse_liste_marches(**kwargs)

        annee = date_info.get('annee')
        type_date = date_info.get('type_date', 'annee')

        marches_all = Marche.objects.select_related('axe').prefetch_related('ordres_service', 'avancements')
        matching_ids = set()

        for m in marches_all:
            date_dem = m.date_demarrage_effective
            date_fin = m.date_fin_actualisee

            if type_date == 'commencement':
                if (date_dem and date_dem.year == annee) or (m.os_com and m.os_com.year == annee):
                    matching_ids.add(m.id)
            elif type_date == 'fin':
                if date_fin and date_fin.year == annee:
                    matching_ids.add(m.id)
            else:
                match = False
                if (date_dem and date_dem.year == annee) or (m.os_com and m.os_com.year == annee):
                    match = True
                elif date_fin and date_fin.year == annee:
                    match = True
                elif date_dem and date_fin and date_dem.year <= annee <= date_fin.year:
                    match = True
                elif m.num_marche and str(annee) in m.num_marche:
                    match = True
                if match:
                    matching_ids.add(m.id)

        marches = Marche.objects.filter(id__in=matching_ids).select_related('axe')
        total = marches.count()

        if type_date == 'commencement':
            intitule = f"commencés / lancés en {annee}"
        elif type_date == 'fin':
            intitule = f"prévus pour s'achever / achevés en {annee}"
        else:
            intitule = f"associés à l'exercice {annee}"

        if total == 0:
            return {
                'message': f"📅 Marchés {intitule} : Aucun marché trouvé pour cette période.",
                'suggestions': [
                    "Marchés en cours",
                    "Marchés en retard",
                    "Budget total",
                    "Statistiques globales"
                ]
            }

        budget_total = sum(m.montant or 0 for m in marches)
        budget_str = f"{budget_total:,.0f} Ar".replace(',', ' ')
        self.last_marches_list = [str(m.id) for m in marches[:10]]
        if self.last_marches_list:
            self.last_marche_id = self.last_marches_list[0]
            self.last_marche_resume = marches[0].resume

        resultats = []
        for m in marches[:10]:
            avancement = m.avancements.order_by('-date_avancement').first()

            resultats.append({
                'id': str(m.id),
                'resume': m.resume,
                'num_marche': m.num_marche,
                'axe': str(m.axe.designation) if m.axe else "Axe non défini",
                'titulaire': m.titulaire or "Non renseigné",
                'montant': float(m.montant) if m.montant else 0,
                'region': m.region,
                'avancement_physique': float(avancement.avancement_physique) if avancement and avancement.avancement_physique is not None else None,
                'avancement_temporel': float(avancement.avancement_temporel) if avancement and avancement.avancement_temporel is not None else None,
                'est_en_retard': bool(avancement.est_en_retard) if avancement else False
            })

        return {
            'message': f"📅 Marchés {intitule} : {total} marché(s) pour un budget de {budget_str} :",
            'resultats': resultats,
            'suggestions': [
                f"Budget en {annee}",
                "Quels marchés sont en retard ?",
                "Statistiques globales"
            ]
        }

    def _reponse_budget_par_annee(self, **kwargs) -> dict:
        """Retourne le budget alloué pour une année donnée"""
        date_info = kwargs.get('extracted_date_info')
        if not date_info:
            return self._reponse_budget_total(**kwargs)

        annee = date_info.get('annee')
        rep = self._reponse_marches_par_annee(**kwargs)
        resultats = rep.get('resultats', [])
        total_marches = len(resultats)
        budget_total = sum(item.get('montant', 0) for item in resultats)
        budget_str = f"{budget_total:,.0f} Ar".replace(',', ' ')

        return {
            'message': f"💰 Budget des chantiers pour l'exercice {annee} : {budget_str} répartis sur {total_marches} marché(s).",
            'resultats': resultats,
            'suggestions': [
                f"Marchés de {annee}",
                "Budget total",
                "Marchés en retard"
            ]
        }

    def _get_suggestions(self, question: str, type_question: str) -> list:
        """Retourne des suggestions pertinentes selon le type de résultat"""
        default_suggestions = [
            "Quels marchés sont en retard ?",
            "Budget total",
            "Marchés sur la RN 7",
            "État des bacs",
            "Statistiques globales"
        ]
        return default_suggestions
