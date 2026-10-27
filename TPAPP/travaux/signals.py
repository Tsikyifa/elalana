"""
Signaux pour archiver automatiquement les objets avant suppression
et pour créer des notifications de retard
"""
from django.db.models.signals import pre_delete, post_save
from django.dispatch import receiver


def archive_object(instance, archived_by=None, reason="Suppression"):
    """
    Archive un objet avant sa suppression

    Args:
        instance: L'instance du modèle à archiver
        archived_by: L'utilisateur qui archive
        reason: Raison de l'archivage
    """
    from travaux.models import Archive
    from datetime import datetime, date
    from decimal import Decimal
    import uuid
    import json

    model_name = instance.__class__.__name__

    # Vérifier si le modèle est supporté
    supported_models = ['Marche', 'Avancement', 'OS', 'MediaAvancement']
    if model_name not in supported_models:
        return None

    def serialize_value(value):
        """Convertit une valeur en format JSON sérialisable"""
        if value is None:
            return None
        elif isinstance(value, datetime):
            return value.isoformat()
        elif isinstance(value, date):
            return value.isoformat()
        elif isinstance(value, uuid.UUID):
            return str(value)
        elif isinstance(value, Decimal):
            return float(value)
        elif hasattr(value, '_meta'):  # ForeignKey
            pk = value.pk
            if isinstance(pk, uuid.UUID):
                return str(pk)
            return pk
        elif hasattr(value, '__iter__') and not isinstance(value, (str, bytes)):
            # Pour les listes, tuples, etc.
            return [serialize_item(v) for v in value]
        return value

    def serialize_item(item):
        """Helper pour sérialiser un item dans une liste"""
        if isinstance(item, datetime):
            return item.isoformat()
        elif isinstance(item, date):
            return item.isoformat()
        elif isinstance(item, uuid.UUID):
            return str(item)
        elif isinstance(item, Decimal):
            return float(item)
        return item

    # Sérialiser l'objet en dict
    data = {}
    for field in instance._meta.fields:
        field_name = field.name
        value = getattr(instance, field_name)

        # Gérer les foreign keys et autres types complexes
        data[field_name] = serialize_value(value)

    # Sérialiser en JSON string pour être sûr
    try:
        json_data = json.dumps(data)
    except TypeError as e:
        # Si erreur, forcer la conversion de tous les types non sérialisables
        for key, value in data.items():
            if isinstance(value, uuid.UUID):
                data[key] = str(value)
            elif isinstance(value, datetime):
                data[key] = value.isoformat()
            elif isinstance(value, date):
                data[key] = value.isoformat()
            elif isinstance(value, Decimal):
                data[key] = float(value)
            elif isinstance(value, dict):
                for k, v in value.items():
                    if isinstance(v, uuid.UUID):
                        value[k] = str(v)
                    elif isinstance(v, datetime):
                        value[k] = v.isoformat()
                    elif isinstance(v, date):
                        value[k] = v.isoformat()
                    elif isinstance(v, Decimal):
                        value[k] = float(v)
        json_data = json.dumps(data)

    # Créer l'archive
    archive = Archive.objects.create(
        model_name=model_name,
        model_id=str(instance.pk),
        data=json.loads(json_data),
        archived_by=archived_by,
        reason=reason
    )

    return archive


# Importer les modèles pour les signaux
@receiver(pre_delete)
def archive_on_delete(sender, instance, **kwargs):
    """
    Archive automatiquement les objets supportés avant suppression
    """
    from travaux.models import Marche, Avancement, OS, MediaAvancement

    # Vérifier si le modèle est supporté
    supported_models = [Marche, Avancement, OS, MediaAvancement]
    
    if sender in supported_models:
        model_name = instance.__class__.__name__
        try:
            print(f"[ARCHIVE] Archivage de {model_name} (ID: {instance.pk})")
            archive_object(instance, reason=f"Suppression de {model_name}")
            print(f"[ARCHIVE] Archivage réussi pour {model_name} (ID: {instance.pk})")
        except Exception as e:
            print(f"[ARCHIVE] Erreur lors de l'archivage de {model_name} (ID: {instance.pk}): {e}")
            import traceback
            traceback.print_exc()
            # Ne pas bloquer la suppression si l'archivage échoue
            pass


@receiver(post_save, sender='travaux.Avancement')
def notify_marche_en_retard(sender, instance, created, **kwargs):
    """
    Crée une notification quand un marché passe en retard
    """
    from travaux.models import Notification, Marche
    from django.contrib.auth import get_user_model
    from django.contrib.auth.models import Group

    # Vérifier si l'avancement indique un retard
    if not instance.est_en_retard:
        return

    # Récupérer le marché
    try:
        marche = instance.marche
    except:
        return

    # Récupérer les utilisateurs à notifier (admin et chef de projet)
    User = get_user_model()
    admin_group = Group.objects.filter(name='admin').first()
    chef_projet_group = Group.objects.filter(name='chef_de_projet').first()

    users_to_notify = set()

    # Ajouter les admins
    if admin_group:
        users_to_notify.update(admin_group.user_set.all())

    # Ajouter le chef de projet assigné au marché
    if marche.chef_de_projet:
        users_to_notify.add(marche.chef_de_projet)

    # Vérifier si une notification de retard existe déjà pour ce marché
    existing_notif = Notification.objects.filter(
        type='marche_en_retard',
        related_model='Marche',
        related_id=str(marche.id),
        is_read=False
    ).exists()

    if existing_notif:
        return  # Ne pas créer de doublon

    # Créer la notification pour chaque utilisateur
    for user in users_to_notify:
        Notification.objects.create(
            user=user,
            type='marche_en_retard',
            title=f'Marché en retard : {marche.resume or marche.num_marche}',
            message=f'Le marché "{marche.resume or marche.num_marche}" est en retard. '
                    f'Temps consommé : {instance.avancement_temporel}%, '
                    f'Avancement physique : {instance.avancement_physique}%.',
            related_model='Marche',
            related_id=str(marche.id),
        )
