# Plan d'Amélioration du Système d'Agents IA - Projet ELALANA
**Ministère des Travaux Publics de Madagascar**  
*Système d'Agents basé sur des Règles (100% Autonome, sans LLM externe, sans services tiers payants)*

---

## 🎯 Contexte et Objectifs

Le système actuel d'agents dans `TPAPP/agents` repose sur une architecture modulaire composée de 5 agents spécialisés (`RetardAgent`, `BudgetAgent`, `AlerteAgent`, `RapportAgent`, `QueryAgent`), avec traçabilité (`AgentLog`, `AgentDecision`) et un widget de dialogue (`AgentChatWidget.tsx`).

L'objectif de ce plan d'amélioration est de transformer ces agents en un véritable **copilote d'aide à la décision technique et administrative pour le suivi des travaux routiers**, tout en respectant scrupuleusement les contraintes techniques du projet :
- **Aucune dépendance à des LLM externes ou payants** : intelligence basée sur des règles déterministes, de la logique floue (fuzzy matching) et un système expert local.
- **Aucun recours à des services SMS ou emails payants/externes** : centralisation des alertes sur le système de notifications internes in-app (`Notification` et messagerie interne `MessageMarche`).
- **Focus métier centré sur les infrastructures routières** : axes routiers, bornes kilométriques (PK), marchés de travaux, avancements, ordres de service (OS), bacs et prestataires.

---

## 🧭 Axe 1 : Moteur NLU et Traitement Conversationnel (`QueryAgent`)

### 1.1. Persistance de la mémoire conversationnelle multi-tours
* **Problème identifié** : Dans `QueryAgentView`, l'agent est réinstancié à chaque requête POST (`self.conversation_history = []`). L'historique n'est pas conservé d'une question à l'autre, ce qui rend impossibles les questions contextuelles comme *"Et son budget ?"* ou *"Donne-moi le détail du premier marché"*.
* **Solution** :
  * Associer les échanges à l'utilisateur connecté ou à un `session_id`.
  * Sauvegarder les 10 derniers échanges en base de données ou en session de cache Django.
  * Conserver le contexte du dernier marché / axe évoqué pour résoudre automatiquement les pronoms (*"ce marché"*, *"son avancement"*, *"son titulaire"*).

### 1.2. Extraction structurée des entités routières (Slot-Filling / NER déterministe)
* **Problème identifié** : L'extraction actuelle s'appuie sur des regex rigides et sur la découpe arbitraire des mots (`mots[-3:]`), source d'erreurs fréquentes.
* **Solution** : Développer un module d'extraction d'entités autonome par filtrage sémantique :
  * **Axes routiers** : détection regex normalisée (`RN\s*[0-9]+[A-Za-z]?`, `RNS\s*[0-9]+`, `RNP\s*[0-9]+`, etc.).
  * **Localisations** : détection des noms de Régions et Districts malgaches à partir du référentiel `Localisation`.
  * **Intervenants / Titulaires** : détection automatique des entreprises titulaires (ex. : Colas, SMATP, SOGEA...).
  * **Bornes PK** : détection des fourchettes kilométriques (`PK\s*([0-9]+)\s*(?:à|-|au)\s*PK?\s*([0-9]+)`).
  * **Types de financement** : détection des bailleurs (Fonds Routier, Banque Mondiale, BDEAC, RPI...).

### 1.3. Réponses riches et suggestions de requêtes (Quick Chips)
* Fournir dans chaque réponse JSON des suggestions d'actions ou de questions complémentaires en lien avec le résultat affiché.
* Permettre à l'utilisateur de cliquer sur des "chips" suggérés au-dessus du champ de texte sans avoir à tout taper manuellement.

---

## 🛣️ Axe 2 : Élargissement du Périmètre Routier & Travaux

L'agent doit couvrir l'intégralité du cycle de vie des travaux publics :

### 2.1. Ordres de Service (`OS`) & Jalons contractuels
* Répondre aux questions critiques sur la gestion contractuelle :
  * *"Quels marchés n'ont pas encore d'OS de commencement après notification ?"*
  * *"Quels chantiers ont un OS d'arrêt ou de suspension actif ?"*
  * *"Délai écoulé depuis la notification de l'OS de commencement"*.

