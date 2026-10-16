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
