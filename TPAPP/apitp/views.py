from django.conf import settings
from django.contrib.auth import get_user_model, login, logout
from django.contrib.auth.models import Group, User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError

User = get_user_model()
from django.shortcuts import get_object_or_404, render
from django.utils import timezone
from django.utils.decorators import method_decorator
from django.views.decorators.cache import never_cache
from django.views.decorators.csrf import csrf_exempt
from django.db.models import Prefetch

# Create your views here.
# views.py

import logging
import secrets
import io
import csv
from django.core.mail import send_mail

from .models import (
    Intervenant,
    Doleance,
    EtapePromesse,
    EtapeTraitement,
    PasswordResetCode,
)
from .serializers import *

logger = logging.getLogger(__name__)
from travaux.models import (
    Localisation, Axe, Bac, Marche, PKMarche, Avancement, MediaAvancement, OS,
    TravauxGlisse, ConventionProgramme, MessageMarche, Notification, Annuaire
)
from django.db.models import Sum, Count, Q, Avg
from django.http import JsonResponse

from rest_framework.views import APIView
from rest_framework import viewsets, parsers, permissions, mixins
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.decorators import action
from rest_framework.authtoken.models import Token
from rest_framework.response import Response
from rest_framework.exceptions import AuthenticationFailed, NotFound, PermissionDenied
from rest_framework.throttling import ScopedRateThrottle
from shapely.geometry import mapping

from .geo_utils import (
    designation_to_geojson_path,
    designation_to_ref,
    extract_segment_between_pk,
    load_route_pieces,
    reproject_to_wgs84,
)
from travaux.mixins import (
    ROLE_ALIASES,
    filter_queryset_for_user,
    user_can_access_marche,
    is_admin_like_user,
    is_project_manager_user,
    is_visitor_user,
)

ACTIVE_ROLES = ['admin', 'chef_de_projet', 'drtp', 'visiteur']

# --- NOMS DE COOKIES (renommés pour ignorer les fantômes) ---
ACCESS_COOKIE_NAME = 'access_v3'


def _get_dashboard_period(request):
    return (request.query_params.get('periode') or 'annee').strip().lower()


def _matches_dashboard_period(date_value, periode: str):
    if periode == 'tout' or date_value is None:
        return True

    today = timezone.now().date()

    if periode == 'mois':
        return date_value.year == today.year and date_value.month == today.month

    if periode == 'trimestre':
        current_quarter_start_month = ((today.month - 1) // 3) * 3 + 1
        return (
            date_value.year == today.year and
            current_quarter_start_month <= date_value.month <= today.month
        )

    if periode == 'annee':
        return date_value.year == today.year

    return True


def _get_dashboard_reference_date(marche):
    reference = getattr(marche, 'date_demarrage_effective', None) or getattr(marche, 'os_com', None) or getattr(marche, 'date_fin_actualisee', None)
    if reference is None:
        return None
    if isinstance(reference, str):
        try:
            from datetime import datetime
            return datetime.fromisoformat(reference).date()
        except ValueError:
            return None
    return reference


def canonicalize_role_name(role_name):
    if role_name is None:
        return None

    normalized = str(role_name).strip().lower().replace(' ', '_')
    for canonical_name, aliases in ROLE_ALIASES.items():
        if normalized == canonical_name or normalized in aliases:
            return canonical_name
    return normalized if normalized in ACTIVE_ROLES else None


def create_notification_for_user(user, *, notification_type, title, message, related_model=None, related_id=None):
    if user is None or not getattr(user, 'is_authenticated', False):
        return None

    notification = Notification.objects.create(
        user=user,
        type=notification_type,
        title=title,
        message=message,
        related_model=related_model,
        related_id=str(related_id) if related_id is not None else None,
    )

    # Envoyer un SMS pour les notifications importantes si l'utilisateur a un numéro
    try:
        from apitp.brevo_sms import send_sms
        from apitp.models import UserProfile

        # Notifications importantes qui méritent un SMS
        important_notifications = [
            'marche_assigne',
            'nouvelle_inscription',
            'avancement_nouveau',
            'message_nouveau',
        ]

        if notification_type in important_notifications:
            profile = getattr(user, 'profile', None)
            if profile and profile.phone_number:
                # Raccourcir le message pour SMS (max 160 caractères)
                sms_message = f"[e-Lalana] {title}: {message[:100]}"
                send_sms(profile.phone_number, sms_message)
    except Exception as e:
        logger.warning(f"Échec de l'envoi de SMS de notification: {e}")
        # Ne pas bloquer si le SMS échoue

    return notification


def get_market_notification_recipients(marche, source_user=None):
    recipients = set()

    pm_user = getattr(getattr(marche, 'axe', None), 'attache_suivi', None) if marche else None
    if pm_user is not None and (source_user is None or pm_user.pk != source_user.pk):
        recipients.add(pm_user)

    for user in get_user_model().objects.filter(is_active=True):
        if source_user is not None and user.pk == source_user.pk:
            continue
        if pm_user is not None and user.pk == pm_user.pk:
            continue
        if is_admin_like_user(user) or is_visitor_user(user):
            recipients.add(user)

    return sorted(recipients, key=lambda user: user.pk)


def get_auth_cookie_config(host: str | None = None, is_production: bool | None = None):
    configured_domain = (
        getattr(settings, 'AUTH_COOKIE_DOMAIN', None)
        or getattr(settings, 'SESSION_COOKIE_DOMAIN', None)
        or getattr(settings, 'CSRF_COOKIE_DOMAIN', None)
    )
    configured_path = (
        getattr(settings, 'AUTH_COOKIE_PATH', None)
        or getattr(settings, 'SESSION_COOKIE_PATH', None)
        or '/'
    )
    configured_secure = (
        getattr(settings, 'AUTH_COOKIE_SECURE', None)
        is not None and getattr(settings, 'AUTH_COOKIE_SECURE')
    ) or getattr(settings, 'SESSION_COOKIE_SECURE', False)
    configured_samesite = (
        getattr(settings, 'AUTH_COOKIE_SAMESITE', None)
        or getattr(settings, 'SESSION_COOKIE_SAMESITE', 'Lax')
    )

    host = (host or '').lower()
    production = is_production if is_production is not None else ('elalana.mg' in host or host.endswith('.mg'))

    if configured_domain:
        return {
            'domain': configured_domain,
            'path': configured_path,
            'secure': configured_secure,
            'samesite': configured_samesite,
        }

    if production and (host.endswith('.elalana.mg') or host in {'elalana.mg', 'www.elalana.mg', 'back.elalana.mg', 'dev.elalana.mg'}):
        return {
            'domain': '.elalana.mg',
            'path': '/',
            'secure': True,
            'samesite': 'None',
        }

    return {
        'domain': None,
        'path': '/',
        'secure': False,
        'samesite': 'Lax',
    }


def _purge_cookies_via_set_cookie(response, cookie_config):
    """Expire chaque cookie UNE fois, avec les mêmes attributs que lors de la pose."""
    cookie_names = (
        ACCESS_COOKIE_NAME,
        settings.SESSION_COOKIE_NAME,
        'csrftoken',
        'access',
        'access_v2',
        'sessionid',
    )
    seen = set()
    for cookie_name in cookie_names:
        if cookie_name in seen:
            continue
        seen.add(cookie_name)
        response.set_cookie(
            key=cookie_name,
            value='',
            max_age=0,
            expires='Thu, 01 Jan 1970 00:00:00 GMT',
            path=cookie_config.get('path', '/'),
            domain=cookie_config.get('domain'),
            secure=cookie_config.get('secure', False),
            httponly=True,
            samesite=cookie_config.get('samesite', 'Lax'),
        )


@method_decorator(csrf_exempt, name='dispatch')
class CustomAuthToken(ObtainAuthToken):
    authentication_classes = []
    permission_classes = [permissions.AllowAny]
    # V-01: Throttling spécifique pour le login (5/min défini dans settings) + django-axes
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'login'

    def post(self, request, *args, **kwargs):
        identifier = str(request.data.get('username') or request.data.get('email') or '').strip()
        password = str(request.data.get('password') or '')

        # V-04: Dummy hash pour éviter l'énumération par timing
        # Hasher un mot de passe dummy même si l'utilisateur n'existe pas
        from django.contrib.auth.hashers import make_password
        User = get_user_model()
        user_candidate = User.objects.filter(username__iexact=identifier).first() if identifier else None
        if not user_candidate and identifier:
            email_matches = list(User.objects.filter(email__iexact=identifier).order_by('-is_active', 'id'))
            for candidate in email_matches:
                if candidate.check_password(password):
                    user_candidate = candidate
                    break
            if not user_candidate and email_matches:
                user_candidate = email_matches[0]

        if not user_candidate:
            # L'utilisateur n'existe pas : on hash un dummy password pour éviter le timing attack
            make_password('dummy_password_for_timing_protection')

        # Vérifier si l'utilisateur existe mais est encore inactif (en attente de confirmation admin)
        if user_candidate and user_candidate.check_password(password):
            if not user_candidate.is_active:
                return JsonResponse({
                    "detail": "Votre compte a bien été créé mais il est en attente de validation par l'administrateur."
                }, status=403)

        resolved_username = user_candidate.username if user_candidate else identifier
        serializer = self.serializer_class(
            data={'username': resolved_username, 'password': password},
            context={'request': request},
        )
        if not serializer.is_valid():
            return Response({
                "detail": "Identifiant, adresse email ou mot de passe incorrect."
            }, status=400)
        user = serializer.validated_data['user']

        if not getattr(user, 'is_active', False):
            return JsonResponse({
                "detail": "Votre compte a bien été créé mais il est en attente de validation par l'administrateur."
            }, status=403)

        # Nettoyage de la session précédente
        try:
            request.session.flush()
        except Exception:
            pass

        Token.objects.filter(user=user).delete()
        token = Token.objects.create(user=user)

        cookie_config = get_auth_cookie_config(
            request.get_host(),
            is_production=not settings.DEBUG,
        )

        login(request, user)
        request.session.cycle_key()

        response = JsonResponse({
            "message": "Login réussi",
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "is_staff": user.is_staff,
                "is_superuser": user.is_superuser,
            },
        })

        # Purge des anciens cookies (sauf ceux qu'on repose juste après)
        _purge_cookies_via_set_cookie(response, cookie_config)

        # Le cookie de session est posé par SessionMiddleware (settings.SESSION_COOKIE_NAME)
        response.set_cookie(
            key=ACCESS_COOKIE_NAME,
            value=token.key,
            httponly=True,
            secure=cookie_config['secure'],
            samesite=cookie_config['samesite'],
            domain=cookie_config['domain'],
            path=cookie_config['path'],
            max_age=60 * 60 * 24 * 7,
        )
        return response

