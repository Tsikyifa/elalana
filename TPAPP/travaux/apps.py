from django.apps import AppConfig


class TravauxConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "travaux"

    def ready(self):
        """
        Importe les signaux lors du démarrage de l'application
        """
        import travaux.signals
