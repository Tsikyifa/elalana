"""
Vues API pour les agents
"""
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import BasePermission, IsAuthenticated
from rest_framework import status
from django.contrib.auth.models import User
from django.core.cache import cache
from django.utils import timezone
import uuid
from .models import AgentLog, AgentDecision
from .serializers import AgentLogSerializer, AgentDecisionSerializer, QueryRequestSerializer
from .agents.query_agent import QueryAgent
from .agents.rapport_agent import RapportAgent
from .agents.retard_agent import RetardAgent
from .agents.budget_agent import BudgetAgent
from .agents.alerte_agent import AlerteAgent
from travaux.mixins import is_admin_like_user
from travaux.models import Marche, Notification


class IsAdminOrSuperAdmin(BasePermission):
    """Autorise uniquement les administrateurs et superadministrateurs."""

    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and is_admin_like_user(request.user)
        )


class QueryAgentView(APIView):
    """
    Endpoint pour l'agent conversationnel
    POST /api/agents/query/
    Body: {"question": "Quels marchés sont en retard ?", "session_id": "abc-123"}
    """
    permission_classes = [IsAdminOrSuperAdmin]
    
    def post(self, request):
        serializer = QueryRequestSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        question = serializer.validated_data['question']
        session_id = serializer.validated_data.get('session_id') or str(uuid.uuid4())
        user_id = request.user.id if request.user and request.user.is_authenticated else 'anon'
        
        # Récupérer le contexte de conversation depuis le cache
        cache_key = f"agent_context_{user_id}_{session_id}"
        context = cache.get(cache_key) or {
            'conversation_history': [],
            'last_marche_id': None,
            'last_marche_resume': None,
            'last_marches_list': [],
            'last_axe': None
        }
        
        # Exécuter l'agent de requête avec le contexte
        agent = QueryAgent()
        result = agent.run(question, user=request.user, context=context)
        
        # Mettre à jour le contexte en cache (TTL de 24 heures)
        if 'context' in result:
            cache.set(cache_key, result['context'], timeout=86400)
            
        result['session_id'] = session_id
        
        return Response(result, status=status.HTTP_200_OK)


class AgentLogsView(APIView):
    """
    Endpoint pour consulter les logs des agents
    GET /api/agents/logs/
    """
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        agent_name = request.query_params.get('agent', None)
        
        queryset = AgentLog.objects.all()
        if agent_name:
            queryset = queryset.filter(agent_name=agent_name)
        
        queryset = queryset.order_by('-created_at')[:50]  # Limiter à 50
        
        serializer = AgentLogSerializer(queryset, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class AgentDecisionsView(APIView):
    """
    Endpoint pour consulter les décisions et recommandations des agents
    GET /api/agents/decisions/?executed=false&type=recommendation
    """
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        agent_name = request.query_params.get('agent', None)
        executed_param = request.query_params.get('executed', None)
        decision_type = request.query_params.get('type', None)
        
        queryset = AgentDecision.objects.all()
        if agent_name:
            queryset = queryset.filter(agent_name=agent_name)
        if decision_type:
            queryset = queryset.filter(decision_type=decision_type)
        if executed_param is not None:
            is_exec = executed_param.lower() in ['true', '1', 'yes']
            queryset = queryset.filter(executed=is_exec)
        
        queryset = queryset.order_by('-created_at')[:50]
        serializer = AgentDecisionSerializer(queryset, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class AgentDecisionExecuteView(APIView):
    """
    Valide et exécute une recommandation émise par un agent
    POST /api/agents/decisions/<decision_id>/execute/
    """
    permission_classes = [IsAuthenticated]
    
    def post(self, request, decision_id):
        try:
            decision = AgentDecision.objects.get(id=decision_id)
        except AgentDecision.DoesNotExist:
            return Response({'error': 'Décision introuvable'}, status=status.HTTP_404_NOT_FOUND)
        
        decision.executed = True
        decision.executed_at = timezone.now()
        decision.save()
        
        # Créer une notification interne pour le chef de projet du marché
        if decision.target_model == 'Marche':
            try:
                marche = Marche.objects.get(id=decision.target_id)
                # Destinataire : chef de projet assigné à l'axe (attache_suivi), sinon l'utilisateur courant
                dest = (marche.axe.attache_suivi if marche.axe else None) or request.user
                
                Notification.objects.create(
                    user=dest,
                    type='systeme',
                    title=f"Action IA validée — {marche.resume[:50] if marche.resume else marche.num_marche}",
                    message=(
                        f"Une recommandation de l'assistant IA concernant le marché «\u202f{marche.resume or marche.num_marche}\u202f» "
                        f"a été approuvée.\n\nAction à mener : {decision.action_taken}"
                    ),
                    related_model='Marche',
                    related_id=str(marche.id),
                    is_read=False
                )
            except Exception:
                pass
        
        serializer = AgentDecisionSerializer(decision)
        return Response({
            'success': True,
            'message': 'Recommandation validée avec succès.',
            'decision': serializer.data
        }, status=status.HTTP_200_OK)


class AgentDecisionDismissView(APIView):
    """
    Ignore ou annule une recommandation de l'agent
    POST /api/agents/decisions/<decision_id>/dismiss/
    """
    permission_classes = [IsAuthenticated]
    
    def post(self, request, decision_id):
        try:
            decision = AgentDecision.objects.get(id=decision_id)
        except AgentDecision.DoesNotExist:
            return Response({'error': 'Décision introuvable'}, status=status.HTTP_404_NOT_FOUND)
        
        decision.executed = True
        decision.executed_at = timezone.now()
        decision.reasoning += f" [Recommandation ignorée par {request.user.username}]"
        decision.save()
        
        return Response({
            'success': True,
            'message': 'Recommandation ignorée.'
        }, status=status.HTTP_200_OK)


class AgentRunAnalysisView(APIView):
    """
    Déclenche une analyse globale des chantiers (retard, budget, alertes)
    POST /api/agents/analyze/
    """
    permission_classes = [IsAuthenticated]
    
    def post(self, request):
        try:
            retard_res = RetardAgent().run()
            budget_res = BudgetAgent().run()
            alerte_res = AlerteAgent().run()
            
            return Response({
                'success': True,
                'message': 'Analyse complète réalisée avec succès.',
                'resultats': {
                    'retard': retard_res,
                    'budget': budget_res,
                    'alerte': alerte_res
                }
            }, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({
                'success': False,
                'error': str(e)
            }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class RapportGlobalView(APIView):
    """
    Endpoint pour obtenir le rapport global
    GET /api/agents/rapport/global/
    """
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        agent = RapportAgent()
        rapport = agent._generer_rapport_global()
        
        return Response(rapport, status=status.HTTP_200_OK)


class RapportMarcheView(APIView):
    """
    Endpoint pour obtenir le rapport d'un marché spécifique
    GET /api/agents/rapport/marche/<marche_id>/
    """
    permission_classes = [IsAuthenticated]
    
    def get(self, request, marche_id):
        agent = RapportAgent()
        rapport = agent.generer_rapport_marche(marche_id)
        
        if 'error' in rapport:
            return Response(rapport, status=status.HTTP_404_NOT_FOUND)
        
        return Response(rapport, status=status.HTTP_200_OK)
