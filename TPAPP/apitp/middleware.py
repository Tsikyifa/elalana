class DisableApiCacheMiddleware:
    """
    Middleware garantissant qu'aucune réponse de l'API (/api/...) n'est mise en cache
    par un proxy inverse (Nginx, Passenger, Cloudflare, etc.) ou par le navigateur.
    """
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        if request.path.startswith('/api/'):
            response['Cache-Control'] = 'no-cache, no-store, must-revalidate, private, max-age=0'
            response['Pragma'] = 'no-cache'
            response['Expires'] = '0'
        return response


class SecurityHeadersMiddleware:
    """
    Middleware ajoutant des en-têtes de sécurité HTTP pour protéger contre
    diverses attaques (V-07 du rapport de sécurité).
    """
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)

        # NE PAS écraser les en-têtes CORS ajoutés par corsheaders.middleware.CorsMiddleware
        # Les en-têtes CORS sont critiques pour les requêtes cross-origin

        # X-Content-Type-Options: nosniff (empêche le MIME sniffing)
        if 'X-Content-Type-Options' not in response:
            response['X-Content-Type-Options'] = 'nosniff'

        # X-Frame-Options: SAMEORIGIN au lieu de DENY pour permettre les iframes internes
        # Note: Django ajoute déjà X-Frame-Options via XFrameOptionsMiddleware
        if 'X-Frame-Options' not in response:
            response['X-Frame-Options'] = 'SAMEORIGIN'

        # Referrer-Policy
        if 'Referrer-Policy' not in response:
            response['Referrer-Policy'] = 'strict-origin-when-cross-origin'

        # Permissions-Policy (anciennement Feature-Policy)
        # Restreint l'accès à certaines fonctionnalités du navigateur
        if 'Permissions-Policy' not in response:
            response['Permissions-Policy'] = 'geolocation=(), microphone=(), camera=()'

        # Content-Security-Policy: Désactivé pour l'API car peut bloquer les requêtes cross-origin
        # À configurer plutôt dans Nginx pour le frontend statique
        # if request.path.startswith('/api/'):
        #     response['Content-Security-Policy'] = "default-src 'self'"

        return response
