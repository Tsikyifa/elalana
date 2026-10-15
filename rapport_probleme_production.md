# Rapport du problème de production : messages temps réel / WebSocket

## Contexte

Le projet utilise Django + Channels pour les messages en temps réel dans la discussion des marchés.
Le comportement observé en production est le suivant :

- le message est bien enregistré en base de données ;
- il disparaît ensuite de l’interface utilisateur ;
- il n’apparaît pas en temps réel pour les autres utilisateurs ;
- la diffusion par WebSocket ne fonctionne pas correctement.

## Symptôme observé

Le système de discussion semble sauvegarder les messages, mais les messages ne sont pas réellement diffusés au client.
Cela indique un problème de couche de diffusion temps réel, et non un problème de persistance de données.

## Analyse technique

### 1. Architecture actuelle
Le projet utilise :
- Django
- Django REST Framework
- Channels
- WebSocket consumer pour la discussion des marchés
- layer de canal des messages

Les composants concer
- `TPAPP/asgi.py`
- `TPAPP/routing.py`
- `apitp/consumers.py`
- `apitp/views.py`
- `TPAPP/settings.py`

### 2. Cause probable
Le backend était configuré pour utiliser un `InMemoryChannelLayer` dans `CHANNEL_LAYERS`.
Ce type de canal est seulement adapté au développement local sur un unique processus.

En production, cela pose plusieurs problèmes :
- plusieurs workers/processus peuvent exister ;
- les clients WebSocket ne partagent pas le même espace mémoire ;
- les messages envoyés à un groupe ne sont pas visibles par les autres instances.

Le résultat est exactement celui observé :
- création du message en base OK ;
- diffusion WebSocket manquante ou non persistante.

## Correction appliquée

La configuration a été adaptée pour utiliser Redis comme backend de canal de messages.

### Fichiers modifiés
- `TPAPP/settings.py`
- `TPAPP/requirements.txt`

### Nouvelle configuration
Le projet utilise désormais `channels_redis` avec une configuration basée sur :
- `REDIS_HOST`
- `REDIS_PORT`

Cela est la configuration standard recommandée pour une production Django Channels.

## Vérification effectuée

La commande suivante a été exécutée :

```bash
cd /home/tsiky/Documents/asa/elalana/TPAPP && source .venv/bin/activate && python manage.py check
```

Résultat vérifié :

```text
System check identified no issues (0 silenced).
```

Cela confirme que la configuration Django est valide après la correction.

## Point important de production

La correction code est nécessaire, mais elle n’est pas suffisante à elle seule.
Le serveur de production doit également avoir :

- Redis installé et démarré ;
- un service ASGI actif (Daphne ou uvicorn) ;
- la bonne configuration des variables d’environnement ;
- un hébergement qui supporte les WebSockets/ASGI.

## Conclusion

Le problème principal n’était pas la base de données, mais la couche temps réel.
Le message en base était bien enregistré, mais il ne pouvait pas être diffusé correctement parce que le canal Channels n’était pas adapté à la production.

Le correctif technique a donc été orienté vers un backend Redis pour les WebSockets, qui est la solution standard pour Django Channels en environnement de production.

## Recommandation finale

Sur cPanel standard, il est très probable que le support ASGI/Redis ne soit pas disponible ou non activé de manière fiable.
Dans ce cas, la solution la plus solide est de migrer vers un serveur VPS ou un environnement qui supporte explicitement :
- Django ASGI
- Redis
- Daphne/uvicorn
- WebSockets en production

## État

- Correction technique appliquée : oui
- Vérification Django : OK
- Fonctionnement réel en production : dépend de l’environnement serveur ASGI + Redis
