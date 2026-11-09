"""
Classe de base pour tous les agents IA du système
"""
import time
from abc import ABC, abstractmethod
from typing import List, Dict, Any
from django.utils import timezone
from .models import AgentLog, AgentDecision


class BaseAgent(ABC):
    """
    Classe abstraite de base pour tous les agents.
    Fournit des méthodes communes pour le logging, la prise de décision, etc.
    """
    
    def __init__(self, name: str):
        self.name = name
        self.logs = []
        self.decisions = []
    
    @abstractmethod
    def run(self) -> Dict[str, Any]:
        """
        Méthode principale à implémenter par chaque agent.
        Doit retourner un dictionnaire avec les résultats de l'exécution.
        """
        pass
    
    def log_action(self, action: str, details: str = None, success: bool = True, 
                   error_message: str = None, execution_time: float = None):
        """
        Enregistre une action dans le journal de l'agent
        """
        log = AgentLog.objects.create(
            agent_name=self.name,
            action=action,
            details=details,
            success=success,
            error_message=error_message,
            execution_time=execution_time
        )
        self.logs.append(log)
        return log
    
    def create_decision(self, decision_type: str, target_model: str, target_id: str,
                       reasoning: str, action_taken: str = None):
        """
        Crée une décision prise par l'agent
        """
        decision = AgentDecision.objects.create(
            agent_name=self.name,
            decision_type=decision_type,
            target_model=target_model,
            target_id=target_id,
            reasoning=reasoning,
            action_taken=action_taken,
            executed=bool(action_taken)
        )
        if action_taken:
            decision.executed_at = timezone.now()
            decision.save()
        self.decisions.append(decision)
        return decision
    
    def execute_with_logging(self, action_name: str):
        """
        Décorateur de méthode pour exécuter une action avec logging automatique
        """
        def decorator(func):
            def wrapper(*args, **kwargs):
                start_time = time.time()
                try:
                    result = func(*args, **kwargs)
                    execution_time = time.time() - start_time
                    self.log_action(
                        action=action_name,
                        details=f"Exécution réussie",
                        success=True,
                        execution_time=execution_time
                    )
                    return result
                except Exception as e:
                    execution_time = time.time() - start_time
                    self.log_action(
                        action=action_name,
                        details=f"Erreur lors de l'exécution",
                        success=False,
                        error_message=str(e),
                        execution_time=execution_time
                    )
                    raise
            return wrapper
        return decorator
    
    def get_summary(self) -> Dict[str, Any]:
        """
        Retourne un résumé de l'exécution de l'agent
        """
        return {
            'agent_name': self.name,
            'total_actions': len(self.logs),
            'successful_actions': sum(1 for log in self.logs if log.success),
            'failed_actions': sum(1 for log in self.logs if not log.success),
            'total_decisions': len(self.decisions),
            'executed_decisions': sum(1 for dec in self.decisions if dec.executed),
            'logs': [{'action': log.action, 'success': log.success} for log in self.logs],
            'decisions': [{'type': dec.decision_type, 'executed': dec.executed} for dec in self.decisions]
        }


class RuleEngine:
    """
    Moteur de règles simple pour évaluer des conditions
    """
    
    @staticmethod
    def evaluate(condition: callable, data: Any) -> bool:
        """
        Évalue une condition sur des données
        """
        try:
            return condition(data)
        except Exception as e:
            print(f"Erreur lors de l'évaluation de la règle: {e}")
            return False
    
    @staticmethod
    def evaluate_all(conditions: List[callable], data: Any) -> bool:
        """
        Évalue toutes les conditions (AND logique)
        """
        return all(RuleEngine.evaluate(cond, data) for cond in conditions)
    
    @staticmethod
    def evaluate_any(conditions: List[callable], data: Any) -> bool:
        """
        Évalue au moins une condition (OR logique)
        """
        return any(RuleEngine.evaluate(cond, data) for cond in conditions)