### 2.2. Analyse par Prestataire / Titulaire de marché
* Comparatif des performances des entreprises :
  * *"Quels sont les marchés attribués à [Nom Entreprise] ?"*
  * *"Quelle est la charge de travail et le taux de retard par titulaire ?"*
  * Concentration des marchés pour anticiper les risques de saturation des prestataires.

### 2.3. Gestion spatiale par Tronçons et Points Kilométriques (PK)
* Croisement avec les modèles `PKMarche` et `PKDistrict` :
  * *"Quels travaux sont en cours entre le PK 50 et le PK 120 sur la RN7 ?"*
  * *"Quels marchés couvrent le district d'Ambatolampy ?"*
  * Détection d'éventuels chevauchements de tronçons de travaux sur un même axe.

### 2.4. Surveillance des Bacs Fluviaux (`Bac`)
* Suivi des points de franchissement :
  * *"Quels sont les bacs en service / hors service ?"*
  * *"État des bacs sur la RNS 5 ou dans la région Atsinanana"*.

---

## ⚡ Axe 3 : Proactivité et Système d'Alertes 100% In-App

### 3.1. Déclenchement événementiel par signaux Django (`signals.py`)
* **Problème identifié** : Les agents d'analyse ne tournent que lors d'un lancement manuel ou par cron.
* **Solution** : Brancher les signaux Django `post_save` sur le modèle `Avancement` :
  * Dès qu'un utilisateur saisit un relevé avec un écart `avancement_temporel > avancement_physique`, l'agent de détection de retard est automatiquement sollicité.
  * Création immédiate de l'alerte sans attendre le passage d'un script nocturne.

### 3.2. Refonte de `AlerteAgent` : Dédoublonnage et gestion de plages
* Remplacer la condition stricte `jours_restants in [30, 15, 7]` par des paliers avec horodatage du dernier déclenchement.
* Enregistrer l'identifiant du marché et le motif dans `Notification` pour garantir qu'un responsable ne reçoit pas de notification répétitive inutile.

### 3.3. Routage ciblé des notifications internes
* Envoyer les notifications directement dans le centre de notifications de l'application (`Notification` de l'Attaché de suivi assigné à l'axe).
* Option de créer une entrée automatique dans `MessageMarche` pour avertir l'équipe technique affectée au marché.

---

## 🧠 Axe 4 : De l'Agent de Constat à l'Aide à la Décision (Système Expert Prescriptif)

L'agent ne doit pas seulement lister des anomalies : il doit proposer des démarches opérationnelles adaptées aux procédures du Ministère :

### 4.1. Moteur de règles prescriptives
* **Retard avéré > 30 jours sans OS d'arrêt** :
  * *Recommandation* : *"Proposer une convocation de l'entreprise titulaire et la planification d'une mission de contrôle inopinée."*
* **Dépassement de délai contractuel** :
  * *Recommandation* : *"Vérifier l'application des pénalités de retard ou la légitimité d'un avenant de prolongation de délai."*
* **Consommation financière > 85% avec avancement physique < 60%** :
  * *Recommandation* : *"Alerte de risque de dépassement de budget : suspendre les décomptes jusqu'à vérification du métré contradictoire."*
* **Incohérence des données saisies** :
  * *Recommandation* : *"L'avancement physique renseigné a diminué par rapport au relevé précédent : vérifier la saisie."*

### 4.2. Exploitation de la table `AgentDecision` (Human-in-the-Loop)
* Les recommandations sont stockées dans `AgentDecision` avec le statut `executed=False`.
* Création d'un écran dédié dans l'application : **"Recommandations de l'Agent"** où le chef de projet peut :
  * Consulter les recommandations argumentées par l'agent.
  * Cliquer sur **« Approuver »** (ce qui génère automatiquement la notification interne ou pré-remplit un modèle de document administratif).
  * Cliquer sur **« Ignorer / Justifier »** avec consignation du motif pour l'audit.

---

## 💻 Axe 5 : Améliorations de l'Interface Utilisateur (Frontend React)

