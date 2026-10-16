# Configuration Brevo (Sendinblue) pour l'envoi d'emails

## Pourquoi Brevo ?

Brevo (anciennement Sendinblue) permet d'envoyer des emails via API HTTP (port 443) au lieu de SMTP, ce qui contourne les restrictions firewall de votre hébergeur.

**Avantages :**
- ✅ Gratuit : 300 emails/jour (3x plus que SendGrid)
- ✅ Contourne le blocage SMTP (utilise API HTTP)
- ✅ Excellente délivrabilité (pas de spam)
- ✅ Simple à configurer
- ✅ Interface en français
- ✅ Pas besoin de carte bancaire pour le compte gratuit

## Étape 1 : Créer un compte Brevo

1. Allez sur https://www.brevo.com/
2. Cliquez sur "S'inscrire gratuitement"
3. Remplissez le formulaire d'inscription
4. Vérifiez votre adresse email

## Étape 2 : Créer une API Key

1. Connectez-vous à Brevo
2. Allez dans "Paramètres" → "Clés API" (ou via https://app.brevo.com/settings/keys/api)
3. Cliquez sur "Générer une nouvelle clé API"
4. Donnez un nom (ex: "e-Lalana Production")
5. Sélectionnez les permissions :
   - **email** → Full Access
6. Cliquez sur "Générer"
7. **COPIEZ la clé API** (elle ne sera affichée qu'une seule fois !)

## Étape 3 : Configurer le projet

### 3.1 Installer les dépendances

En local (dans le venv) :
```bash
cd TPAPP
source .venv/bin/activate
pip install sib-api-v3-sdk==7.4.0
```

En production :
```bash
pip install sib-api-v3-sdk==7.4.0
```

### 3.2 Mettre à jour .env

Ajoutez la clé API Brevo à votre fichier `.env` :

```bash
BREVO_API_KEY=xkeysib-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
DEFAULT_FROM_EMAIL=e-Lalana <no-reply@elalana.mg>
```

Remplacez `xkeysib-xxxx...` par votre vraie clé API Brevo.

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
    'Test Brevo',
    'Ceci est un test de configuration Brevo.',
    'e-Lalana <no-reply@elalana.mg>',
    ['votre_email_test@example.com'],
    fail_silently=False,
)
```

## Étape 5 : Configurer le Sender Domain (recommandé)

Pour éviter que les emails ne soient marqués comme spam :

1. Dans Brevo, allez dans "Paramètres" → "Domaines expéditeurs"
2. Cliquez sur "Ajouter un nouveau domaine"
3. Entrez votre domaine `elalana.mg`
4. Suivez les instructions pour ajouter des enregistrements DNS (SPF, DKIM)
5. Une fois validé, vos emails seront officiellement signés par votre domaine

## Modifications apportées au code

1. **requirements.txt** : Ajouté `sib-api-v3-sdk==7.4.0`
2. **apitp/brevo_backend.py** : Backend personnalisé utilisant l'API Brevo HTTP
3. **settings.py** : Configuration automatique :
   - Si `BREVO_API_KEY` est définie → utilise Brevo API
   - Sinon → fallback sur SMTP Gmail

## Dépannage

### Erreur : "Unauthorized"
- Vérifiez que la clé API est correcte
- Assurez-vous que la clé a les permissions "email"

### Erreur : "Sender address does not belong to your account"
- Vous devez configurer "Domaines expéditeurs" dans Brevo
- Ou ajouter l'adresse email dans "Emails expéditeurs"

### Emails marqués comme spam
- Configurez "Domaines expéditeurs" (SPF, DKIM)
- Assurez-vous que le contenu de l'email n'est pas suspect
