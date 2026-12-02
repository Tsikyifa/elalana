# Rapport de Test d'Intrusion — Application Elalana

**Cible :** dev.elalana.mg (front React) / back.elalana.mg (API Django/DRF)
**IP :** 46.4.78.59 (Hetzner, nginx / Phusion Passenger 6.2.1)
**Date :** 25 novembre 2026 — Test interne autorisé
**Périmètre :** page de connexion, API exposée, configuration TLS et HTTP

## Synthèse exécutive

Vulnérabilité critique exploitable avec succès : compromission du compte
administrateur par brute force en 35 secondes (Hydra + rockyou).
Score TLS excellent (A+), mais lacunes applicatives significatives.

| ID | Vulnérabilité | Sévérité |
|----|--------------|----------|
| V-01 | Absence de throttling sur le login → brute force réussi | Critique |
| V-02 | Compte admin avec mot de passe faible (1234567) | Critique |
| V-03 | Racine API publique listant tous les endpoints | Moyen |
| V-04 | Énumération d'utilisateurs par timing (non confirmée) | Faible/Moyen |
| V-05 | Admin Django accessible publiquement (/admin/, 302) | Moyen |
| V-06 | Absence de HSTS (front et back) | Faible |
| V-07 | Absence de CSP et en-têtes de sécurité sur le front | Faible |

Points positifs : TLS 1.2/1.3 uniquement (A+, score 93), pas de vulnérabilité
TLS connue, CORS correct, message de login générique, /api/users/ protégé (401),
/.env bloqué (403), X-Frame-Options et X-Content-Type-Options présents sur le back.

## Détails et correctifs

### V-01 — Brute force sans restriction sur POST /api/auth/login/ — CRITIQUE
Preuve : 15 requêtes échouées consécutives sans 429 ni blocage ; Hydra :
"login: admin password: 1234567" en 35 s.
Correctif : django-axes (AXES_FAILURE_LIMIT=5, AXES_COOLOFF_TIME=1,
AXES_LOCKOUT_PARAMETERS=["username","ip_address"]) + DRF throttling
(throttle_scope "login" : 5/min) et sur password_reset : 3/hour.

### V-02 — Mot de passe administrateur trivial — CRITIQUE
Correctif : changement immédiat (16+ caractères), désactivation du compte
"admin" natif (is_active=False), compte de remplacement à nom non prédictible,
AUTH_PASSWORD_VALIDATORS avec MinimumLengthValidator(min_length=12),
rotation imposée pour tous les comptes staff, audit des logs d'authentification.

### V-03 — Racine API publique — MOYEN
Preuve : GET https://back.elalana.mg/api/ liste tous les endpoints sans auth
(intervenants, doleances, promesses, travaux/*, notifications...).
Correctif : permission_classes = [IsAuthenticated] sur la vue racine.

### V-04 — Énumération par timing — FAIBLE/MOYEN (non confirmé)
Écart initial ~0,6 s ; échantillonnage non concluant (bruit réseau).
Correctif : hasher un mot de passe dummy même si l'utilisateur n'existe pas.

### V-05 — Admin Django exposé — MOYEN
Correctif : URL non standard (path("gestion-7x2k9/", admin.site.urls)),
protection axes, restriction IP Nginx si administration interne.

### V-06 — HSTS absent — FAIBLE
Correctif : SECURE_HSTS_SECONDS=31536000, SECURE_SSL_REDIRECT=True,
cookies sécurisés, ou header Nginx "Strict-Transport-Security" always.

### V-07 — En-têtes de sécurité absents sur le front — FAIBLE
Correctif Nginx : HSTS, CSP (connect-src https://back.elalana.mg),
X-Content-Type-Options, X-Frame-Options DENY, Referrer-Policy,
Permissions-Policy.

## Tests non réalisés (prochaines étapes)
1. Comportement du token de session post-login (stockage, expiration).
2. Logique de mot de passe oublié (énumération d'emails, entropie du token).
3. Inscription : champs is_staff/is_superuser acceptés en écriture ?
4. IDOR/BOLA sur les endpoints métier (doléances, promesses, travaux).
5. Audit des logs serveur pour exploitations antérieures du compte admin.

## Plan de remédiation priorisé
P0 : changer/désactiver admin (15 min) ; vérifier logs (30 min)
P1 : django-axes + throttling (2 h) ; renommer URL admin (1 h)
P2 : racine API authentifiée (1 j) ; HSTS/CSP (2 h)
P3 : dummy hash anti-timing, OCSP stapling, tests IDOR (1 j)
