# Configuration SendGrid pour l'envoi d'emails

## Pourquoi SendGrid ?

SendGrid permet d'envoyer des emails via API HTTP (port 443) au lieu de SMTP, ce qui contourne les restrictions firewall de votre hébergeur.

**Avantages :**
- ✅ Gratuit : 100 emails/jour (suffisant pour la fonctionnalité mot de passe oublié)
- ✅ Contourne le blocage SMTP (utilise API HTTP)
- ✅ Excellente délivrabilité (pas de spam)
- ✅ Simple à configurer

## Étape 1 : Créer un compte SendGrid

1. Allez sur https://signup.sendgrid.com/
2. Créez un compte gratuit
3. Vérifiez votre adresse email

## Étape 2 : Créer une API Key

1. Connectez-vous à SendGrid
2. Allez dans Settings → API Keys
3. Cliquez sur "Create API Key"
4. Donnez un nom (ex: "e-Lalana Production")
5. Sélectionnez les permissions :
   - **Mail Send** → Full Access
6. Cliquez sur "Create & View"
7. **COPIEZ la clé API** (elle ne sera affichée qu'une seule fois !)

## Étape 3 : Configurer le projet

### 3.1 Installer les dépendances

En local (dans le venv) :
```bash
cd TPAPP
source .venv/bin/activate
pip install sendgrid==6.11.0
```

En production :
```bash
pip install sendgrid==6.11.0
```

### 3.2 Mettre à jour .env

Ajoutez la clé API SendGrid à votre fichier `.env` :

```bash
SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
DEFAULT_FROM_EMAIL=e-Lalana <no-reply@elalana.mg>
```

Remplacez `SG.xxxx...` par votre vraie clé API SendGrid.

### 3.3 Redémarrer Django

Après avoir modifié le `.env`, redémarrez votre application Django.

## Étape 4 : Tester l'envoi d'email

Testez avec le shell Django :

```bash
python manage.py shell
```

Puis exécutez :

```python
from django.core.mail import send_mail
send_mail(
    'Test SendGrid',
    'Ceci est un test de configuration SendGrid.',
    'e-Lalana <no-reply@elalana.mg>',
    ['votre_email_test@example.com'],
    fail_silently=False,
)
```

## Étape 5 : Configurer le Sender Authentication (recommandé)

Pour éviter que les emails ne soient marqués comme spam :

1. Dans SendGrid, allez dans Settings → Sender Authentication
2. Cliquez sur "Get Started" sous "Domain Authentication"
3. Suivez les instructions pour ajouter des enregistrements DNS à votre domaine `elalana.mg`
4. Une fois validé, vos emails seront officiellement signés par votre domaine

## Modifications apportées au code

1. **requirements.txt** : Ajouté `sendgrid==6.11.0`
2. **apitp/sendgrid_backend.py** : Backend personnalisé utilisant l'API SendGrid HTTP
3. **settings.py** : Configuration automatique :
   - Si `SENDGRID_API_KEY` est définie → utilise SendGrid API
   - Sinon → fallback sur SMTP Gmail

## Dépannage

### Erreur : "Unauthorized"
- Vérifiez que la clé API est correcte
- Assurez-vous que la clé a les permissions "Mail Send"

### Erreur : "Sender address does not belong to your account"
- Vous devez configurer "Sender Authentication" dans SendGrid
- Ou ajouter l'adresse email dans "Single Sender Verification"

### Emails marqués comme spam
- Configurez "Domain Authentication" (SPF, DKIM)
- Assurez-vous que le contenu de l'email n'est pas suspect
