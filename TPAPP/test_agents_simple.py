#!/usr/bin/env python
"""
Test simple de la structure des agents (sans Django)
"""
import os
import sys

def test_structure():
    """Vérifie que tous les fichiers sont présents"""
    print("=== Vérification de la structure des agents ===\n")
    
    base_dir = os.path.join(os.path.dirname(__file__), 'agents')
    
    fichiers_requis = [
        '__init__.py',
        'apps.py',
        'admin.py',
        'models.py',
        'serializers.py',
        'views.py',
        'urls.py',
        'base_agent.py',
        'README.md',
        'agents/__init__.py',
        'agents/retard_agent.py',
        'agents/budget_agent.py',
        'agents/alerte_agent.py',
        'agents/rapport_agent.py',
        'agents/query_agent.py',
        'rules/__init__.py',
        'rules/retard_rules.py',
        'rules/budget_rules.py',
        'rules/alerte_rules.py',
        'management/__init__.py',
        'management/commands/__init__.py',
        'management/commands/run_agents.py'
    ]
    
    tous_present = True
    for fichier in fichiers_requis:
        chemin = os.path.join(base_dir, fichier)
        if os.path.exists(chemin):
            print(f"✓ {fichier}")
        else:
            print(f"✗ {fichier} MANQUANT")
            tous_present = False
    
    if tous_present:
        print("\n✓ Tous les fichiers sont présents !")
        return True
    else:
        print("\n✗ Certains fichiers manquent")
        return False

def test_syntaxe():
    """Vérifie la syntaxe Python des fichiers"""
    print("\n=== Vérification de la syntaxe Python ===\n")
    
    base_dir = os.path.join(os.path.dirname(__file__), 'agents')
    
    fichiers_py = []
    for root, dirs, files in os.walk(base_dir):
        for file in files:
            if file.endswith('.py'):
                fichiers_py.append(os.path.join(root, file))
    
    erreurs = []
    for fichier in fichiers_py:
        try:
            with open(fichier, 'r', encoding='utf-8') as f:
                compile(f.read(), fichier, 'exec')
            print(f"✓ {os.path.relpath(fichier, base_dir)}")
        except SyntaxError as e:
            print(f"✗ {os.path.relpath(fichier, base_dir)}: {e}")
            erreurs.append((fichier, str(e)))
    
    if not erreurs:
        print("\n✓ Tous les fichiers ont une syntaxe correcte !")
        return True
    else:
        print(f"\n✗ {len(erreurs)} fichier(s) avec erreur(s) de syntaxe")
        return False

if __name__ == '__main__':
    success = True
    success = test_structure() and success
    success = test_syntaxe() and success
    
    if success:
        print("\n" + "="*50)
        print("✓ Structure vérifiée avec succès !")
        print("="*50)
        print("\nProchaines étapes:")
        print("1. Activer l'environnement virtuel: source .venv/bin/activate")
        print("2. Créer les migrations: python manage.py makemigrations agents")
        print("3. Appliquer les migrations: python manage.py migrate")
        print("4. Tester les agents: python manage.py run_agents all")
        sys.exit(0)
    else:
        print("\n" + "="*50)
        print("✗ Erreurs détectées")
        print("="*50)
        sys.exit(1)
