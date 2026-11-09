#!/usr/bin/env python
"""
Script de test pour vérifier que les agents fonctionnent correctement
"""
import sys
import os
import django

# Configuration Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'TPAPP.settings')
sys.path.insert(0, os.path.dirname(__file__))
django.setup()

def test_imports():
    """Test que tous les modules peuvent être importés"""
    print("=== Test des imports des agents ===\n")
    
    try:
        print("✓ Import de base_agent.py")
        from agents.base_agent import BaseAgent, RuleEngine
        print("  - BaseAgent: OK")
        print("  - RuleEngine: OK")
    except Exception as e:
        print(f"✗ Erreur: {e}")
        return False
    
    try:
        print("\n✓ Import des agents")
        from agents.agents.retard_agent import RetardAgent
        from agents.agents.budget_agent import BudgetAgent
        from agents.agents.alerte_agent import AlerteAgent
        from agents.agents.rapport_agent import RapportAgent
        from agents.agents.query_agent import QueryAgent
        print("  - RetardAgent: OK")
        print("  - BudgetAgent: OK")
        print("  - AlerteAgent: OK")
        print("  - RapportAgent: OK")
        print("  - QueryAgent: OK")
    except Exception as e:
        print(f"✗ Erreur: {e}")
        return False
    
    try:
        print("\n✓ Import des règles")
        from agents.rules.retard_rules import RetardRules
        from agents.rules.budget_rules import BudgetRules
        from agents.rules.alerte_rules import AlerteRules
        print("  - RetardRules: OK")
        print("  - BudgetRules: OK")
        print("  - AlerteRules: OK")
    except Exception as e:
        print(f"✗ Erreur: {e}")
        return False
    
    print("\n=== Tous les imports réussis ! ===")
    return True

def test_query_agent_patterns():
    """Test les patterns de reconnaissance du QueryAgent"""
    print("\n=== Test des patterns QueryAgent ===\n")
    
    try:
        from agents.agents.query_agent import QueryAgent
        
        agent = QueryAgent()
        patterns = agent.patterns
        
        print(f"Types de questions reconnues: {len(patterns)}")
        for type_q, pattern_list in patterns.items():
            print(f"  - {type_q}: {len(pattern_list)} pattern(s)")
        
        # Test quelques questions
        questions_test = [
            "Quels marchés sont en retard ?",
            "Budget total",
            "Avancement du marché",
            "Statistiques globales",
            "Marchés dans Atsinanana",
            "Marchés commencés en 2026"
        ]
        
        print("\nTest de reconnaissance:")
        for q in questions_test:
            q_norm = agent._normalize_text(q)
            extracted_axe = agent._normalize_text(q)
            from agents.agents.entity_extractor import EntityExtractor
            axe = EntityExtractor.extract_axe(q)
            reg = EntityExtractor.extract_region(q)
            date_info = EntityExtractor.extract_year_or_date(q)
            type_q = agent._resoudre_intention(
                q_norm,
                extracted_axe=axe,
                extracted_region=reg,
                extracted_date_info=date_info
            )
            print(f"  '{q}' -> {type_q}")
        
        print("\n=== Test patterns réussi ! ===")
        return True
        
    except Exception as e:
        print(f"✗ Erreur: {e}")
        return False

if __name__ == '__main__':
    success = True
    success = test_imports() and success
    success = test_query_agent_patterns() and success
    
    if success:
        print("\n" + "="*50)
        print("✓ Tous les tests réussis !")
        print("="*50)
        sys.exit(0)
    else:
        print("\n" + "="*50)
        print("✗ Certains tests ont échoué")
        print("="*50)
        sys.exit(1)
