from django.contrib import admin
from .models import AgentLog, AgentDecision


@admin.register(AgentLog)
class AgentLogAdmin(admin.ModelAdmin):
    list_display = ['agent_name', 'action', 'created_at', 'success']
    list_filter = ['agent_name', 'success', 'created_at']
    search_fields = ['agent_name', 'action', 'details']
    readonly_fields = ['created_at']


@admin.register(AgentDecision)
class AgentDecisionAdmin(admin.ModelAdmin):
    list_display = ['agent_name', 'decision_type', 'target_id', 'created_at', 'executed']
    list_filter = ['agent_name', 'decision_type', 'executed', 'created_at']
    search_fields = ['agent_name', 'decision_type', 'reasoning']
    readonly_fields = ['created_at']
