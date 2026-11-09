# Questions supportées par l'agent conversationnel ELALANA

> Agent 100 % déterministe — aucun LLM externe. Les réponses sont générées directement depuis la base de données PostgreSQL du Ministère des Travaux Publics.

---

## 1. Retards

| Question exemple | Variantes acceptées |
|---|---|
| **"Quels marchés sont en retard ?"** | "Liste des marchés en retard", "Chantiers en retard", "Projets en retard", "Travaux en retard" |
| **"Marchés en retard sur la RN 7"** | "Retards sur la RN 2", "Chantiers en retard sur la RNS 5" |
| **"Quels axes ont le plus de retards ?"** | "Axes les plus problématiques", "Routes avec le plus de retard" |

---

## 2. Marchés par axe routier

L'agent reconnaît les formats suivants : `RN 7`, `RN7`, `Route Nationale 7`, `RNS 5`, `RNT 3`, `RNP 4`.

| Question exemple | Variantes |
|---|---|
| **"Marchés sur la RN 7"** | "Chantiers sur la RN 2", "Travaux sur la Route Nationale 13" |
| **"Budget de la RN 4"** | "Montant total sur la RN 7", "Coût de la RNS 5" |

---

## 3. Budget

| Question exemple | Variantes |
|---|---|
| **"Budget total"** | "Montant total", "Budget global", "Coût global", "Somme totale" |
| **"Budget par région"** | "Répartition budgétaire", "Budget dans chaque région" |
| **"Budget de ce marché"** *(après avoir désigné un marché)* | "Montant de ce marché", "Combien coûte ce marché" |
| **"Budget de la RN 7"** | "Montant sur la RN 2" |

---

## 4. Marchés par état / étape

| Question exemple | Variantes |
|---|---|
| **"Marchés en cours"** | "Chantiers en cours", "Marchés actifs", "Travaux en cours" |
| **"Marchés terminés"** | "Projets achevés", "Travaux achevés" |
| **"Marchés qui se terminent ce mois"** | "Échéances ce mois", "Fin ce mois", "Échéances à venir" |
| **"Marchés par financement"** | "Répartition par financement", "Bailleurs de fonds" |

---

## 5. Listes & références

| Question exemple | Variantes |
|---|---|
| **"Tous les marchés"** | "Liste des marchés", "Affiche les marchés", "Voir les marchés" |
| **"Numéros de marchés"** | "Liste des numéros", "Référence des marchés" |
| **"Liste des axes"** | "Axes avec marchés", "Quels axes ont des marchés" |

---

## 6. Détail d'un marché spécifique

Vous pouvez identifier un marché de **trois façons** :

1. **Par numéro** : `"Détail du marché 2024/001"`
2. **Par intitulé** : `"Fiche du marché Réhabilitation RN7 Fianarantsoa"` *(matching flou)*
3. **Par référence contextuelle** *(après une liste)* : `"Détail du premier"`, `"Le 2e"`, `"Le dernier"`, `"Ce marché"`

| Question exemple | Variantes |
|---|---|
| **"Détail du marché [numéro ou nom]"** | "Infos sur ce marché", "Fiche de ce marché", "Description du marché" |
| **"Avancement de ce marché"** | "Où en est ce marché ?", "Progression du marché" |
| **"Budget de ce marché"** | "Montant de ce marché", "Combien coûte ce marché" |
| **"Titulaire de ce marché"** | "Qui est le titulaire ?", "Quelle entreprise ?" |
| **"Ordres de service"** | "OS de ce marché", "Ordre de service de commencement", "Suspension", "Reprise" |

---

## 7. Entreprise / Titulaire

| Question exemple | Variantes |
|---|---|
| **"Marchés attribués à SOCOBAT"** | "Marchés de l'entreprise [nom]", "Chantiers du titulaire [nom]", "Société [nom]" |
| **"Qui est le titulaire de ce marché ?"** | "Quelle entreprise ? ", "Son titulaire" |

---

## 8. Bacs de traversée

| Question exemple | Variantes |
|---|---|
| **"État des bacs"** | "Statut des bacs", "Bacs de traversée", "Franchissements" |

---

## 9. Statistiques globales

