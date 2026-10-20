# Configuration des SMS de notification

## Vue d'ensemble

Les SMS sont automatiquement envoyés pour les notifications importantes de la plateforme e-Lalana via Brevo API.

## Notifications avec SMS

Les notifications suivantes déclenchent l'envoi d'un SMS (si l'utilisateur a un numéro de téléphone enregistré) :

1. **marche_assigne** : Un marché est assigné à un chef de projet
2. **nouvelle_inscription** : Une nouvelle inscription utilisateur est en attente
3. **avancement_nouveau** : Un nouvel avancement est ajouté à un marché
4. **message_nouveau** : Un nouveau message est posté dans la discussion d'un marché

## Configuration requise

### 1. Clé API Brevo
La clé API doit être configurée dans le `.env` :
```bash
BREVO_API_KEY=xkeysib-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 2. Numéro de téléphone utilisateur
Chaque utilisateur doit avoir son numéro de téléphone enregistré dans son profil.

**Format :** Numéro international, ex: `+26134000000`

## Gestion des numéros de téléphone

### Via l'admin Django
1. Connectez-vous à `/admin/`
2. Allez dans "Users"
3. Cliquez sur un utilisateur
4. Dans la section "Profile", ajoutez le numéro de téléphone

### Via API
```bash
PUT /api/users/{id}/
{
  "phone_number": "+26134000000"
}
```

## Coûts

Brevo offre un plan gratuit avec environ 300 SMS/mois. Au-delà, le coût est d'environ 0,05€ par SMS.

## Surveillance

Les logs SMS sont disponibles dans :
- Logs Django (application logs)
- Tableau de bord Brevo (section SMS → Logs)

## Désactiver les SMS

Pour désactiver temporairement les SMS, retirez la clé API du `.env` :
```bash
# BREVO_API_KEY=...
```

L'application continuera de fonctionner avec les notifications en ligne uniquement.