@method_decorator(csrf_exempt, name='dispatch')
class LogoutView(APIView):
    authentication_classes = []
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        from django.contrib.sessions.models import Session
        from django.utils import timezone as dj_timezone
        from django.contrib.auth import get_user_model as get_user_model_fn

        user_to_logout = None
        if hasattr(request, 'user') and request.user.is_authenticated:
            user_to_logout = request.user
        elif request.session.get('_auth_user_id'):
            try:
                user_to_logout = get_user_model_fn().objects.get(
                    pk=request.session.get('_auth_user_id')
                )
            except get_user_model_fn().DoesNotExist:
                pass

        if user_to_logout is None:
            for cookie_name in (ACCESS_COOKIE_NAME, 'access_v2', 'access'):
                tok = request.COOKIES.get(cookie_name)
                if tok:
                    try:
                        t = Token.objects.get(key=tok)
                        user_to_logout = t.user
                        break
                    except Token.DoesNotExist:
                        pass

        if user_to_logout is not None:
            now = dj_timezone.now()
            for session in Session.objects.filter(expire_date__gte=now):
                try:
                    data = session.get_decoded()
                    if str(data.get('_auth_user_id')) == str(user_to_logout.pk):
                        session.delete()
                except Exception:
                    pass
            Token.objects.filter(user=user_to_logout).delete()

        for cookie_name in (ACCESS_COOKIE_NAME, 'access_v2', 'access'):
            tok = request.COOKIES.get(cookie_name)
            if tok:
                try:
                    t = Token.objects.get(key=tok)
                    Token.objects.filter(user=t.user).delete()
                except Token.DoesNotExist:
                    pass

        try:
            request.session.flush()
        except Exception:
            pass
        try:
            logout(request)
        except Exception:
            pass

        cookie_config = get_auth_cookie_config(
            request.get_host(),
            is_production=not settings.DEBUG,
        )
        response = Response({"message": "logout"})

        # Expire authoritative cookies using cookie_config
        try:
            response.set_cookie(
                key=settings.SESSION_COOKIE_NAME,
                value='',
                max_age=0,
                expires='Thu, 01 Jan 1970 00:00:00 GMT',
                path=cookie_config.get('path', '/'),
                domain=cookie_config.get('domain', None),
                secure=cookie_config.get('secure', False),
                httponly=True,
                samesite=cookie_config.get('samesite', 'Lax'),
            )
        except Exception:
            pass

        _purge_cookies_via_set_cookie(response, cookie_config)

        return response


@method_decorator(csrf_exempt, name='dispatch')
class RegisterUserView(APIView):
    authentication_classes = []
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username = str(request.data.get('username') or '').strip()
        password = str(request.data.get('password') or '')
        email = str(request.data.get('email') or '').strip()
        first_name = str(request.data.get('first_name') or '').strip()
        last_name = str(request.data.get('last_name') or '').strip()
        phone_number = str(request.data.get('phone_number') or '').strip()
        requested_role = str(request.data.get('role') or 'visiteur').strip()

        if not username:
            return Response({'detail': "Le nom d'utilisateur est obligatoire."}, status=400)

        if not phone_number:
            return Response({'detail': "Le numéro de téléphone est obligatoire."}, status=400)

        # Validation du format du numéro de téléphone
        import re
        phone_regex = r'^\+[0-9]{10,15}$'
        if not re.match(phone_regex, phone_number):
            return Response({'detail': "Le numéro de téléphone doit être au format international (ex: +26134000000)."}, status=400)

        if not password:
            return Response({'detail': "Le mot de passe est obligatoire."}, status=400)

        try:
            validate_password(password)
        except DjangoValidationError as exc:
            return Response({'detail': " ".join(exc.messages)}, status=400)

        User = get_user_model()
        if User.objects.filter(username__iexact=username).exists():
            return Response({'detail': "Ce nom d'utilisateur est déjà utilisé."}, status=400)

        if email and User.objects.filter(email__iexact=email).exists():
            return Response({'detail': "Cette adresse email est déjà associée à un compte."}, status=400)

        user = User.objects.create_user(
            username=username,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name,
            is_active=False,  # En attente de validation par l'administrateur
        )

        # Enregistrer le numéro de téléphone
        from .models import UserProfile
        UserProfile.objects.update_or_create(
            user=user,
            defaults={'phone_number': phone_number}
        )

        allowed_registration_roles = {'visiteur', 'chef_de_projet', 'drtp'}
        canonical_role = canonicalize_role_name(requested_role)
        if canonical_role not in allowed_registration_roles:
            canonical_role = 'visiteur'
        group, _ = Group.objects.get_or_create(name=canonical_role)
        user.groups.add(group)

        # Création d'une notification pour les administrateurs
        for admin_user in User.objects.filter(is_active=True):
            if admin_user.is_superuser or is_admin_like_user(admin_user):
                create_notification_for_user(
                    admin_user,
                    notification_type='nouvelle_inscription',
                    title='Nouvelle inscription en attente',
                    message=f"L'utilisateur {user.username} s'est inscrit et attend votre validation.",
                    related_model='User',
                    related_id=str(user.id),
                )

        return Response({
            'success': True,
            'message': "Votre compte a bien été créé ! Il sera activé dès confirmation par l'administrateur.",
            'user': {
                'id': user.id,
                'username': user.username,
                'is_active': user.is_active,
            }
        }, status=201)


