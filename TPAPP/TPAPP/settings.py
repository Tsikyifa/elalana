"""
Django settings for TPAPP project.
...
"""

from pathlib import Path
import os
from datetime import timedelta # <<< 1. AJOUT NÉCESSAIRE POUR JWT
from dotenv import load_dotenv

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

# Load environment variables from TPAPP/.env regardless of current working directory
load_dotenv(BASE_DIR / '.env')
SECRET_KEY = os.getenv('DJANGO_SECRET_KEY')
if not SECRET_KEY:
    raise RuntimeError("DJANGO_SECRET_KEY environment variable is not set")
DEBUG = os.getenv('DJANGO_DEBUG', 'False').strip().lower() in {'1', 'true', 'yes', 'on'}
ALLOWED_HOSTS = [
    'localhost',
    '127.0.0.1',
    'dev.elalana.mg',
    'back.elalana.mg',
    'elalana.mg',
]

# Application definition

INSTALLED_APPS = [
    # Applications Django standard
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    'django.contrib.humanize',

    # <<< 3. AJOUT DE django.contrib.sites >>>
    'django.contrib.sites',

    # Applications API
    'rest_framework',
    'rest_framework_simplejwt',
    'rest_framework.authtoken',

    # Authentification & Comptes
    'dj_rest_auth',
    'dj_rest_auth.registration',

    'allauth',
    'allauth.account',
    'allauth.socialaccount',

    # Sécurité - Anti brute force (désactivé temporairement pour débogage)
    # 'axes',

    #
    'django_filters',
    # Utilitaires
    'corsheaders',
    'import_export',
    'travaux',
    'apitp',
    'agents',
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",

    # <<< 2. AJOUT DU MIDDLEWARE ALLAUTH (Correction de la dernière erreur) >>>
    "allauth.account.middleware.AccountMiddleware",

    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",

    # Sécurité - Anti brute force (django-axes) - désactivé temporairement pour débogage
    # "axes.middleware.AxesMiddleware",

    "apitp.middleware.DisableApiCacheMiddleware",
    "apitp.middleware.SecurityHeadersMiddleware",
]

ROOT_URLCONF = "TPAPP.urls"

TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [BASE_DIR / 'legacy_templates'],
        "APP_DIRS": False,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
            ],
        },
    },
]

WSGI_APPLICATION = "TPAPP.wsgi.application"

# Le projet fonctionne en mode polling HTTP/REST pour les discussions et
# notifications, compatible avec un hébergement WSGI/Passenger standard.
os.environ["PGCLIENTENCODING"] = "UTF8"

def _default_db_engine():
    """Utilise postgresql (psycopg/psycopg2) si présent, sinon django_pg8000 (cPanel)."""
    explicit = os.getenv('DB_ENGINE')
    if explicit:
        return explicit
    try:
        import psycopg  # noqa: F401
        return 'django.db.backends.postgresql'
    except ImportError:
        try:
            import psycopg2  # noqa: F401
            return 'django.db.backends.postgresql'
        except ImportError:
            return 'django_pg8000'


# Database
DATABASES = {
    "default": {
        'ENGINE': _default_db_engine(),
        'NAME': os.getenv('DB_NAME'),
        'USER': os.getenv('DB_USER'),
        'PASSWORD': os.getenv('DB_PASSWORD'),
        'HOST': os.getenv('DB_HOST'),
        'PORT': os.getenv('DB_PORT'),
    }
}


# Password validation - Renforcé pour la sécurité
AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
        "OPTIONS": {
            "min_length": 12,  # Longueur minimale exigée (recommandé par le rapport)
        }
    },
    {
        "NAME": "django.contrib.auth.password_validation.CommonPasswordValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.NumericPasswordValidator",
    },
]


# -------------------------------------------------------------------
# <<< CONFIGURATION AUTHENTIFICATION ET API >>>
# -------------------------------------------------------------------

# 4. Configuration des Backends d'Authentification (NÉCESSAIRE POUR ALLAUTH & AXES)
AUTHENTICATION_BACKENDS = (
    # 'axes.backends.AxesStandaloneBackend',  # Désactivé temporairement pour débogage
    'django.contrib.auth.backends.ModelBackend',
    'allauth.account.auth_backends.AuthenticationBackend',
)

# 5. Configuration DRF (déplacée plus bas avec throttling)

CORS_ALLOW_CREDENTIALS = True
# 6. Configuration CORS (frontend Vite + autres ports locaux)
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://dev.elalana.mg",
    "https://back.elalana.mg",
    "https://elalana.mg",
]

# Désactivé temporairement pour tester - le regex peut être trop restrictif
# CORS_URLS_REGEX = r'^/(api|media|static)/.*$'

CORS_ALLOW_METHODS = [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS",
]

CORS_ALLOW_HEADERS = [
    "accept",
    "authorization",
    "content-type",
    "x-csrftoken",
    "x-requested-with",
    "cache-control",
    "pragma",
]

# 7. Configuration django-allauth (SITE_ID OBLIGATOIRE)
SITE_ID = 1
ACCOUNT_EMAIL_VERIFICATION = 'none' # Désactive la vérification par email pour simplifier l'API

