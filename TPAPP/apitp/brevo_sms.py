"""
Service d'envoi de SMS via Brevo API
"""
import logging
from django.conf import settings

logger = logging.getLogger(__name__)

try:
    from sib_api_v3_sdk import Configuration, ApiClient, TransactionalSMSApi, SendTransacSms
    from sib_api_v3_sdk.rest import ApiException
    BREVO_SMS_AVAILABLE = True
except ImportError as e:
    logger.warning(f"Brevo SDK non installé pour SMS: {e}")
    BREVO_SMS_AVAILABLE = False


def detect_operator(phone_number):
    """
    Détecte l'opérateur malgache en fonction du préfixe du numéro

    Args:
        phone_number: Numéro de téléphone (format international, ex: +26134000000)

    Returns:
        str: 'orange', 'telma', 'airtel', ou 'unknown'
    """
    # Extraire les 2 premiers chiffres après +261
    # Format: +26134... -> 34, +26137... -> 37
    if phone_number.startswith('+261'):
        prefix = phone_number[4:6]  # Les 2 chiffres après +261
    else:
        return 'unknown'

    # Préfixes par opérateur à Madagascar (sans le 0)
    orange_prefixes = ['32', '37']
    telma_prefixes = ['34', '38']
    airtel_prefixes = ['33', '39']

    if prefix in orange_prefixes:
        return 'orange'
    elif prefix in telma_prefixes:
        return 'telma'
    elif prefix in airtel_prefixes:
        return 'airtel'
    else:
        return 'unknown'


def send_sms_via_email(phone_number, message):
    """
    Envoie un SMS via Email-to-SMS (gratuit pour Orange et Telma)

    Args:
        phone_number: Numéro de téléphone (format international, ex: +26134000000)
        message: Contenu du message

    Returns:
        bool: True si succès, False sinon
    """
    from django.core.mail import send_mail
    from django.conf import settings

    # Détecter l'opérateur
    operator = detect_operator(phone_number)

    # Mapping opérateur -> email-to-SMS
    operator_emails = {
        'orange': '@orange.fr',
        'telma': '@telma.mg',
    }

    if operator not in operator_emails:
        logger.warning(f"Opérateur {operator} non supporté pour Email-to-SMS (seulement Orange et Telma)")
        return False

    # Formater l'email du destinataire
    # Extraire les chiffres après +261 et ajouter 0 devant
    if phone_number.startswith('+261'):
        local_number = '0' + phone_number[4:]
    else:
        local_number = phone_number
    recipient_email = f"{local_number}{operator_emails[operator]}"

    # Limiter le message à 160 caractères
    if len(message) > 160:
        message = message[:157] + '...'

    try:
        send_mail(
            subject='Notification',  # Sujet requis par Brevo
            message=message,
            from_email=getattr(settings, 'DEFAULT_FROM_EMAIL', 'noreply@elalana.mg'),
            recipient_list=[recipient_email],
            fail_silently=False,
        )
        logger.info(f"Email-to-SMS envoyé à {recipient_email} ({operator})")
        return True
    except Exception as e:
        logger.error(f"Erreur lors de l'envoi Email-to-SMS: {e}")
        return False


def send_sms(phone_number, message):
    """
    Envoie un SMS via l'API Brevo directe (nécessite des crédits payants)

    Args:
        phone_number: Numéro de téléphone (format international, ex: +26134000000)
        message: Contenu du message

    Returns:
        bool: True si succès, False sinon
    """
    if not BREVO_SMS_AVAILABLE:
        logger.warning("Brevo SDK non disponible, fallback vers email-to-SMS")
        return send_sms_via_email(phone_number, message)

    try:
        api_key = getattr(settings, 'BREVO_API_KEY', None)
        if not api_key:
            logger.warning("BREVO_API_KEY non configuré, fallback vers email-to-SMS")
            return send_sms_via_email(phone_number, message)

        configuration = Configuration()
        configuration.api_key['api-key'] = api_key
        api_instance = TransactionalSMSApi(ApiClient(configuration))

        sms = SendTransacSms(
            sender='ELALANA',
            recipient=phone_number,
            content=message,
        )

        result = api_instance.send_transac_sms(sms)
        logger.info(f"SMS envoyé via Brevo API à {phone_number}")
        return True

    except ApiException as e:
        if 'No sms related addons' in str(e) or 'No sms related addons are found' in str(e):
            logger.warning("Brevo: Pas de crédits SMS, fallback vers email-to-SMS")
            return send_sms_via_email(phone_number, message)
        else:
            logger.error(f"Erreur Brevo API: {e}")
            return False
    except Exception as e:
        logger.error(f"Erreur inattendue: {e}")
        return False
