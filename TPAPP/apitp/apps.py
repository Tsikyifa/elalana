from django.apps import AppConfig


class ApitpConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "apitp"

    def ready(self):
        import apitp.signals
