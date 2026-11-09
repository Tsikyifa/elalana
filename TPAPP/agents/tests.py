from django.test import TestCase
from .agents.query_agent import QueryAgent
from .agents.entity_extractor import EntityExtractor


class QueryAgentNLUAndMultiTurnTests(TestCase):
    """Tests pour le moteur NLU déterministe et la mémoire multi-tours"""

    def setUp(self):
        self.agent = QueryAgent()

    def test_entity_extraction_axe(self):
        self.assertEqual(EntityExtractor.extract_axe("Quels travaux sur la RN 2 ?"), "RN 2")
        self.assertEqual(EntityExtractor.extract_axe("Y a-t-il des retards sur route nationale 7 ?"), "RN 7")
        self.assertEqual(EntityExtractor.extract_axe("État de la RNS 5"), "RNS 5")

    def test_entity_extraction_ordinals(self):
        self.assertEqual(EntityExtractor.extract_ordinal_index("Donne moi le premier marché"), 0)
        self.assertEqual(EntityExtractor.extract_ordinal_index("Détail du deuxième"), 1)
        self.assertEqual(EntityExtractor.extract_ordinal_index("Montre le dernier"), -1)
        # Ne doit pas confondre 'RN 2' avec un ordinal
        self.assertIsNone(EntityExtractor.extract_ordinal_index("Travaux sur la RN 2"))

    def test_intent_resolution(self):
        test_cases = [
            ("Quels marchés sont en retard ?", "marches_en_retard"),
            ("Chantiers sur la RN 2", "marches_par_axe"),
            ("Y a-t-il des travaux sur la RN7 ?", "marches_par_axe"),
            ("Marchés confiés à Colas", "marches_par_entreprise"),
            ("Quel est l'état des bacs ?", "bacs_statut"),
            ("Ordres de service", "os_marche"),
            ("Budget total", "budget_total"),
            ("Statistiques globales", "statistiques_globales")
        ]

        for q, expected in test_cases:
            q_norm = self.agent._normalize_text(q)
            intent = self.agent._resoudre_intention(
                q_norm,
                extracted_axe=EntityExtractor.extract_axe(q),
                extracted_ordinal=EntityExtractor.extract_ordinal_index(q),
                has_anaphora=EntityExtractor.has_anaphora(q),
                extracted_entreprise=EntityExtractor.extract_entreprise(q),
                extracted_os=EntityExtractor.extract_os_type(q)
            )
            self.assertEqual(intent, expected, f"Échec pour la question: {q}")

    def test_multiturn_anaphora_and_ordinal(self):
        # 1. Détail du premier
        q1 = "Détail du premier"
        intent1 = self.agent._resoudre_intention(
            self.agent._normalize_text(q1),
            extracted_ordinal=EntityExtractor.extract_ordinal_index(q1),
            has_anaphora=EntityExtractor.has_anaphora(q1)
        )
        self.assertEqual(intent1, "detail_marche")

        # 2. Quel est son budget ?
        q2 = "Quel est son budget ?"
        intent2 = self.agent._resoudre_intention(
            self.agent._normalize_text(q2),
            extracted_ordinal=EntityExtractor.extract_ordinal_index(q2),
            has_anaphora=EntityExtractor.has_anaphora(q2)
        )
        self.assertEqual(intent2, "budget_marche")

        # 3. Qui est le titulaire ?
        q3 = "Qui est le titulaire ?"
        intent3 = self.agent._resoudre_intention(
            self.agent._normalize_text(q3),
            extracted_ordinal=EntityExtractor.extract_ordinal_index(q3),
            has_anaphora=True
        )
        self.assertEqual(intent3, "titulaire_marche")

        # 4. Ordre de service de ce marché
        q4 = "Ordre de service de ce marché"
        intent4 = self.agent._resoudre_intention(
            self.agent._normalize_text(q4),
            extracted_os=EntityExtractor.extract_os_type(q4),
            has_anaphora=EntityExtractor.has_anaphora(q4)
        )
        self.assertEqual(intent4, "os_marche")
