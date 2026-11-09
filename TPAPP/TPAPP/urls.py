"""
URL configuration for TPAPP project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""

from django.contrib import admin
from django.urls import path, include, re_path
from django.http import HttpResponseRedirect
from django.conf import settings
from django.conf.urls.static import static
from django.contrib.auth import views as auth_views
from django.shortcuts import redirect
from django.views.static import serve
from travaux.views import accueil
from apitp.views import (
    CustomAuthToken,
    LogoutView,
    RegisterUserView,
    RequestPasswordResetView,
    VerifyPasswordResetCodeView,
    ConfirmPasswordResetView,
)
from travaux.views import ArchiveViewSet, RouteImportViewSet
from rest_framework.routers import DefaultRouter

from dj_rest_auth.views import LoginView
from dj_rest_auth.registration.views import RegisterView
from rest_framework_simplejwt.views import TokenRefreshView

# Router pour les archives
archive_router = DefaultRouter()
archive_router.register(r'archives', ArchiveViewSet, basename='archive')

# Router pour les routes
route_router = DefaultRouter()
route_router.register(r'routes', RouteImportViewSet, basename='route')

def redirect_to_admin(request) : 
    return HttpResponseRedirect('/admin/')
def redirect_to_reporting(request):
    return redirect('marche_reporting')

urlpatterns = [
    #authentification 
    path('api/auth/login/', CustomAuthToken.as_view()),
    path('api/auth/logout/', LogoutView.as_view()),
    path('api/auth/register/', RegisterUserView.as_view()),
    path('api/auth/password-reset/request/', RequestPasswordResetView.as_view()),
    path('api/auth/password-reset/verify/', VerifyPasswordResetCodeView.as_view()),
    path('api/auth/password-reset/confirm/', ConfirmPasswordResetView.as_view()),
    #path('api/auth/refresh/', TokenRefreshView.as_view()),
    #########
    path("admin/", admin.site.urls),
    path("api/",include('apitp.urls')),
    path("api/", include(archive_router.urls)),
    path("api/", include(route_router.urls)),
    path("api/agents/", include('agents.urls')),

    path("travaux/",include('travaux.urls')),
     # 🔥 AJOUT IMPORTANT
    path('accounts/', include('django.contrib.auth.urls')),
    #path('logout/', auth_views.LogoutView.as_view(next_page='login'), name='logout'),
    # path("",redirect_to_reporting,name='home'),
    path('', accueil, name='home'),
    
]


# Force Django to serve media and static files in production (cPanel blocks .htaccess Alias)
urlpatterns += [
    re_path(r'^media/(?P<path>.*)$', serve, {'document_root': settings.MEDIA_ROOT}),
    re_path(r'^static/(?P<path>.*)$', serve, {'document_root': settings.STATIC_ROOT}),
]