| Question exemple | Variantes |
|---|---|
| **"Statistiques globales"** | "Bilan", "Situation globale", "Résumé global", "Overview" |

---

## 10. Conversation multi-tours (questions enchaînées)

L'agent **mémorise le contexte** pendant 10 échanges. Après avoir obtenu une liste ou un marché, vous pouvez enchaîner :

```
Vous  → "Marchés en retard sur la RN 7"
Agent → [liste de 3 marchés]

Vous  → "Détail du premier"         ✅ → fiche du 1er marché de la liste
Vous  → "Son budget"                ✅ → budget de ce marché
Vous  → "Quel est son titulaire ?"  ✅ → titulaire du marché précédent
Vous  → "Ses ordres de service"     ✅ → OS du même marché
Vous  → "Le deuxième"               ✅ → fiche du 2e marché de la liste
Vous  → "Ce chantier en retard ?"   ✅ → vérification du marché courant
```

### Références anaphoriques reconnues

| Expression | Signification |
|---|---|
| "ce marché", "ce projet", "ce chantier" | Dernier marché évoqué |
| "cette route", "cet axe" | Dernier axe évoqué |
| "son budget", "son avancement", "son titulaire", "ses délais", "son OS" | Attribut du dernier marché |
| "celui-ci" | Dernier marché évoqué |
| "le premier", "1er", "n°1" | 1er élément de la dernière liste |
| "le deuxième", "second", "2e", "n°2" | 2e élément |
| "le troisième", "3e" | 3e élément |
| "le dernier", "la dernière" | Dernier élément de la liste |

---

## 11. Axes routiers reconnus

| Format | Exemple |
|---|---|
| `RN [numéro]` | RN 2, RN 7, RN 13 |
| `Route Nationale [numéro]` | Route Nationale 4 |
| `RNS [numéro]` | RNS 5 *(Route Nationale Secondaire)* |
| `RNT [numéro]` | RNT 3 *(Route Nationale Tertiaire)* |
| `RNP [numéro]` | RNP 1 *(Route Nationale Primaire)* |
| `RIP [numéro]` | RIP 2 *(Route d'Intérêt Provincial)* |

---

## 12. Filtres par Région (23 Régions de Madagascar)

L'agent reconnaît directement le nom de n'importe quelle région de Madagascar (ainsi que les anciens chefs-lieux / provinces) :

| Type de question | Formulations reconnues |
|---|---|
| **Chantiers par région** | "Marchés dans Atsinanana", "Quels sont les chantiers en Analamanga ?", "Projets dans la région Boeny", "Marchés à Vatovavy" |
| **Retards par région** | "Marchés en retard dans Analamanga", "Chantiers en retard dans le Vakinankaratra" |
| **Budget par région** | "Budget dans Atsinanana", "Budget des travaux en Analamanga", "Combien coûte les chantiers en Betsiboka ?" |

*Régions supportées :* Analamanga, Vakinankaratra, Itasy, Bongolava, Sava, Diana, Matsiatra Ambony, Amoron'i Mania, Vatovavy, Fitovinany, Ihorombe, Atsimo-Atsinanana, Boeny, Sofia, Betsiboka, Melaky, Atsinanana, Alaotra-Mangoro, Analanjirofo, Atsimo-Andrefana, Androy, Anosy, Menabe.

---

## 13. Recherche par Date et Année d'exercice

L'agent analyse les dates réelles (OS de Commencement, date d'achèvement actualisée, numéro de marché / exercice budgétaire) :

| Type de question | Formulations reconnues |
|---|---|
| **Marchés commencés / lancés** | "Marchés commencés en 2026", "Chantiers débutés en 2023", "Marchés lancés en 2024" |
| **Marchés terminés / prévus** | "Marchés terminés en 2026", "Marchés qui s'achèvent en 2025" |
| **Année d'exercice général** | "Marchés de 2026", "Chantiers en 2024", "Marchés de l'année 2023" |
| **Budget par année** | "Budget des marchés en 2026", "Budget 2024" |

---

## Ce qui n'est pas encore supporté

- Questions sur les **conventions**, **doléances** ou **promesses** politiques
- Notifications / envoi d'e-mails via l'agent chat *(l'approbation des recommandations IA s'en charge)*






