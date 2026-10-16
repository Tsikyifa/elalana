"""
Backend email personnalisé pour Brevo (Sendinblue) utilisant l'API HTTP
Ceci contourne les restrictions firewall qui bloquent SMTP
"""
from django.core.mail.backends.base import BaseEmailBackend
from django.conf import settings
import logging

logger = logging.getLogger(__name__)

BREVO_AVAILABLE = False
try:
    from sib_api_v3_sdk import Configuration, ApiClient, TransactionalEmailsApi, SendSmtpEmail
    from sib_api_v3_sdk.rest import ApiException
    BREVO_AVAILABLE = True
except ImportError as e:
    logger.warning(f"Brevo SDK non installé: {e}")
except Exception as e:
    logger.warning(f"Erreur lors de l'import Brevo: {e}")


class BrevoAPIBackend(BaseEmailBackend):
    """
    Backend email Django utilisant l'API Brevo HTTP
    """

    def __init__(self, fail_silently=False, **kwargs):
        super().__init__(fail_silently=fail_silently, **kwargs)
        self.api_key = getattr(settings, 'BREVO_API_KEY', '')

    def send_messages(self, email_messages):
        """
        Envoie les emails via l'API Brevo
        """
        if not BREVO_AVAILABLE:
            logger.error("Brevo SDK non installé")
            return 0

        if not self.api_key:
            logger.error("BREVO_API_KEY non définie dans settings")
            return 0

        sent_count = 0
        for email_message in email_messages:
            try:
                self._send_message(email_message)
                sent_count += 1
            except Exception as e:
                logger.error(f"Erreur lors de l'envoi via Brevo: {e}")
                if not self.fail_silently:
                    raise

        return sent_count

    def _send_message(self, email_message):
        """
        Envoie un email individuel via l'API Brevo
        """
        configuration = Configuration()
        configuration.api_key['api-key'] = self.api_key

        api_instance = TransactionalEmailsApi(ApiClient(configuration))

        # Extraire le contenu HTML et texte
        html_content = None
        text_content = None

        # Django stocke les alternatives comme des tuples (content, mimetype)
        if email_message.alternatives:
            for content, mimetype in email_message.alternatives:
                if mimetype == 'text/html':
                    html_content = content
                elif mimetype == 'text/plain':
                    text_content = content

        # Si pas d'alternatives, utiliser le body principal
        if not html_content and not text_content:
            if email_message.content_subtype == 'html':
                html_content = email_message.body
            else:
                text_content = email_message.body

        # Si toujours pas de texte, utiliser le HTML comme fallback
        if not text_content and html_content:
            text_content = html_content

        # Créer l'email
        send_smtp_email = SendSmtpEmail(
            sender={"email": email_message.from_email},
            to=[{"email": to_addr} for to_addr in email_message.to],
            subject=email_message.subject,
            text_content=text_content,
            html_content=html_content,
        )

        # Envoyer
        try:
            api_instance.send_transac_email(send_smtp_email)
        except ApiException as e:
            logger.error(f"Brevo API error: {e}")
            raise Exception(f"Brevo API error: {e}")
