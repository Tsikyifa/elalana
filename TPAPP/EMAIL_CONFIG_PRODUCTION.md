# Configuration Email SMTP en Production

## Problème identifié
En production, la fonctionnalité "mot de passe oublié" ne fonctionne pas car les variables d'environnement SMTP ne sont pas configurées. Le code est bien stocké en base de données, mais l'email n'est pas envoyé.

## Solution : Configurer Gmail SMTP

### Étape 1 : Obtenir un mot de passe d'application Gmail

1. Allez sur https://myaccount.google.com/security
2. Activez la "Vérification en 2 étapes" si ce n'est pas déjà fait
3. Allez dans "Mots de passe d'application" (App passwords)
4. Créez un nouveau mot de passe d'application :
   - Sélectionnez "Mail" et "Autre" (ou donnez un nom comme "e-Lalana Django")
   - Copiez le mot de passe généré (format: xxxx xxxx xxxx xxxx)

### Étape 2 : Configurer les variables d'environnement sur le serveur de production

Ajoutez ces variables dans votre environnement de production (via `.env`, `/etc/environment`, ou votre système de config) :

```bash
# Configuration SMTP Gmail
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USE_TLS=True
EMAIL_HOST_USER=tsikyandria17@gmail.com
EMAIL_HOST_PASSWORD=tvqh egge guwr txdn
DEFAULT_FROM_EMAIL=e-Lalana <no-reply@elalana.mg>
```

**Note importante :** Le mot de passe ci-dessus est celui de votre fichier `.env` local. En production, utilisez le mot de passe d'application généré à l'étape 1.

### Étape 3 : Redémarrer l'application Django

Après avoir configuré les variables d'environnement, redémarrez votre application Django pour que les changements prennent effet.

### Étape 4 : Vérifier la configuration

Vous pouvez tester l'envoi d'email en exécutant cette commande dans le shell Django :

```bash
python manage.py shell
```

Puis exécuter :

```python
from django.core.mail import send_mail
send_mail(
    'Test Email',
    'Ceci est un test de configuration SMTP.',
    'e-Lalana <no-reply@elalana.mg>',
    ['votre_email_test@example.com'],
    fail_silently=False,
)
```

## Alternative : Backend Console (pour debug uniquement)

Si vous voulez tester sans envoyer réellement d'emails, vous pouvez utiliser le backend console :

```bash
EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend
```

Cela affichera les emails dans les logs au lieu de les envoyer. **Ne pas utiliser en production.**

## Modification apportée au code

Le fichier `TPAPP/apitp/views.py` a été modifié pour renvoyer l'erreur d'envoi d'email au client au lieu de la logger silencieusement. Cela permettra de diagnostiquer plus facilement les problèmes de configuration SMTP.

## Sécurité

- Ne jamais committer les mots de passe dans le code source
- Utiliser des variables d'environnement ou un service de secrets management
- Envisager d'utiliser un service SMTP professionnel (SendGrid, Mailgun, AWS SES) pour une meilleure délivrabilité en production
