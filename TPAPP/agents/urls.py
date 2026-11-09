"""
URLs pour l'API des agents
"""
from django.urls import path
from .views import (
    QueryAgentView,
    AgentLogsView,
    AgentDecisionsView,
    AgentDecisionExecuteView,
    AgentDecisionDismissView,
    AgentRunAnalysisView,
    RapportGlobalView,
    RapportMarcheView
)

urlpatterns = [
    path('query/', QueryAgentView.as_view(), name='agent-query'),
    path('logs/', AgentLogsView.as_view(), name='agent-logs'),
    path('decisions/', AgentDecisionsView.as_view(), name='agent-decisions'),
    path('decisions/<uuid:decision_id>/execute/', AgentDecisionExecuteView.as_view(), name='agent-decision-execute'),
    path('decisions/<uuid:decision_id>/dismiss/', AgentDecisionDismissView.as_view(), name='agent-decision-dismiss'),
    path('analyze/', AgentRunAnalysisView.as_view(), name='agent-analyze'),
    path('rapport/global/', RapportGlobalView.as_view(), name='rapport-global'),
    path('rapport/marche/<uuid:marche_id>/', RapportMarcheView.as_view(), name='rapport-marche'),
]
