"""
Commande Django pour exécuter les agents IA
Usage: python manage.py run_agents [agent_name]
"""
from django.core.management.base import BaseCommand
from agents.agents.retard_agent import RetardAgent
from agents.agents.budget_agent import BudgetAgent
from agents.agents.alerte_agent import AlerteAgent
from agents.agents.rapport_agent import RapportAgent


class Command(BaseCommand):
    help = 'Exécute les agents IA du système'

    def add_arguments(self, parser):
        parser.add_argument(
            'agent',
            nargs='?',
            type=str,
            help='Nom de l\'agent à exécuter (retard, budget, alerte, rapport, all)',
            default='all'
        )
        
        parser.add_argument(
            '--verbose',
            action='store_true',
            help='Afficher les détails de l\'exécution',
        )

    def handle(self, *args, **options):
        agent_name = options['agent'].lower()
        verbose = options['verbose']
        
        self.stdout.write(self.style.SUCCESS(f'=== Exécution des agents IA ==='))
        
        agents_map = {
            'retard': RetardAgent,
            'budget': BudgetAgent,
            'alerte': AlerteAgent,
            'rapport': RapportAgent
        }
        
        if agent_name == 'all':
            # Exécuter tous les agents
            results = {}
            for name, agent_class in agents_map.items():
                self.stdout.write(f'\n--- Exécution de l\'agent {name} ---')
                try:
                    agent = agent_class()
                    result = agent.run()
                    results[name] = result
                    
                    if verbose:
                        summary = agent.get_summary()
                        self.stdout.write(self.style.SUCCESS(f'✓ {name} terminé'))
                        self.stdout.write(f'  Actions: {summary["total_actions"]}')
                        self.stdout.write(f'  Décisions: {summary["total_decisions"]}')
                    else:
                        self.stdout.write(self.style.SUCCESS(f'✓ {name} terminé'))
                        
                except Exception as e:
                    self.stdout.write(self.style.ERROR(f'✗ {name} échoué: {str(e)}'))
                    results[name] = {'error': str(e)}
            
            self.stdout.write(self.style.SUCCESS('\n=== Résumé global ==='))
            for name, result in results.items():
                status = '✓' if 'error' not in result else '✗'
                self.stdout.write(f'{status} {name}')
                
        elif agent_name in agents_map:
            # Exécuter un agent spécifique
            self.stdout.write(f'\n--- Exécution de l\'agent {agent_name} ---')
            try:
                agent = agents_map[agent_name]()
                result = agent.run()
                
                if verbose:
                    summary = agent.get_summary()
                    self.stdout.write(self.style.SUCCESS(f'✓ {agent_name} terminé'))
                    self.stdout.write(f'Actions: {summary["total_actions"]}')
                    self.stdout.write(f'Décisions: {summary["total_decisions"]}')
                    self.stdout.write(f'Résultat: {result}')
                else:
                    self.stdout.write(self.style.SUCCESS(f'✓ {agent_name} terminé'))
                    
            except Exception as e:
                self.stdout.write(self.style.ERROR(f'✗ {agent_name} échoué: {str(e)}'))
                
        else:
            self.stdout.write(self.style.ERROR(f'Agent inconnu: {agent_name}'))
            self.stdout.write('Agents disponibles: retard, budget, alerte, rapport, all')