# 8. Configuration dj-rest-auth (JWT)
REST_AUTH = {
    'USE_JWT': True, 
    'TOKEN_MODEL': None, 
}

# 9. Configuration Simple JWT (durée de vie des tokens)
SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': True,
    'ALGORITHM': 'HS256',
    'SIGNING_KEY': SECRET_KEY, 
    'AUTH_HEADER_TYPES': ('Bearer',),
    'AUTH_TOKEN_CLASSES': ('rest_framework_simplejwt.tokens.AccessToken',),
}

# -------------------------------------------------------------------

# Internationalization
LANGUAGE_CODE = "en-us"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True

# Config import export

# Static files (CSS, JavaScript, Images)
STATIC_URL = "static/"

# Dossier où seront stockés les fichiers médias
MEDIA_ROOT = os.path.join(BASE_DIR, 'media')

# URL publique pour y accéder
MEDIA_URL = '/media/'

# Default primary key field type
DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

LOGIN_URL = '/accounts/login/'
LOGIN_REDIRECT_URL = 'marche_reporting'
LOGOUT_REDIRECT_URL = '/accounts/login/'

IMPORT_EXPORT_ENCODING = 'utf-8-sig' # Le '-sig' ajoute le BOM pour Excel
IMPORT_EXPORT_SKIP_ADMIN_LOG = True

# -------------------------------------------------------------------
# COOKIES CROSS-DOMAIN (fix prod / cookies + CSRF)
# -------------------------------------------------------------------
if DEBUG:
    AUTH_COOKIE_DOMAIN = None
    AUTH_COOKIE_PATH = '/'
    AUTH_COOKIE_SECURE = False
    AUTH_COOKIE_SAMESITE = 'Lax'

    SESSION_COOKIE_SECURE = False
    SESSION_COOKIE_SAMESITE = 'Lax'
    SESSION_COOKIE_DOMAIN = None
    SESSION_COOKIE_PATH = '/'

    CSRF_COOKIE_SECURE = False
    CSRF_COOKIE_SAMESITE = 'Lax'
    CSRF_COOKIE_HTTPONLY = False
    CSRF_COOKIE_DOMAIN = None
    CSRF_COOKIE_PATH = '/'
else:
    AUTH_COOKIE_DOMAIN = '.elalana.mg'
    AUTH_COOKIE_PATH = '/'
    AUTH_COOKIE_SECURE = True
    AUTH_COOKIE_SAMESITE = 'None'

    SESSION_COOKIE_SECURE = True
    SESSION_COOKIE_SAMESITE = 'None'
    # Limit session cookie to API host only to avoid cross-subdomain session ghosts
    SESSION_COOKIE_DOMAIN = 'back.elalana.mg'
    SESSION_COOKIE_PATH = '/'

    CSRF_COOKIE_SECURE = True
    CSRF_COOKIE_SAMESITE = 'None'
    CSRF_COOKIE_HTTPONLY = False
    CSRF_COOKIE_DOMAIN = '.elalana.mg'
    CSRF_COOKIE_PATH = '/'

SESSION_COOKIE_NAME = 'sessionid_elalana'

CSRF_TRUSTED_ORIGINS = [
    'https://dev.elalana.mg',
    'https://elalana.mg',
    'https://www.elalana.mg',
    'https://back.elalana.mg',
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:8000',
    'http://127.0.0.1:8000',
]

# -------------------------------------------------------------------
# Configuration Email pour l'envoi d'emails (Brevo API / SMTP fallback)
# -------------------------------------------------------------------
# Utilise Brevo API par défaut, fallback sur SMTP si BREVO_API_KEY n'est pas défini
BREVO_API_KEY = os.getenv('BREVO_API_KEY', '')
try:
    if BREVO_API_KEY:
        EMAIL_BACKEND = 'apitp.brevo_backend.BrevoAPIBackend'
    else:
        EMAIL_BACKEND = os.getenv('EMAIL_BACKEND', 'django.core.mail.backends.smtp.EmailBackend')
        EMAIL_HOST = os.getenv('EMAIL_HOST', 'smtp.gmail.com')
        EMAIL_PORT = int(os.getenv('EMAIL_PORT', 465))
        EMAIL_USE_TLS = os.getenv('EMAIL_USE_TLS', 'False').strip().lower() in {'1', 'true', 'yes', 'on'}
        EMAIL_USE_SSL = os.getenv('EMAIL_USE_SSL', 'True').strip().lower() in {'1', 'true', 'yes', 'on'}
        EMAIL_HOST_USER = os.getenv('EMAIL_HOST_USER', '')
        EMAIL_HOST_PASSWORD = os.getenv('EMAIL_HOST_PASSWORD', '')
