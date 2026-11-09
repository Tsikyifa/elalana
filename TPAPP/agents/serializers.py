"""
Serializers pour l'API des agents
"""
from rest_framework import serializers
from .models import AgentLog, AgentDecision


class AgentLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = AgentLog
        fields = ['id', 'agent_name', 'action', 'details', 'success', 
                  'error_message', 'execution_time', 'created_at']
        read_only_fields = ['id', 'created_at']


class AgentDecisionSerializer(serializers.ModelSerializer):
    target_title = serializers.SerializerMethodField()
    target_axe = serializers.SerializerMethodField()
    target_titulaire = serializers.SerializerMethodField()

    class Meta:
        model = AgentDecision
        fields = [
            'id', 'agent_name', 'decision_type', 'target_model', 'target_id',
            'reasoning', 'action_taken', 'executed', 'executed_at', 'created_at',
            'target_title', 'target_axe', 'target_titulaire'
        ]
        read_only_fields = ['id', 'created_at']

    def get_target_title(self, obj):
        if obj.target_model == 'Marche':
            from travaux.models import Marche
            try:
                m = Marche.objects.filter(id=obj.target_id).first()
                return m.resume if m else None
            except Exception:
                return None
        return None

    def get_target_axe(self, obj):
        if obj.target_model == 'Marche':
            from travaux.models import Marche
            try:
                m = Marche.objects.filter(id=obj.target_id).select_related('axe').first()
                return str(m.axe.designation) if m and m.axe else None
            except Exception:
                return None
        return None

    def get_target_titulaire(self, obj):
        if obj.target_model == 'Marche':
            from travaux.models import Marche
            try:
                m = Marche.objects.filter(id=obj.target_id).first()
                return m.titulaire if m else None
            except Exception:
                return None
        return None


class QueryRequestSerializer(serializers.Serializer):
    question = serializers.CharField(required=True, help_text="Question à poser à l'agent")
    session_id = serializers.CharField(required=False, allow_blank=True, default='', help_text="Identifiant de session de chat")


class QueryResponseSerializer(serializers.Serializer):
    question = serializers.CharField()
    type = serializers.CharField()
    reponse = serializers.DictField()
    session_id = serializers.CharField(required=False, allow_null=True)
    suggestions = serializers.ListField(child=serializers.CharField(), required=False)
    erreur = serializers.CharField(required=False, allow_null=True)