@method_decorator(never_cache, name='dispatch')
class RequestPasswordResetView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'password_reset'

    def post(self, request):
        email_or_username = (request.data.get('email') or request.data.get('username') or '').strip()
        if not email_or_username:
            return Response({'detail': "Veuillez renseigner votre adresse email ou votre nom d'utilisateur."}, status=400)

        user = User.objects.filter(Q(email__iexact=email_or_username) | Q(username__iexact=email_or_username)).first()

        code = None
        if user and user.email:
            # Invalider les anciens codes non utilisés pour cet utilisateur
            PasswordResetCode.objects.filter(user=user, is_used=False).update(is_used=True)

            code = f"{secrets.randbelow(900000) + 100000}"
            PasswordResetCode.objects.create(user=user, code=code)

            subject = "Code de réinitialisation de mot de passe - e-Lalana"

            # Version texte brut (fallback)
            message = (
                f"Bonjour {user.first_name or user.username},\n\n"
                f"Vous avez demandé la réinitialisation de votre mot de passe pour votre compte e-Lalana.\n\n"
                f"Voici votre code de vérification à 6 chiffres :\n\n"
                f"    {code}\n\n"
                f"Ce code est valable pendant 15 minutes.\n"
                f"Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet email en toute sécurité.\n\n"
                f"Ministère des Travaux Publics • République de Madagascar\n"
            )

            # Rendu visuel d'un carré par chiffre pour Gmail
            boxes_html = "".join([
                f'<td style="width: 44px; height: 54px; text-align: center; vertical-align: middle; background-color: #f0f7ff; border: 2px solid #2563eb; border-radius: 10px; font-size: 28px; font-weight: 800; color: #1e40af; font-family: Consolas, \'Lucida Console\', Monaco, monospace, sans-serif;">{digit}</td>'
                + ('<td style="width: 8px;"></td>' if idx < 5 else '')
                for idx, digit in enumerate(code)
            ])

            # Version HTML professionnelle compatible Gmail
            html_message = f"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Code de réinitialisation</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f1f5f9; padding: 32px 12px;">
    <tr>
      <td align="center">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 520px; background-color: #ffffff; border-radius: 18px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.06);">
          <!-- En-tête officiel -->
          <tr>
            <td style="background: #0b1320; padding: 32px 24px 28px; text-align: center;">
              <div style="display: inline-block; padding: 5px 14px; background: rgba(37, 99, 235, 0.2); border: 1px solid rgba(59, 130, 246, 0.4); border-radius: 20px; font-size: 11px; font-weight: 700; color: #93c5fd; letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 12px;">
                Portail e-Lalana • Sécurité
              </div>
              <h1 style="margin: 0 0 8px; font-size: 22px; font-weight: 800; color: #ffffff; letter-spacing: -0.02em;">
                Réinitialisation de mot de passe
              </h1>
              <p style="margin: 0; font-size: 13.5px; color: #94a3b8; line-height: 1.4;">
                Code de vérification temporaire pour votre compte
              </p>
            </td>
          </tr>

          <!-- Corps du message -->
          <tr>
            <td style="padding: 28px 26px 20px;">
              <p style="margin: 0 0 14px; font-size: 15px; color: #1e293b; line-height: 1.5;">
                Bonjour <strong style="color: #0f172a;">{user.first_name or user.username}</strong>,
              </p>
              <p style="margin: 0 0 20px; font-size: 14px; color: #475569; line-height: 1.55;">
                Vous avez demandé la réinitialisation de votre mot de passe pour accéder à la plateforme <strong>e-Lalana</strong>. Voici votre code de validation à 6 chiffres :
              </p>

              <!-- Carrés contenant chaque chiffre du code -->
              <table align="center" border="0" cellpadding="0" cellspacing="0" style="margin: 24px auto;">
                <tr>
                  {boxes_html}
                </tr>
              </table>

              <!-- Avertissement de sécurité et validité -->
              <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; margin: 24px 0 10px;">
                <tr>
                  <td style="padding: 14px 16px;">
                    <p style="margin: 0 0 6px; font-size: 13px; font-weight: 700; color: #0f172a;">
                      ⏱️ Ce code expire dans 15 minutes
                    </p>
                    <p style="margin: 0; font-size: 12.5px; color: #64748b; line-height: 1.45;">
                      Ne partagez jamais ce code avec un tiers. Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet email en toute sérénité : votre mot de passe actuel reste actif et inchangé.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Pied de page officiel -->
          <tr>
            <td style="background-color: #f8fafc; border-top: 1px solid #edf2f7; padding: 20px 24px; text-align: center;">
              <p style="margin: 0 0 4px; font-size: 12px; font-weight: 700; color: #334155;">
                Ministère des Travaux Publics • République de Madagascar
              </p>
              <p style="margin: 0; font-size: 11px; color: #94a3b8;">
                Ceci est un message automatique, merci de ne pas y répondre directement.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>"""

            try:
                send_mail(
                    subject=subject,
                    message=message,
                    from_email=getattr(settings, 'DEFAULT_FROM_EMAIL', 'e-Lalana <no-reply@elalana.mg>'),
                    recipient_list=[user.email],
                    html_message=html_message,
                    fail_silently=False,
                )
            except Exception as e:
                logger.error("Échec de l'envoi d'email de réinitialisation: %s", e)
                return Response({
                    'detail': f"Erreur lors de l'envoi de l'email: {str(e)}",
                    'error_type': 'email_send_failed'
                }, status=500)

        response_data = {
            'success': True,
            'message': "Si un compte est associé à ces informations, un code de vérification à 6 chiffres a été envoyé par email.",
        }

        return Response(response_data, status=200)


@method_decorator(never_cache, name='dispatch')
class VerifyPasswordResetCodeView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'password_reset_verify'

    def post(self, request):
        email_or_username = (request.data.get('email') or request.data.get('username') or '').strip()
        code = str(request.data.get('code') or '').strip()

        if not email_or_username or not code:
            return Response({'detail': "L'identifiant/email et le code à 6 chiffres sont requis."}, status=400)

        user = User.objects.filter(Q(email__iexact=email_or_username) | Q(username__iexact=email_or_username)).first()
        reset_record = (
            PasswordResetCode.objects.filter(user=user, code=code, is_used=False).order_by('-created_at').first()
            if user else None
        )
        if not user or not reset_record or not reset_record.is_valid():
            return Response({'detail': "Le code de vérification est invalide ou a expiré (validité : 15 minutes)."}, status=400)

        return Response({
            'success': True,
            'message': "Code validé avec succès.",
        }, status=200)


@method_decorator(never_cache, name='dispatch')
class ConfirmPasswordResetView(APIView):
    permission_classes = [permissions.AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'password_reset_verify'

    def post(self, request):
        email_or_username = (request.data.get('email') or request.data.get('username') or '').strip()
        code = str(request.data.get('code') or '').strip()
        new_password = str(request.data.get('new_password') or '').strip()

        if not email_or_username or not code or not new_password:
            return Response({'detail': "L'identifiant/email, le code à 6 chiffres et le nouveau mot de passe sont requis."}, status=400)

        user = User.objects.filter(Q(email__iexact=email_or_username) | Q(username__iexact=email_or_username)).first()
        reset_record = (
            PasswordResetCode.objects.filter(user=user, code=code, is_used=False).order_by('-created_at').first()
            if user else None
        )
        if not user or not reset_record or not reset_record.is_valid():
            return Response({'detail': "Le code de vérification est invalide ou a expiré (validité : 15 minutes)."}, status=400)

        try:
            validate_password(new_password, user=user)
        except DjangoValidationError as exc:
            return Response({'detail': " ".join(exc.messages)}, status=400)

        user.set_password(new_password)
        user.save()

        reset_record.is_used = True
        reset_record.save()

        return Response({
            'success': True,
            'message': "Votre mot de passe a été modifié avec succès. Vous pouvez maintenant vous connecter.",
        }, status=200)


@method_decorator(never_cache, name='dispatch')
class CurrentUserView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        response = Response()
        response['Cache-Control'] = 'no-cache, no-store, must-revalidate, private'
        response['Pragma'] = 'no-cache'
        response['Expires'] = '0'
        response['Vary'] = 'Cookie'

        user = request.user
        roles = []
        for role_name in user.groups.values_list('name', flat=True).order_by('name'):
            canonical = canonicalize_role_name(role_name)
            if canonical is not None and canonical not in roles:
                roles.append(canonical)

        profile = getattr(user, 'profile', None)
        profile_image = None
        if profile is not None and getattr(profile, 'profile_image', None):
            profile_image = profile.profile_image.url

        response.data = {
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'is_staff': user.is_staff,
                'is_superuser': user.is_superuser,
                'is_project_manager': is_project_manager_user(user),
                'is_active': user.is_active,
                'roles': roles,
                'profile_image': profile_image,
            },
            'can_manage_users': user.is_superuser or is_admin_like_user(user),
        }

        return response


@method_decorator(never_cache, name='dispatch')
class NotificationViewSet(mixins.DestroyModelMixin, viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = NotificationSerializer
    pagination_class = None

    def get_queryset(self):
        queryset = Notification.objects.filter(user=self.request.user).order_by('-created_at')
        after = self.request.query_params.get('after')
        if after:
            from django.utils.dateparse import parse_datetime
            after_dt = parse_datetime(after)
            if after_dt is not None:
                queryset = queryset.filter(created_at__gt=after_dt)
        return queryset

    def perform_destroy(self, instance):
        if instance.user != self.request.user:
            raise PermissionDenied("Vous ne pouvez supprimer que vos propres notifications.")
        instance.delete()

    @action(detail=False, methods=['delete', 'post'], url_path='clear-all')
    def clear_all(self, request):
        queryset = self.get_queryset()
        count = queryset.count()
        queryset.delete()
        return Response({'success': True, 'count': count})

    @action(detail=False, methods=['get'], url_path='unread-count')
    def unread_count(self, request):
        count = self.get_queryset().filter(is_read=False).count()
        return Response({'count': count})

    @action(detail=False, methods=['post'], url_path='mark-read')
    def mark_read(self, request):
        notification_id = request.data.get('id')
        if notification_id is not None:
            notifications = self.get_queryset().filter(id=notification_id)
        else:
            notifications = self.get_queryset().filter(is_read=False)

        count = notifications.count()
        notifications.update(is_read=True, read_at=timezone.now())
        return Response({'success': True, 'count': count})


@method_decorator(never_cache, name='dispatch')
class UserManagementView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser]

    def get(self, request):
        if not (request.user.is_superuser or is_admin_like_user(request.user)):
            raise PermissionDenied('Accès réservé au superutilisateur ou à l’admin.')

        users = get_user_model().objects.prefetch_related('groups').order_by('username')
        roles = [
            {'id': index, 'name': role_name}
            for index, role_name in enumerate(ACTIVE_ROLES)
        ]

        serialized_users = []
        for user in users:
            user_roles = []
            for role_name in user.groups.values_list('name', flat=True).order_by('name'):
                canonical = canonicalize_role_name(role_name)
                if canonical is not None and canonical not in user_roles:
                    user_roles.append(canonical)

            serialized_users.append({
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'first_name': user.first_name,
                'last_name': user.last_name,
                'is_active': user.is_active,
                'is_staff': user.is_staff,
                'is_superuser': user.is_superuser,
                'roles': user_roles,
            })

        response = Response({
            'users': serialized_users,
            'roles': roles,
        })
        response['Cache-Control'] = 'no-cache, no-store, must-revalidate, private'
        response['Pragma'] = 'no-cache'
        response['Expires'] = '0'
        return response

    def post(self, request):
        if not request.user.is_superuser:
            raise PermissionDenied('Accès réservé au superutilisateur.')

        username = str(request.data.get('username') or '').strip()
        password = request.data.get('password')
        email = str(request.data.get('email') or '').strip()
        first_name = str(request.data.get('first_name') or '').strip()
        last_name = str(request.data.get('last_name') or '').strip()
        raw_roles = request.data.get('roles') or request.data.get('role') or []

        if not username or not password:
            return Response({'detail': 'Le nom d’utilisateur et le mot de passe sont obligatoires.'}, status=400)

        if get_user_model().objects.filter(username__iexact=username).exists():
            return Response({'detail': 'Ce nom d’utilisateur existe déjà.'}, status=400)

        if isinstance(raw_roles, str):
            raw_roles = [raw_roles]

        user = get_user_model().objects.create_user(
            username=username,
            email=email or '',
            password=str(password),
            first_name=first_name,
            last_name=last_name,
            is_active=True,
        )

        canonical_roles = []
        if raw_roles:
            for role_name in raw_roles:
                if not role_name:
                    continue
                canonical = canonicalize_role_name(role_name)
                if canonical is not None and canonical not in canonical_roles:
                    canonical_roles.append(canonical)

        if canonical_roles:
            for role_name in canonical_roles:
                group, _ = Group.objects.get_or_create(name=role_name)
                user.groups.add(group)

        user_roles = []
        for role_name in user.groups.values_list('name', flat=True).order_by('name'):
            canonical = canonicalize_role_name(role_name)
            if canonical is not None and canonical not in user_roles:
                user_roles.append(canonical)

        response = Response({
            'id': user.id,
            'username': user.username,
            'email': user.email,
            'first_name': user.first_name,
            'last_name': user.last_name,
            'is_active': user.is_active,
            'is_staff': user.is_staff,
            'is_superuser': user.is_superuser,
            'roles': user_roles,
        }, status=201)
        response['Cache-Control'] = 'no-cache, no-store, must-revalidate, private'
        response['Pragma'] = 'no-cache'
        response['Expires'] = '0'
        return response

    def patch(self, request, user_id=None):
        if user_id is None:
            return Response({'detail': 'Identifiant utilisateur requis.'}, status=400)

        target_user = get_user_model().objects.filter(pk=user_id).first()
        if target_user is None:
            return Response({'detail': 'Utilisateur introuvable.'}, status=404)

        can_manage_user = request.user.is_superuser or is_admin_like_user(request.user)
        is_self_update = target_user.pk == request.user.pk

        if not (can_manage_user or is_self_update):
            raise PermissionDenied('Accès réservé au superutilisateur, à l’admin ou à votre propre compte.')

        if 'is_active' in request.data and can_manage_user:
            new_is_active = bool(request.data['is_active'])
            if target_user.pk == request.user.pk and not new_is_active:
                return Response({'detail': 'Vous ne pouvez pas désactiver votre propre compte.'}, status=400)
            target_user.is_active = new_is_active

        if 'first_name' in request.data:
            target_user.first_name = str(request.data['first_name'] or '').strip()

        if 'last_name' in request.data:
            target_user.last_name = str(request.data['last_name'] or '').strip()

        if 'email' in request.data:
            target_user.email = str(request.data['email'] or '').strip()

        if 'phone_number' in request.data and (can_manage_user or is_self_update):
            from .models import UserProfile
            profile, _ = UserProfile.objects.get_or_create(user=target_user)
            profile.phone_number = str(request.data.get('phone_number') or '').strip() or None
            profile.save()

        if 'profile_image' in request.FILES and (can_manage_user or is_self_update):
            from .models import UserProfile
            profile, _ = UserProfile.objects.get_or_create(user=target_user)
            profile.profile_image = request.FILES['profile_image']
            profile.save()

        if 'password' in request.data and is_self_update:
            new_password = str(request.data.get('password') or '').strip()
            if len(new_password) < 4:
                return Response({'detail': 'Le mot de passe doit comporter au moins 4 caractères.'}, status=400)
            target_user.set_password(new_password)

        if (('roles' in request.data or 'role' in request.data) and can_manage_user):
            raw_roles = request.data.get('roles') or request.data.get('role') or []
            if isinstance(raw_roles, str):
                raw_roles = [raw_roles]
            canonical_roles = []
            for r in raw_roles:
                c = canonicalize_role_name(r)
                if c and c not in canonical_roles:
                    canonical_roles.append(c)

            target_user.groups.clear()
            for r_name in canonical_roles:
                g, _ = Group.objects.get_or_create(name=r_name)
                target_user.groups.add(g)

        target_user.save()

        user_roles = []
        for role_name in target_user.groups.values_list('name', flat=True).order_by('name'):
            canonical = canonicalize_role_name(role_name)
            if canonical is not None and canonical not in user_roles:
                user_roles.append(canonical)

        from .models import UserProfile
        profile = UserProfile.objects.filter(user=target_user).first()

        response = Response({
            'id': target_user.id,
            'username': target_user.username,
            'email': target_user.email,
            'first_name': target_user.first_name,
            'last_name': target_user.last_name,
            'phone_number': profile.phone_number if profile else None,
            'profile_image': profile.profile_image.url if profile and profile.profile_image else None,
            'is_active': target_user.is_active,
            'is_staff': target_user.is_staff,
            'is_superuser': target_user.is_superuser,
            'roles': user_roles,
        })
        response['Cache-Control'] = 'no-cache, no-store, must-revalidate, private'
        response['Pragma'] = 'no-cache'
        response['Expires'] = '0'
        return response

    def put(self, request, user_id=None):
        return self.patch(request, user_id=user_id)

    def delete(self, request, user_id=None):
        if not request.user.is_superuser:
            raise PermissionDenied('Accès réservé au superutilisateur.')

        if user_id is None:
            return Response({'detail': 'Identifiant utilisateur requis.'}, status=400)

        user_to_delete = get_user_model().objects.filter(pk=user_id).first()
        if user_to_delete is None:
            return Response({'detail': 'Utilisateur introuvable.'}, status=404)

        if user_to_delete.pk == request.user.pk:
            return Response({'detail': 'Vous ne pouvez pas supprimer votre propre compte.'}, status=400)

        if user_to_delete.is_superuser and get_user_model().objects.filter(is_superuser=True).count() <= 1:
            return Response({'detail': 'Impossible de supprimer le dernier superutilisateur.'}, status=400)

        user_to_delete.delete()
        response = Response({'detail': 'Utilisateur supprimé avec succès.'}, status=200)
        response['Cache-Control'] = 'no-cache, no-store, must-revalidate, private'
        response['Pragma'] = 'no-cache'
        response['Expires'] = '0'
        return response


class IntervenantViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = Intervenant.objects.all()
    serializer_class = IntervenantSerializer


class DoleanceViewSet(viewsets.ModelViewSet):

    queryset = Doleance.objects.all().order_by('-created_at')

    serializer_class = DoleanceSerializer
    permission_classes = [permissions.IsAuthenticated]

    parser_classes = [parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser]

    def perform_create(self, serializer):
        serializer.save(responsable_insert=self.request.user)

    def get_queryset(self):
        qs = super().get_queryset()
        user = getattr(self.request, 'user', None)
        if user is None or not user.is_authenticated:
            return qs.none()
        if user.is_staff or user.is_superuser:
            return qs
        return qs.filter(responsable_insert=user)


class EtapeTraitementViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = EtapeTraitement.objects.all()
    serializer_class = EtapeTraitementSerializer


class PromesseViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = Promesse.objects.all()
    serializer_class = PromesseSerializer

    def perform_create(self, serializer):
        serializer.save(responsable_insert=self.request.user)

    def get_queryset(self):
        qs = super().get_queryset()
        user = getattr(self.request, 'user', None)
        if user is None or not user.is_authenticated:
            return qs.none()
        if user.is_staff or user.is_superuser:
            return qs
        return qs.filter(responsable_insert=user)


class EtapePromesseViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = EtapePromesse.objects.all()
    serializer_class = EtapePromesseSerializer


class LocalisationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Localisation.objects.all().order_by('province', 'region', 'district')
    serializer_class = LocalisationSerializer
    pagination_class = None


class AxeViewSet(viewsets.ReadOnlyModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = AxeSerializer
    pagination_class = None

    def get_queryset(self):
        qs = Axe.objects.all().order_by('designation')
        dec = None
        try:
            dec = self.request.query_params.get('decoupage')
        except Exception:
            dec = None

        if dec == 'avec':
            qs = qs.filter(segments_districts__isnull=False).distinct().order_by('designation')
        elif dec == 'sans':
            qs = qs.filter(segments_districts__isnull=True).order_by('designation')

        return filter_queryset_for_user(self.request.user, qs)


class BacViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = Bac.objects.select_related('axe').order_by('-id')
    serializer_class = BacSerializer
    pagination_class = None


# --- STATISTIQUES DÉCISIONNELLES (DASHBOARD) ---
@method_decorator(never_cache, name='dispatch')
class DashboardStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        is_project_manager_scope = is_project_manager_user(request.user)
        periode = _get_dashboard_period(request)

        marches = Marche.objects.select_related('axe').prefetch_related(
            Prefetch(
                'avancements',
                queryset=Avancement.objects.order_by('-date_avancement'),
                to_attr='avancements_list'
            )
        )
        marches = filter_queryset_for_user(request.user, marches)

        if is_project_manager_scope:
            marches = marches.filter(axe__attache_suivi=request.user)
        elif not (request.user.is_superuser or is_admin_like_user(request.user) or is_visitor_user(request.user)):
            marches = marches.filter(axe__attache_suivi=request.user)

        marches = list(marches)
        if periode != 'tout':
            marches = [
                marche for marche in marches
                if _matches_dashboard_period(_get_dashboard_reference_date(marche), periode)
            ]

        total_budget = sum(float(marche.montant or 0) for marche in marches)

        derniers_avancements = []
        for m in marches:
            if m.avancements_list:
                derniers_avancements.append(m.avancements_list[0])

        derniers_av_physique = [
            float(av.avancement_physique) for av in derniers_avancements
            if av.avancement_physique is not None
        ]
        avg_physique = (sum(derniers_av_physique) / len(derniers_av_physique)) if derniers_av_physique else 0

        marches_en_retard_count = sum(1 for av in derniers_avancements if av.est_en_retard)
        marches_acheves_count = sum(1 for av in derniers_avancements if av.situation_w == 'Acheve')

        glissements_2026 = TravauxGlisse.objects.filter(annee_report=2026)
        if is_project_manager_scope:
            glissements_2026 = glissements_2026.filter(marche__axe__attache_suivi=request.user)
        reliquat_total_2026 = glissements_2026.aggregate(total=Sum('montant_reliquat'))['total'] or 0
        auc_obtenues = glissements_2026.filter(auc='Obtenue').count()
        auc_en_attente = glissements_2026.filter(auc='En attente').count()
        total_auc = auc_obtenues + auc_en_attente
        auc_pct = round((auc_obtenues / total_auc * 100) if total_auc > 0 else 0, 1)

        financements = ['RPI', 'FR', 'FIN_EX', 'Rech_finan', 'AUTRE']
        etats = ['En_ph', 'En_passation', 'En_cours', 'Arrete', 'Acheve']

        lignes_map = {
            fin: {
                'type': fin,
                'details': {etat: 0 for etat in etats},
                'total': 0,
                'retard': 0,
            }
            for fin in financements
        }

        total_global_details = {etat: 0 for etat in etats}
        total_global_marches = 0
        total_global_retard = 0

        for m in marches:
            fin = m.financement if m.financement in lignes_map else 'AUTRE'
            dernier_av = m.avancements_list[0] if m.avancements_list else None

            if dernier_av:
                if dernier_av.situation_w == 'Acheve':
                    etat = 'Acheve'
                elif dernier_av.situation_w == 'Arrete':
                    etat = 'Arrete'
                else:
                    etat = 'En_cours'
                en_retard = bool(dernier_av.est_en_retard)
            else:
                if m.etape_actuelle in ['ETUDE', 'VISE_TECH']:
                    etat = 'En_ph'
                elif m.etape_actuelle == 'EXE':
                    etat = 'En_cours'
                else:
                    etat = 'En_passation'
                en_retard = False

            lignes_map[fin]['details'][etat] += 1
            lignes_map[fin]['total'] += 1
            total_global_details[etat] += 1
            total_global_marches += 1

            if en_retard:
                lignes_map[fin]['retard'] += 1
                total_global_retard += 1

        recap_financement = list(lignes_map.values())
        recap_financement.append({
            'type': 'TOTAL GLOBAL',
            'details': total_global_details,
            'total': total_global_marches,
            'retard': total_global_retard
        })

        bacs = Bac.objects.all()
        if is_project_manager_scope:
            bacs = bacs.filter(axe__attache_suivi=request.user)
        elif not (request.user.is_superuser or is_admin_like_user(request.user) or is_visitor_user(request.user)):
            bacs = bacs.filter(axe__attache_suivi=request.user)
        total_bacs = bacs.count()
        bacs_operationnels = bacs.filter(etat_bac='Operationel').count()
        bacs_hors_usage = bacs.filter(etat_bac='Hors_usage').count()
        besoin_entretien_bac = bacs.aggregate(total=Sum('besoin_entretien_bac'))['total'] or 0

        conventions = ConventionProgramme.objects.select_related('axe').all()
        if is_project_manager_scope:
            conventions = conventions.filter(axe__attache_suivi=request.user)
        elif not (request.user.is_superuser or is_admin_like_user(request.user) or is_visitor_user(request.user)):
            conventions = conventions.filter(axe__attache_suivi=request.user)
        convention_budget = conventions.filter(annee=timezone.now().year).aggregate(total=Sum('montant_souhaite'))['total'] or 0

        propulsion_counts = {
            'Moteur': bacs.filter(propulsion='Moteur').count(),
            'Perche': bacs.filter(propulsion='Perche').count(),
            'Treuil': bacs.filter(propulsion='Treuil').count(),
            'Treuil_a_moteur': bacs.filter(propulsion='Treuil_a_moteur').count(),
        }

        alerts = []
        if marches_en_retard_count > 0:
            alerts.append(f"{marches_en_retard_count} marché(s) dépassent le seuil de délai planifié.")
        if auc_en_attente > 0:
            alerts.append(f"{auc_en_attente} dossier(s) d'Autorisation Unique de Crédit (AUC) à relancer.")
        if bacs_hors_usage > 0:
            alerts.append(f"{bacs_hors_usage} bac(s) fluvial(aux) actuellement hors d'usage.")
        if not alerts:
            alerts.append("Tous les chantiers et programmes suivent le calendrier prévisionnel.")

        if is_project_manager_scope:
            total_budget_engage = float(total_budget)
            budget_breakdown = {
                'travaux': float(total_budget),
            }
        else:
            total_budget_engage = float(total_budget) + float(besoin_entretien_bac) + float(convention_budget)
            budget_breakdown = {
                'travaux': float(total_budget),
                'bac': float(besoin_entretien_bac),
                'convention': float(convention_budget),
            }

        response_data = {
            'scope': 'project_manager' if is_project_manager_scope else 'global',
            'summary_cards': {
                'budget_engage': total_budget_engage,
                'budget_breakdown': budget_breakdown,
                'avancement_physique': round(float(avg_physique), 1),
                'marches_en_retard': marches_en_retard_count,
                'marches_acheves': marches_acheves_count,
                'reliquats_glissements': float(reliquat_total_2026),
            },
            'recap_financement': recap_financement,
            'bac_stats': {
                'total': total_bacs,
                'operationnels': bacs_operationnels,
                'hors_usage': bacs_hors_usage,
                'besoin_entretien': float(besoin_entretien_bac),
                'propulsion': propulsion_counts,
            },
            'auc_stats': {
                'obtenues': auc_obtenues,
                'en_attente': auc_en_attente,
                'progression_pct': auc_pct,
            },
            'alerts': alerts,
        }

        response = Response(response_data)
        response['Cache-Control'] = 'no-cache, no-store, must-revalidate'
        response['Pragma'] = 'no-cache'
        response['Expires'] = '0'
        return response


# --- GESTION DES MARCHÉS (PPM) ---
class MarcheViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    pagination_class = None

    def get_queryset(self):
        # Précharge explicitement tous les avancements avec leurs médias
        # pour l'onglet Rapport, et le dernier avancement séparément pour la liste.
        queryset = Marche.objects.select_related('axe').prefetch_related(
            'segments_pk',
            'ordres_service',
            Prefetch(
                'avancements',
                queryset=Avancement.objects.select_related('marche').prefetch_related('medias').order_by('-date_avancement'),
            ),
        ).order_by('axe__designation', 'resume')

        q = self.request.query_params.get('q', '').strip()
        if q:
            queryset = queryset.filter(
                Q(description__icontains=q) |
                Q(resume__icontains=q) |
                Q(titulaire__icontains=q) |
                Q(num_marche__icontains=q) |
                Q(axe__designation__icontains=q)
            )

        axe = self.request.query_params.get('axe', '').strip()
        if axe:
            queryset = queryset.filter(axe__designation=axe)

        financement = self.request.query_params.get('financement', '').strip()
        if financement:
            queryset = queryset.filter(financement=financement)

        etape = self.request.query_params.get('etape', '').strip()
        if etape:
            queryset = queryset.filter(etape_actuelle=etape)

        status_scope = self.request.query_params.get('status_scope', '').strip()
        if status_scope == 'active':
            queryset = queryset.filter(Q(est_anticipe=True) | Q(etape_actuelle='EXE'))
        elif status_scope == 'anticipe':
            queryset = queryset.filter(est_anticipe=True)
        elif status_scope == 'inactive':
            queryset = queryset.exclude(Q(est_anticipe=True) | Q(etape_actuelle='EXE'))

        user = getattr(self.request, 'user', None)
        return filter_queryset_for_user(user, queryset)

    def get_serializer_class(self):
        if self.action in ['create', 'update', 'partial_update']:
            return MarcheWriteSerializer
        if self.action == 'retrieve':
            return MarcheDetailSerializer
        return MarcheListSerializer


def _user_can_access_marche(user, marche: Marche) -> bool:
    return user_can_access_marche(user, marche)


def get_marche_carto_color(marche: Marche) -> str:
    if marche.etape_actuelle == 'EXE':
        dernier_av = marche.avancements.order_by('-date_avancement').first()
        if dernier_av and dernier_av.est_en_retard:
            return '#ef4444'
        return '#10b981'
    if marche.etape_actuelle in ('ATTRIBUE', 'SIGNATURE', 'EVALUATION', 'AO_LANCE'):
        return '#f59e0b'
    return '#3b82f6'


class MarcheCartoView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, marche_id):
        marche = get_object_or_404(
            Marche.objects.select_related('axe').prefetch_related('segments_pk', 'avancements'),
            pk=marche_id,
        )

        if not _user_can_access_marche(request.user, marche):
            raise PermissionDenied('Accès refusé à ce marché.')

        designation = (marche.axe.designation or '').strip()
        if not designation:
            return Response({'detail': "L'axe du marché n'a pas de désignation."}, status=400)

        try:
            geojson_path = designation_to_geojson_path(designation)
            ref = designation_to_ref(designation)
            route_pieces = load_route_pieces(geojson_path, ref)
        except FileNotFoundError as exc:
            raise NotFound(str(exc)) from exc
        except ValueError as exc:
            return Response({'detail': str(exc)}, status=400)

        segments = list(marche.segments_pk.all())

        color = get_marche_carto_color(marche)
        features = []

        for seg in segments:
            line = extract_segment_between_pk(None, seg.pk_debut, seg.pk_fin, pieces=route_pieces)
            if line.is_empty:
                continue
            line_wgs84 = reproject_to_wgs84(line)
            features.append({
                'type': 'Feature',
                'geometry': mapping(line_wgs84),
                'properties': {
                    'marche_id': str(marche.id),
                    'resume': marche.resume,
                    'description': getattr(seg, 'description', None) or '',
                    'pk_debut': float(seg.pk_debut),
                    'pk_fin': float(seg.pk_fin),
                    'etape_actuelle': marche.etape_actuelle,
                    'color': color,
                    'axe_designation': designation,
                },
            })

        return JsonResponse({'type': 'FeatureCollection', 'features': features})


class AvancementViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser]
    queryset = (
        Avancement.objects.select_related('marche')
        .prefetch_related('medias')
        .order_by('-date_avancement')
    )
    serializer_class = AvancementDetailSerializer
    pagination_class = None

    def get_queryset(self):
        queryset = super().get_queryset()
        marche_id = self.request.query_params.get('marche')
        if marche_id:
            queryset = queryset.filter(marche_id=marche_id)
        return queryset

    def perform_create(self, serializer):
        avancement = serializer.save()
        
        # Récupérer tous les fichiers envoyés (pas juste le premier/dernier)
        fichiers = self.request.FILES.getlist('fichier') or self.request.FILES.getlist('file')
        
        # Créer une pièce jointe pour chaque fichier
        for index, fichier in enumerate(fichiers):
            if fichier:
                # Construire la légende : utiliser celle envoyée ou ajouter un suffixe
                legende = (
                    self.request.data.get('legend')
                    or self.request.data.get('legende')
                    or ''
                ).strip()
                
                # Si plusieurs fichiers, numéroter la légende
                if len(fichiers) > 1:
                    if legende:
                        legende = f"{legende} ({index + 1})"
                    else:
                        legende = f"Pièce jointe {index + 1}"
                
                MediaAvancement.objects.create(
                    avancement=avancement,
                    fichier=fichier,
                    legende=legende,
                )

        marche = avancement.marche
        for recipient in get_market_notification_recipients(marche, source_user=self.request.user):
            create_notification_for_user(
                recipient,
                notification_type='avancement_nouveau',
                title='Nouvel avancement',
                message=f"Un nouvel avancement a été ajouté sur le marché {marche.resume or marche.num_marche or 'non identifié'}.",
                related_model='Marche',
                related_id=str(marche.id),
            )


@method_decorator(csrf_exempt, name='dispatch')
class AvancementTemplateDownloadView(APIView):
    """GET — Renvoie un fichier Excel (.xlsx) prêt à remplir comme modèle d'import."""
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        import openpyxl
        from openpyxl.styles import PatternFill, Font, Alignment, Border, Side
        from openpyxl.utils import get_column_letter
        from django.http import HttpResponse

        wb = openpyxl.Workbook()
        ws = wb.active
        ws.title = "Avancements"

        # --- Styles ---
        header_fill = PatternFill(start_color="0B1320", end_color="0B1320", fill_type="solid")
        header_font = Font(bold=True, color="FFFFFF", size=11)
        header_align = Alignment(horizontal="center", vertical="center", wrap_text=True)
        example_fill = PatternFill(start_color="EFF6FF", end_color="EFF6FF", fill_type="solid")
        example_font = Font(italic=True, color="1E40AF", size=10)
        required_fill = PatternFill(start_color="FEF2F2", end_color="FEF2F2", fill_type="solid")
        thin_border = Border(
            left=Side(style='thin', color='D1D5DB'),
            right=Side(style='thin', color='D1D5DB'),
            top=Side(style='thin', color='D1D5DB'),
            bottom=Side(style='thin', color='D1D5DB'),
        )

        # --- En-têtes ---
        headers = [
            ("num_marche", "N° Marché *", 22, True),
            ("date_avancement", "Date d'avancement *", 20, True),
            ("avancement_physique", "Avancement physique (%)", 22, False),
            ("avancement_financier", "Avancement financier (%)", 24, False),
            ("situation_w", "Situation *", 18, True),
            ("detail_situation", "Détail situation", 30, False),
            ("observation", "Observation", 35, False),
        ]

        for col_idx, (_, label, width, required) in enumerate(headers, start=1):
            cell = ws.cell(row=1, column=col_idx, value=label)
            cell.fill = header_fill
            cell.font = header_font
            cell.alignment = header_align
            cell.border = thin_border
            ws.column_dimensions[get_column_letter(col_idx)].width = width
            if required:
                # Marquer les colonnes obligatoires en rouge pâle
                ws.cell(row=2, column=col_idx).fill = required_fill

        ws.row_dimensions[1].height = 36

        # --- Ligne d'exemple ---
        example_row = [
            "MTP-2024-001",
            "2024-10-01",
            "45.50",
            "38.00",
            "En_cours",
            "Travaux en cours de réalisation",
            "Aucune observation particulière",
        ]
        for col_idx, value in enumerate(example_row, start=1):
            cell = ws.cell(row=2, column=col_idx, value=value)
            cell.fill = example_fill
            cell.font = example_font
            cell.alignment = Alignment(horizontal="center", vertical="center")
            cell.border = thin_border

        ws.row_dimensions[2].height = 22

        # --- Feuille d'aide ---
        ws_help = wb.create_sheet(title="Aide")
        ws_help.column_dimensions['A'].width = 30
        ws_help.column_dimensions['B'].width = 60

        help_title_font = Font(bold=True, size=13, color="0B1320")
        help_header_font = Font(bold=True, size=11, color="1D4ED8")
        help_fill = PatternFill(start_color="EFF6FF", end_color="EFF6FF", fill_type="solid")

        ws_help['A1'] = "Guide d'utilisation — Modèle d'import des avancements"
        ws_help['A1'].font = help_title_font
        ws_help.merge_cells('A1:B1')

        help_rows = [
            ("Champ", "Description / Valeurs acceptées"),
            ("num_marche *", "Numéro de marché exact tel qu'il figure dans le système (ex: MTP-2024-001)"),
            ("date_avancement *", "Format : AAAA-MM-JJ (ex: 2024-10-15)"),
            ("avancement_physique", "Pourcentage entre 0 et 100 (ex: 45.50). Laisser vide si inconnu."),
            ("avancement_financier", "Pourcentage entre 0 et 100 (ex: 38.00). Laisser vide si inconnu."),
            ("situation_w *", "Valeur exacte parmi : En_cours | Arrete | Acheve | Résilié"),
            ("detail_situation", "Texte libre (optionnel)"),
            ("observation", "Texte libre (optionnel)"),
            ("", ""),
            ("Remarques", "• Les colonnes marquées * sont obligatoires."),
            ("", "• La ligne 2 (en bleu) est un exemple à supprimer avant import."),
            ("", "• Ne pas modifier les en-têtes de la colonne (ligne 1)."),
            ("", "• Un rapport d'erreurs sera affiché après l'import."),
        ]

        for r_idx, (col_a, col_b) in enumerate(help_rows, start=2):
            cell_a = ws_help.cell(row=r_idx, column=1, value=col_a)
            cell_b = ws_help.cell(row=r_idx, column=2, value=col_b)
            if r_idx == 2:
                cell_a.font = help_header_font
                cell_b.font = help_header_font
                cell_a.fill = help_fill
                cell_b.fill = help_fill

        buffer = io.BytesIO()
        wb.save(buffer)
        buffer.seek(0)

        response = HttpResponse(
            buffer.getvalue(),
            content_type='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        )
        response['Content-Disposition'] = 'attachment; filename="modele_import_avancements.xlsx"'
        return response


@method_decorator(csrf_exempt, name='dispatch')
class AvancementImportView(APIView):
    """POST — Importe des avancements depuis un fichier Excel (.xlsx) ou CSV."""
    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [parsers.MultiPartParser, parsers.FormParser]

    VALID_SITUATIONS = {'En_cours', 'Arrete', 'Acheve', 'Résilié'}

    def post(self, request):
        fichier = request.FILES.get('file')
        if not fichier:
            return Response({'detail': 'Aucun fichier fourni.'}, status=400)

        name = fichier.name.lower()
        try:
            if name.endswith('.xlsx') or name.endswith('.xls'):
                rows = self._parse_xlsx(fichier)
            elif name.endswith('.csv'):
                rows = self._parse_csv(fichier)
            else:
                return Response({'detail': 'Format non supporté. Utilisez .xlsx ou .csv.'}, status=400)
        except Exception as exc:
            return Response({'detail': f'Erreur lors de la lecture du fichier : {exc}'}, status=400)

        created = []
        errors = []

        for line_num, row in enumerate(rows, start=2):  # ligne 2 = première ligne de données
            # Ignorer les lignes vides
            if not any(str(v).strip() for v in row.values()):
                continue

            row_errors = []

            # --- num_marche ---
            num_marche = str(row.get('num_marche') or '').strip()
            if not num_marche:
                row_errors.append("num_marche manquant")
                marche = None
            else:
                marche = Marche.objects.filter(num_marche__iexact=num_marche).first()
                if not marche:
                    row_errors.append(f"Marché introuvable : '{num_marche}'")

            # --- date_avancement ---
            raw_date = str(row.get('date_avancement') or '').strip()
            date_avancement = None
            if not raw_date:
                row_errors.append("date_avancement manquante")
            else:
                from datetime import date as date_type, datetime
                # Essayer plusieurs formats
                for fmt in ('%Y-%m-%d', '%d/%m/%Y', '%d-%m-%Y', '%Y/%m/%d'):
                    try:
                        date_avancement = datetime.strptime(raw_date, fmt).date()
                        break
                    except ValueError:
                        pass
                # Si openpyxl a déjà parsé en date/datetime
                if date_avancement is None and hasattr(raw_date, 'date'):
                    date_avancement = raw_date.date()
                if date_avancement is None:
                    row_errors.append(f"Format de date invalide : '{raw_date}' (attendu : AAAA-MM-JJ)")

            # --- avancement_physique ---
            avancement_physique = None
            raw_phys = str(row.get('avancement_physique') or '').strip()
            if raw_phys:
                try:
                    val = float(raw_phys.replace(',', '.'))
                    if not (0 <= val <= 100):
                        row_errors.append(f"avancement_physique hors plage [0-100] : {val}")
                    else:
                        avancement_physique = val
                except ValueError:
                    row_errors.append(f"avancement_physique invalide : '{raw_phys}'")

            # --- avancement_financier ---
            avancement_financier = None
            raw_fin = str(row.get('avancement_financier') or '').strip()
            if raw_fin:
                try:
                    val = float(raw_fin.replace(',', '.'))
                    if not (0 <= val <= 100):
                        row_errors.append(f"avancement_financier hors plage [0-100] : {val}")
                    else:
                        avancement_financier = val
                except ValueError:
                    row_errors.append(f"avancement_financier invalide : '{raw_fin}'")

            # --- situation_w ---
            situation_w = str(row.get('situation_w') or '').strip()
            if not situation_w:
                row_errors.append("situation_w manquante")
            elif situation_w not in self.VALID_SITUATIONS:
                row_errors.append(f"situation_w invalide : '{situation_w}'. Valeurs acceptées : {', '.join(sorted(self.VALID_SITUATIONS))}")

            if row_errors:
                errors.append({'ligne': line_num, 'erreurs': row_errors})
                continue

            # --- Création ---
            try:
                avancement = Avancement.objects.create(
                    marche=marche,
                    date_avancement=date_avancement,
                    avancement_physique=avancement_physique,
                    avancement_financier=avancement_financier,
                    situation_w=situation_w,
                    detail_situation=str(row.get('detail_situation') or '').strip() or None,
                    observation=str(row.get('observation') or '').strip() or None,
                )
                created.append({
                    'ligne': line_num,
                    'marche': num_marche,
                    'date': str(date_avancement),
                    'id': avancement.id,
                })
            except Exception as exc:
                errors.append({'ligne': line_num, 'erreurs': [str(exc)]})

        return Response({
            'success': True,
            'created_count': len(created),
            'error_count': len(errors),
            'created': created,
            'errors': errors,
        }, status=201 if created else 200)

    def _parse_xlsx(self, fichier):
        import openpyxl
        wb = openpyxl.load_workbook(fichier, data_only=True)
        ws = wb.active
        rows_iter = ws.iter_rows(values_only=True)
        headers = [str(h).strip() if h is not None else '' for h in next(rows_iter)]
        result = []
        for row_values in rows_iter:
            result.append({headers[i]: row_values[i] for i in range(len(headers))})
        return result

    def _parse_csv(self, fichier):
        text = fichier.read().decode('utf-8-sig')
        reader = csv.DictReader(io.StringIO(text))
        return list(reader)


@method_decorator(never_cache, name='dispatch')
class MessageMarcheViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = MessageMarcheSerializer
    parser_classes = [parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser]
    pagination_class = None

    def get_queryset(self):
        queryset = MessageMarche.objects.select_related('marche', 'auteur').order_by('created_at')
        marche_id = self.request.query_params.get('marche')
        if marche_id:
            queryset = queryset.filter(marche_id=marche_id)

        after = self.request.query_params.get('after')
        if after:
            from django.utils.dateparse import parse_datetime
            after_dt = parse_datetime(after)
            if after_dt is not None:
                queryset = queryset.filter(created_at__gt=after_dt)

        return queryset

    def perform_create(self, serializer):
        instance = serializer.save(auteur=self.request.user)

        for recipient in get_market_notification_recipients(instance.marche, source_user=self.request.user):
            if recipient == self.request.user:
                continue
            create_notification_for_user(
                recipient,
                notification_type='message_nouveau',
                title='Nouveau message',
                message=f"Un nouveau message a été publié sur le marché {instance.marche.resume or instance.marche.num_marche or 'non identifié'}.",
                related_model='Marche',
                related_id=str(instance.marche.id),
            )

    def perform_destroy(self, instance):
        if instance.auteur_id != self.request.user.id:
            raise PermissionDenied("Vous ne pouvez supprimer que vos propres messages.")

        instance.delete()


class OSViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = OS.objects.select_related('marche', 'os_arret_concerne').order_by('date_os')
    serializer_class = OSSerializer
    pagination_class = None

    def get_queryset(self):
        queryset = super().get_queryset()
        marche_id = self.request.query_params.get('marche')
        if marche_id:
            queryset = queryset.filter(marche_id=marche_id)
        return queryset


class TravauxGlisseViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = TravauxGlisse.objects.select_related('axe', 'marche').order_by('-annee_report')
    serializer_class = TravauxGlisseSerializer
    pagination_class = None

    def get_queryset(self):
        queryset = super().get_queryset()
        annee = self.request.query_params.get('annee')
        if annee:
            queryset = queryset.filter(annee_report=annee)
        return queryset


class ConventionProgrammeViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = ConventionProgramme.objects.select_related('axe').order_by('-annee', 'axe__designation', 'pk_debut')
    serializer_class = ConventionProgrammeSerializer
    pagination_class = None

    def get_queryset(self):
        queryset = super().get_queryset()
        q = self.request.query_params.get('q', '').strip()
        if q:
            queryset = queryset.filter(
                Q(section__icontains=q) |
                Q(axe__designation__icontains=q) |
                Q(region__icontains=q)
            )
        region = self.request.query_params.get('region', '').strip()
        if region:
            queryset = queryset.filter(region=region)
        surface = self.request.query_params.get('surface', '').strip()
        if surface:
            queryset = queryset.filter(nature_surface=surface)
        annee = self.request.query_params.get('annee', '').strip()
        if annee:
            queryset = queryset.filter(annee=annee)
        return queryset


class AnnuaireViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated]
    queryset = Annuaire.objects.all().order_by('region', 'fonction')
    serializer_class = AnnuaireSerializer
    pagination_class = None

    def get_queryset(self):
        queryset = super().get_queryset()
        q = self.request.query_params.get('q', '').strip()
        if q:
            queryset = queryset.filter(
                Q(nom__icontains=q) |
                Q(fonction__icontains=q) |
                Q(telephone__icontains=q) |
                Q(telephone1__icontains=q) |
                Q(email__icontains=q)
            )
        region = self.request.query_params.get('region', '').strip()
        if region:
            queryset = queryset.filter(region=region)
        return queryset