"""ASGI configuration for TPAPP.

Le projet utilise le mode HTTP polling pour la discussion et les notifications,
ce qui le rend compatible avec un hébergement WSGI classique sans service ASGI.
"""

import os

from django.core.asgi import get_asgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "TPAPP.settings")

application = get_asgi_application()