### 5.1. Cartes interactives et composants riches dans le Chat
* Remplacer le texte brut par des cartes visuelles interactives :
  * **Fiche synthétique du marché** : affichage soigné avec jauges de progression (physique, financière, temporelle).
  * **Lien de navigation rapide** : bouton cliquable vers la page de détails `/marches/:id`.
  * **Bouton « Voir sur la carte »** : bouton qui déclenche un événement pour centrer la carte Leaflet du projet directement sur le tronçon du marché ou le PK concerné.
  * **Badges colorés** : statuts visuels clairs (Vert = En cours régulier, Rouge = En retard critique, Orange = Alerte budget).

### 5.2. Qualité du rendu et ergonomie
* Sécuriser le rendu textuel en éliminant les fragments HTML bruts au profit de composants React typés.
* Intégrer un bouton de téléchargement de la synthèse générée (export PDF / Impression directe de la réponse de l'agent).

---

## ⚡ Axe 6 : Optimisation des Performances de l'ORM Django

### 6.1. Suppression du problème des requêtes N+1
* Dans `rapport_agent.py` et `query_agent.py`, chaque marché déclenche une requête pour récupérer son dernier avancement (`marche.avancements.order_by('-date_avancement').first()`).
* **Correction** :
  * Utiliser `select_related('axe')` et `prefetch_related('avancements')`.
  * Utiliser les sous-requêtes annotées Django (`Subquery` et `OuterRef`) pour récupérer le dernier avancement physique, financier et temporel en une seule requête SQL globale.

### 6.2. Pré-calculs statistiques
* Mettre en cache (mémoire locale Django / cache standard) les indicateurs globaux du `RapportAgent` pour un chargement instantané du widget de discussion.

---

## 🗓️ Feuille de Route d'Implémentation et État d'Avancement

| Phase | Objectif | État | Réalisations |
| :--- | :--- | :---: | :--- |
| **Phase 1** | Socle Conversationnel & Interface | ✅ Réalisé | Cache de session 24h, extraction d'entités structurées (`EntityExtractor`), résolution anaphorique/ordinale multi-tours, chips rapides et cartes interactives dans `AgentChatWidget`. |
| **Phase 2** | Couverture Métier & Alertes Internes | ✅ Réalisé | Prise en charge des requêtes sur OS, Bacs, Titulaires et Axes. Dédoublonnage des alertes in-app dans `AlerteAgent`. |
| **Phase 3** | Aide à la Décision (Human-in-the-Loop) | ✅ Réalisé | Moteur de recommandations prescriptives dans `RetardAgent` et `BudgetAgent`. Composant `AgentRecommendationsCard` monté sur le tableau de bord avec approbation / rejet d'actions. |
| **Phase 4** | Optimisation des Performances ORM | ✅ Réalisé | Élimination des requêtes N+1 dans `RapportAgent` et `RetardAgent` (`select_related`, `prefetch_related`) et mise en cache légère des statistiques globales. |

```mermaid
flowchart TD
    subgraph Etape1["Phase 1 : Socle Conversationnel & Interface [FAIT]"]
        A1["Persistance de la session de chat"] --> A2["Extraction d'entités structurées (NER sans LLM)"]
        A2 --> A3["Composants riches dans le chat (Liens marchés + Voir sur carte)"]
    end

    subgraph Etape2["Phase 2 : Couverture Métier & Événements [FAIT]"]
        B1["Intégration OS, Bacs et Titulaires"] --> B2["Dédoublonnage des alertes in-app"]
    end

    subgraph Etape3["Phase 3 : Système Décisionnel & Performance [FAIT]"]
        C1["Moteur de recommandations prescriptives"] --> C2["Tableau de bord des décisions de l'Agent"]
        C2 --> C3["Optimisation ORM (Suppression des requêtes N+1)"]
    end

    Etape1 --> Etape2 --> Etape3
```

---

## 🎓 Valorisation pour le Mémoire IS2M

Cette démarche renforce directement les objectifs de votre mémoire de fin d'études :
1. **Démonstration d'un Système Expert Industriel** : conception d'une IA déterministe et souveraine, adaptée aux contraintes d'infrastructure d'un ministère (pas de dépendance Internet obligatoire, pas de coûts récurrents de tokens).
2. **Qualité logicielle et conformité UML** : formalisation des règles sous forme de diagrammes de décision et traçabilité complète des actions de l'agent (`AgentLog`, `AgentDecision`).
3. **Apport opérationnel mesurable** : gain de temps dans la détection des retards de chantier et réactivité accrue des Attachés de suivi grâce aux notifications internes automatiques.

