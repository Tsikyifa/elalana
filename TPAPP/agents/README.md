# Système d'Agents IA - Elalana

## 🤖 Vue d'ensemble

Ce système d'agents IA basés sur des règles permet d'automatiser diverses tâches dans le projet Elalana sans utiliser d'API externes (LLM).

## 📁 Structure

```
agents/
├── __init__.py
├── apps.py
├── admin.py              # Interface admin Django
├── models.py             # Modèles AgentLog et AgentDecision
├── serializers.py        # Serializers API
├── views.py              # Vues API
├── urls.py               # Routes API
├── base_agent.py         # Classe de base pour tous les agents
├── agents/               # Agents spécialisés
│   ├── __init__.py
│   ├── retard_agent.py   # Détection de retards
│   ├── budget_agent.py   # Surveillance budgétaire
│   ├── alerte_agent.py   # Alertes automatiques
│   ├── rapport_agent.py  # Génération de rapports
│   └── query_agent.py    # Agent conversationnel (Q&A)
├── rules/                # Règles métier
│   ├── __init__.py
│   ├── retard_rules.py
│   ├── budget_rules.py
│   └── alerte_rules.py
└── management/commands/
    └── run_agents.py     # Commande Django pour exécuter les agents
```

## 🚀 Installation

1. L'app 'agents' est déjà ajoutée à `INSTALLED_APPS` dans `settings.py`
2. Créer les migrations :
```bash
cd TPAPP
python manage.py makemigrations agents
python manage.py migrate
```

## 🤖 Agents Disponibles

### 1. RetardAgent
Détecte les marchés en retard selon des règles prédéfinies :
- Avancement temporel > avancement physique
- Date de fin dépassée
- Avancement insuffisant par rapport au temps écoulé

### 2. BudgetAgent
Surveille les budgets des marchés :
- Budgets anormalement bas
- Dépassements budgétaires
- Coûts incohérents par km

### 3. AlerteAgent
Génère automatiquement des notifications :
- Alertes de retard pour les attachés de suivi
- Alertes d'échéance (30, 15, 7 jours avant)
- Alertes budgétaires (90%+ consommé)

### 4. RapportAgent
Génère des rapports synthétiques :
- Rapport global (statistiques, budget, avancement)
- Rapport par marché détaillé
- Statistiques par région et financement

### 5. QueryAgent (Agent Conversationnel)
Répond aux questions en langage naturel :
- "Quels marchés sont en retard ?"
- "Quel est l'avancement du marché X ?"
- "Quels marchés se terminent ce mois ?"
- "Budget total par région ?"
- "Quels axes ont le plus de retards ?"
- "Statistiques globales"

## 📡 API Endpoints

### Agent Conversationnel
```
POST /api/agents/query/
Body: {"question": "Quels marchés sont en retard ?"}
Response: {
  "question": "...",
  "type": "marches_en_retard",
  "reponse": {...}
}
```

### Logs des Agents
```
GET /api/agents/logs/?agent=retard
Response: Liste des logs d'exécution
```

### Décisions des Agents
```
GET /api/agents/decisions/?agent=retard
Response: Liste des décisions prises
```

### Rapports
```
GET /api/agents/rapport/global/
Response: Rapport global

GET /api/agents/rapport/marche/<uuid>/
Response: Rapport détaillé d'un marché
```

## 💻 Commandes Django

### Exécuter tous les agents
```bash
python manage.py run_agents all
```

### Exécuter un agent spécifique
```bash
python manage.py run_agents retard
python manage.py run_agents budget
python manage.py run_agents alerte
python manage.py run_agents rapport
```

### Mode verbose
```bash
python manage.py run_agents all --verbose
```

## 🔄 Automatisation (Cron)

Pour exécuter les agents automatiquement, ajoutez une tâche cron :

```bash
# Tous les jours à 8h00
0 8 * * * cd /path/to/TPAPP && python manage.py run_agents all

# Toutes les heures
0 * * * * cd /path/to/TPAPP && python manage.py run_agents alerte
```

## 🎨 Personnalisation des Règles

Les règles sont configurables dans les fichiers `rules/*.py` :

### RetardRules (`rules/retard_rules.py`)
```python
SEUIL_AVANCEMENT_PHYSIQUE = 30  # 30% minimum attendu
SEUIL_TEMPS_CONSOMME = 50       # 50% du temps écoulé
```

### BudgetRules (`rules/budget_rules.py`)
```python
BUDGET_MINIMAL = Decimal('1000000')      # 1 million Ar minimum
DEPASSEMENT_SEUIL = 95                    # 95% du budget
COUT_MAX_PAR_KM = Decimal('500000000')   # 500M Ar/km max
```

### AlerteRules (`rules/alerte_rules.py`)
```python
ECHEANCE_ALERTES = [30, 15, 7, 3, 1]  # Jours avant la fin
BUDGET_SEUILS = [90, 95, 98]          # Pourcentages de consommation
```

## 🔍 Questions supportées par QueryAgent

- "Quels marchés sont en retard ?"
- "Avancement du marché X"
- "Marchés qui se terminent ce mois"
- "Budget total"
- "Budget par région"
- "Quels axes ont le plus de retards ?"
- "Statistiques globales"
- "Marchés par type de financement"
- "Marchés en cours"

## 📊 Admin Django

Les logs et décisions des agents sont consultables dans l'admin Django :
- `/admin/agents/agentlog/`
- `/admin/agents/agentdecision/`

## 🔒 Sécurité

- Tous les endpoints API nécessitent une authentification
- Les agents ne modifient pas les données existantes
- Les décisions sont loggées pour audit

## 🛠️ Développement

### Ajouter un nouvel agent

1. Créer un fichier dans `agents/agents/mon_agent.py`
2. Hériter de `BaseAgent`
3. Implémenter la méthode `run()`
4. Ajouter des règles dans `agents/rules/`
5. Ajouter l'agent à la commande `run_agents.py`

### Exemple de structure d'agent

```python
from ..base_agent import BaseAgent

class MonAgent(BaseAgent):
    def __init__(self):
        super().__init__('mon_agent')
    
    def run(self):
        self.log_action(action="Démarrage")
        
        # Logique de l'agent
        
        return {'resultat': '...'}
```

## 📝 Notes

- Le système ne nécessite pas d'API externe (OpenAI, Mistral, etc.)
- Basé sur des règles et heuristiques configurables
- Toutes les actions sont loggées pour traçabilité
- Les agents peuvent être exécutés indépendamment ou ensemble
