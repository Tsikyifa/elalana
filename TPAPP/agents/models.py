from django.db import models
from django.contrib.auth.models import User
import uuid


class AgentLog(models.Model):
    """Journal d'exécution des agents"""
    
    AGENT_CHOICES = [
        ('retard', 'Agent de Retard'),
        ('budget', 'Agent Budgétaire'),
        ('alerte', 'Agent d\'Alerte'),
        ('rapport', 'Agent de Rapport'),
        ('query', 'Agent Conversationnel'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    agent_name = models.CharField(max_length=50, choices=AGENT_CHOICES)
    action = models.CharField(max_length=255)
    details = models.TextField(blank=True, null=True)
    success = models.BooleanField(default=True)
    error_message = models.TextField(blank=True, null=True)
    execution_time = models.FloatField(help_text="Temps d'exécution en secondes", blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Log d'Agent"
        verbose_name_plural = "Logs d'Agents"
    
    def __str__(self):
        return f"{self.agent_name} - {self.action} ({'OK' if self.success else 'FAIL'})"


class AgentDecision(models.Model):
    """Décisions prises par les agents"""
    
    DECISION_TYPES = [
        ('alert', 'Alerte'),
        ('notification', 'Notification'),
        ('report', 'Rapport'),
        ('recommendation', 'Recommandation'),
        ('escalation', 'Escalade'),
    ]
    
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    agent_name = models.CharField(max_length=50)
    decision_type = models.CharField(max_length=50, choices=DECISION_TYPES)
    target_model = models.CharField(max_length=100, help_text="Modèle concerné (ex: Marche, Avancement)")
    target_id = models.CharField(max_length=255, help_text="ID de l'objet concerné (peut être UUID ou texte)")
    reasoning = models.TextField(help_text="Explication de la décision")
    action_taken = models.TextField(blank=True, null=True, help_text="Action effectuée")
    executed = models.BooleanField(default=False)
    executed_at = models.DateTimeField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = "Décision d'Agent"
        verbose_name_plural = "Décisions d'Agents"
    
    def __str__(self):
        return f"{self.agent_name} - {self.decision_type} - {self.target_model}:{self.target_id}"