except Exception as e:
    # Fallback sur SMTP si erreur de configuration Brevo
    import logging
    logger = logging.getLogger(__name__)
    logger.warning(f"Erreur configuration Brevo, fallback sur SMTP: {e}")
    EMAIL_BACKEND = os.getenv('EMAIL_BACKEND', 'django.core.mail.backends.smtp.EmailBackend')
    EMAIL_HOST = os.getenv('EMAIL_HOST', 'smtp.gmail.com')
    EMAIL_PORT = int(os.getenv('EMAIL_PORT', 465))
    EMAIL_USE_TLS = os.getenv('EMAIL_USE_TLS', 'False').strip().lower() in {'1', 'true', 'yes', 'on'}
    EMAIL_USE_SSL = os.getenv('EMAIL_USE_SSL', 'True').strip().lower() in {'1', 'true', 'yes', 'on'}
    EMAIL_HOST_USER = os.getenv('EMAIL_HOST_USER', '')
    EMAIL_HOST_PASSWORD = os.getenv('EMAIL_HOST_PASSWORD', '')

DEFAULT_FROM_EMAIL = os.getenv('DEFAULT_FROM_EMAIL', 'e-Lalana <no-reply@elalana.mg>')

# -------------------------------------------------------------------
# SÉCURITÉ - Configuration django-axes (Anti brute force)
# -------------------------------------------------------------------
AXES_FAILURE_LIMIT = 5  # Nombre d'échecs autorisés
AXES_COOLOFF_TIME = 1  # Temps de blocage en heures
AXES_LOCKOUT_PARAMETERS = ["username", "ip_address"]  # Verrouillage par username + IP
AXES_RESET_ON_SUCCESS = True  # Réinitialiser le compteur après connexion réussie
AXES_LOCKOUT_CALLABLE = "axes.helpers.get_lockout_message"  # Message de blocage par défaut
AXES_IGNORE_IP_LIST = []  # Liste d'IPs à ignorer (si nécessaire)
AXES_IGNORE_USER_AGENT_LIST = []  # Liste de user-agents à ignorer
AXES_IGNORE_URL = []  # URLs à ignorer (pour les health checks, etc.)
# IMPORTANT: axes ne doit pas bloquer les requêtes OPTIONS (CORS preflight)
AXES_NEVER_LOCKOUT_GET = True  # Ne jamais bloquer les requêtes GET

# -------------------------------------------------------------------
# SÉCURITÉ - HSTS et SSL (V-06)
# -------------------------------------------------------------------
if not DEBUG:
    # Derrière Nginx/Passenger, la redirection HTTP->HTTPS doit être gérée par Nginx.
    # Activer SECURE_SSL_REDIRECT dans Django sans X-Forwarded-Proto provoque des 301
    # dans SecurityMiddleware avant CorsMiddleware et casse les requêtes preflight CORS (OPTIONS).
    SECURE_SSL_REDIRECT = os.getenv('DJANGO_SECURE_SSL_REDIRECT', 'False').strip().lower() in {'1', 'true', 'yes', 'on'}
    SECURE_HSTS_SECONDS = 31536000  # 1 an
    SECURE_HSTS_INCLUDE_SUBDOMAINS = True
    SECURE_HSTS_PRELOAD = True
    SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
else:
    SECURE_SSL_REDIRECT = False
    SECURE_HSTS_SECONDS = 0

# -------------------------------------------------------------------
# SÉCURITÉ - En-têtes de sécurité (V-07)
# -------------------------------------------------------------------
# En-têtes de sécurité Django
SECURE_CONTENT_TYPE_NOSNIFF = True  # X-Content-Type-Options: nosniff
SECURE_BROWSER_XSS_FILTER = True  # X-XSS-Protection: 1; mode=block
SECURE_REFERRER_POLICY = 'strict-origin-when-cross-origin'  # Referrer-Policy

# Pour X-Frame-Options (déjà présent dans middleware XFrameOptionsMiddleware)
# Pour CSP (Content Security Policy), on peut le configurer via settings ou Nginx
# En production, configurez CSP via Nginx pour plus de flexibilité
# Exemple Nginx: add_header Content-Security-Policy "default-src 'self'; connect-src https://back.elalana.mg;"

# Cookies sécurisés (déjà configuré plus haut dans la section cross-domain)
if not DEBUG:
    SESSION_COOKIE_HTTPONLY = True
    # CSRF_COOKIE_HTTPONLY reste False (configuré plus haut) pour que le frontend puisse lire csrftoken.

# -------------------------------------------------------------------
# SÉCURITÉ - Configuration DRF Throttling
# -------------------------------------------------------------------
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'apitp.authentification.CookieTokenAuthentication',
        'rest_framework.authentication.SessionAuthentication',
        'rest_framework.authentication.TokenAuthentication',
    ),
    'DEFAULT_THROTTLE_CLASSES': [
        'rest_framework.throttling.AnonRateThrottle',
        'rest_framework.throttling.UserRateThrottle'
    ],
    'DEFAULT_THROTTLE_RATES': {
        'anon': '500/hour',  # Taux pour utilisateurs anonymes (augmenté)
        'user': '5000/hour',  # Taux pour utilisateurs authentifiés (augmenté)
        'login': '20/min',  # Spécifique pour le login (augmenté)
        'password_reset': '10/hour',  # Pour password reset (demande d'envoi)
        'password_reset_verify': '30/hour',  # Pour vérification/confirmation du code
    }
}
