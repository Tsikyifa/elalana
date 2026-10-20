from rest_framework import serializers
from .models import Marche, Avancement, Axe, Archive

class AvancementMiniSerializer(serializers.ModelSerializer):
    avancement_temporel = serializers.ReadOnlyField() # La @property du modèle

    class Meta:
        model = Avancement
        fields = ['avancement_physique', 'avancement_financier', 'avancement_temporel']

class MarcheListSerializer(serializers.ModelSerializer):
    axe_designation = serializers.CharField(source='axe.designation', read_only=True)
    dernier_etat = serializers.SerializerMethodField()
    region = serializers.ReadOnlyField()

    class Meta:
        model = Marche
        fields = ['id', 'axe_designation', 'resume', 'financement', 'dernier_etat', 'region']

    def get_dernier_etat(self, obj):
        # Utiliser l'avancement précalculé si disponible (évite le N+1)
        # Sinon, retourner à la méthode originale pour la compatibilité
        if hasattr(obj, 'dernier_avancement') and obj.dernier_avancement:
            last_av = obj.dernier_avancement[0] if isinstance(obj.dernier_avancement, list) else obj.dernier_avancement
            return AvancementMiniSerializer(last_av).data

        # Récupère le dernier avancement grâce à l'ordering=['-date_avancement']
        # S'assurer d'utiliser explicitement le dernier relevé par date
        last_av = obj.avancements.order_by('-date_avancement').first()
        if last_av:
            return AvancementMiniSerializer(last_av).data
        return {"avancement_physique": 0, "avancement_financier": 0, "avancement_temporel": 0}


class ArchiveSerializer(serializers.ModelSerializer):
    """
    Serializer pour le modèle Archive
    """
    archived_by_username = serializers.CharField(source='archived_by.username', read_only=True)
    restored_by_username = serializers.CharField(source='restored_by.username', read_only=True, allow_null=True)

    class Meta:
        model = Archive
        fields = [
            'id',
            'model_name',
            'model_id',
            'data',
            'archived_at',
            'archived_by',
            'archived_by_username',
            'reason',
            'restored',
            'restored_at',
            'restored_by',
            'restored_by_username',
        ]
        read_only_fields = ['archived_at', 'restored_at']
