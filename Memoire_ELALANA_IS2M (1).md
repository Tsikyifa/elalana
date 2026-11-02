<!-- Start of picture text -->
INSTITUT SUPERIEUR DES METIERS DE MADAGASCAR<br><!-- End of picture text -->



<!-- Start of picture text -->
o<br>ie \<br>y<br>oa }<br>) 4<br><<br><!-- End of picture text -->

## **INSTITUT SUPÉRIEUR DES MÉTIERS DE MADAGASCAR (IS2M)** 

_Excellence – Professionnalisme – Réussite_ 

**Domaine :** Sciences et technologie 

**Mention :** Mathématiques appliquées et informatique 

**Parcours :** Génie logiciel 

### **MÉMOIRE DE FIN D'ÉTUDES** 

En vue de l'obtention du diplôme de LICENCE 

**ELALANA : CONCEPTION ET RÉALISATION D'UNE APPLICATION WEB DE SUIVI DES TRAVAUX PUBLICS AU MINISTÈRE DES TRAVAUX PUBLICS** 

Impétrant : ANDRIATAHIANA Nomeny Avo Tsiky Ifaliana 

Soutenu le 26 novembre 2026 

**Membres du jury :** 

M./Mme/Dr/Pr [Prénoms NOM], Président 

M./Mme/Dr/Pr [Prénoms NOM], Examinateur 

M./Mme/Dr/Pr [Prénoms NOM], Encadreur professionnel 

M./Mme/Dr/Pr [Prénoms NOM], Encadreur pédagogique 

## **REMERCIEMENTS** 

Avant de présenter ce travail, il est de mon devoir d'exprimer ma profonde gratitude à toutes les personnes qui, par leur soutien, leur bienveillance et leurs conseils, ont contribué à la réalisation de ce projet. 

Mes premiers remerciements vont à **DIEU** , [motif : pour la force, la santé et la persévérance accordées tout au long de ma formation]. 

Je remercie ensuite **Monsieur Soloniaina RAKOTOARIJAONA** , Directeur de l'Institut Supérieur des Métiers de Madagascar - IS2M, [motif]. 

**Monsieur ou Madame [Prénom NOM]** , [fonction : plus haute autorité de la structure d'accueil] du Ministère des Travaux Publics, [motif]. 

**Monsieur Ricky RAZAKARINORO** , Responsable pédagogique de l'Institut Supérieur des Métiers de Madagascar - IS2M, [motif]. 

**Monsieur ou Madame [Prénom NOM]** , Encadreur professionnel ([grade et fonction]), [motif]. 

**Monsieur ou Madame [Prénom NOM]** , Encadreur pédagogique ([grade et fonction]), [motif]. 

J'adresse également ma gratitude à tout le corps enseignant, ainsi qu'à tout le personnel administratif et technique de l'Institut Supérieur des Métiers de Madagascar - IS2M, [motif]. 

Mes remerciements vont aussi à toute l'équipe du Ministère des Travaux Publics, [motif]. Enfin, je remercie mes parents et amis, [motif : pour leur soutien moral constant]. 

i 

## **SOMMAIRE** 

**_<mark>À compléter :</mark>_** _<mark>dans Word, clic droit sur le sommaire puis « Mettre à jour les champs » (ou F9). Le sommaire liste les parties et chapitres ; la table des matières complète est à la fin du mémoire.</mark>_ 

ii 

## **GLOSSAIRE** 

### **A** 

**API (Application Programming Interface) :** Interface qui permet à deux logiciels, ici le frontend et le backend, d'échanger des données selon des règles définies. 

**Authentification :** Procédure qui vérifie l'identité d'un utilisateur avant de lui donner accès à l'application. 

**Avancement :** Progression de la réalisation d'un chantier, exprimée notamment en pourcentage et par des étapes. 

**Axe routier :** Route identifiée par sa désignation et son type (nationale, régionale, communale, etc.), repérée sur son tracé par des points kilométriques. 

### **B** 

**Backend :** Partie serveur d'une application : logique métier, accès à la base de données et exposition des API. 

### **C** 

**CORS (Cross-Origin Resource Sharing) :** Mécanisme qui autorise un site, ici le frontend React, à interroger l'API d'un autre domaine. 

**CRUD :** Opérations de base sur les données : Create, Read, Update, Delete (créer, lire, modifier, supprimer). 

### **D** 

**Django :** Framework web open source écrit en Python, utilisé ici pour développer le backend. **Django REST Framework (DRF) :** Extension de Django qui facilite la création d'API REST : sérialiseurs, vues et permissions. 

### **F** 

**Frontend :** Partie visible d'une application, avec laquelle l'utilisateur interagit dans son navigateur. 

**J** 

**JWT (JSON Web Token) :** Jeton signé, remis à l'utilisateur après connexion, qui prouve son identité à chaque requête envoyée à l'API. 

iii 

### **M** 

**Marché public :** Contrat par lequel l'administration confie à une entreprise l'exécution de travaux, moyennant un financement et un montant déterminés. 

### **O** 

**ORM (Object-Relational Mapping) :** Technique qui permet de manipuler une base de données à travers des objets du langage de programmation. 

### **P** 

**PK (point kilométrique) :** Repère de distance le long d'une route, qui permet de localiser un tronçon et d'en calculer la longueur. 

**PostgreSQL :** Système de gestion de base de données relationnelle open source. 

### **R** 

**React :** Bibliothèque JavaScript pour construire des interfaces utilisateur à base de composants. 

**REST :** Style d'architecture d'API fondé sur le protocole HTTP et des ressources identifiées par des URL. 

### **S** 

**Segment PK :** Tronçon précis d'un axe routier, délimité par un PK de début et un PK de fin. 

**T** 

**TypeScript :** Sur-ensemble typé de JavaScript qui détecte de nombreuses erreurs avant l'exécution. 

**V** 

**Vite :** Outil de build et serveur de développement pour les applications frontend modernes. 

iv 

## **LISTE DES FIGURES** 

**_<mark>À compléter :</mark>_** _<mark>insérez une légende à chaque figure (Références > Insérer une légende), avec titre et source, puis générez la liste (Références > Insérer un tableau des illustrations). Numérotation « Np.No » : 1.1, 1.2… pour la partie I ; 2.1, 2.2… pour la partie II.</mark>_ 

v 

## **LISTE DES TABLEAUX** 

**_<mark>À compléter :</mark>_** _<mark>même méthode, avec l'étiquette « Tableau ».</mark>_ 

vi 

## **LISTE DES ACRONYMES** 

|**Sigle**|**Signification**|
|---|---|
|API|Application Programming Interface|
|CORS|Cross-Origin Resource Sharing|
|CRUD|Create, Read, Update, Delete|
|CSS|Cascading Style Sheets|
|DRF|Django REST Framework|
|HTML|HyperText Markup Language|
|HTTP|HyperText Transfer Protocol|
|IS2M|Institut Supérieur des Métiers de Madagascar|
|JSON|JavaScript Object Notation|
|JWT|JSON Web Token|
|ORM|Object-Relational Mapping|
|OS|_[Ordre de service, à confirmer]_|
|PK|Point kilométrique|
|REST|Representational State Transfer|
|SGBD|Système de gestion de base de données|
|TP|Travaux publics|
|UML|Unified Modeling Language|



vii 

## **INTRODUCTION** 

Les routes forment la base de l'économie et de la vie d'un pays. Elles permettent aux personnes et aux marchandises de circuler. Elles donnent accès aux services essentiels et ouvrent les zones isolées. À Madagascar, les construire, les réparer et les entretenir demande une gestion technique et administrative complexe. Cela mobilise des marchés publics, des équipes de terrain et des services centraux. 

Dans la structure où j’ai fait mon stage, les informations sur les routes, les tronçons, les marchés et les avancements se trouvaient dans des documents papier, des fichiers Excel ou des échanges informels. Cette situation compliquait le suivi de l'état d'avancement des projets. Elle rendait aussi la planification des interventions et la fiabilité des données difficiles. Cela provoquait des retards dans la réalisation des travaux. Il y avait aussi des erreurs de gestion et une mauvaise utilisation des données. 

C'est pour répondre à ce besoin que j’ai fait mon stage de fin d'études au Ministère des Travaux Publics, Direction system d’information, du 17 aôut au 27 novembre. Ce stage a permis de créer ELALANA, une application web de suivi des travaux publics. Nous l'avons développée en 2025-2026 avec Django pour le backend et React pour le frontend. 

Ce mémoire répond à la question suivante. Comment une application web de suivi des travaux, construite avec Django et React, peut-elle centraliser les informations sur les axes routiers, les marchés et les avancements, et améliorer la fiabilité, la traçabilité et l'efficacité de la gestion des infrastructures routières au sein du Ministère des Travaux Publics ? 

L'objectif général est de créer une plateforme web de suivi des travaux publics qui rend la gestion des infrastructures routières plus fiable, plus traçable et plus efficace. Les objectifs spécifiques sont les suivants. Centraliser les informations sur les axes routiers. Organiser les segments par district et par localisation. Suivre les marchés, leurs responsables et leurs calendriers. Suivre les avancements et les étapes de réalisation. Mieux utiliser les données techniques pour aider à la prise de décision. Sécuriser l'accès aux fonctionnalités selon les profils des utilisateurs. 

Selon la structure IMRED de l'IS2M, ce mémoire comporte deux parties. La première, Matériels et méthodes, présente le cadre de l'étude. Elle présente aussi les bases théoriques, les technologies choisies, puis la conception et la réalisation du projet. La seconde, Résultats et discussion, présente l'application obtenue. Elle décrit ses apports, ses limites, ses perspectives et nos recommandations. 

# **Partie I. MATÉRIELS ET MÉTHODES** 

Cette première partie explique les moyens et la démarche utilisés pour réaliser ELALANA. Le premier chapitre présente les matériels. Il décrit le cadre de l'étude, les notions théoriques nécessaires pour comprendre le domaine et les technologies choisies. Le second chapitre détaille les méthodes. Il traite l'analyse besoins, la conception, la réalisation et la validation de l'application. 

## **Chapitre I. 1. MATÉRIELS : cadre de l'étude, fondements théoriques et technologies** 

Ce chapitre inventorie ce sur quoi repose le projet : la structure d'accueil, les notions du domaine des travaux publics et de la digitalisation, puis les outils technologiques utilisés pour développer l'application. 

### **I. 1. 1.     Cadre de l'étude : présentation de la structure d'accueil** 

Cette section situe l'étude dans son cadre institutionnel. Elle présente d'abord le Ministère des Travaux Publics, ses missions et son organisation, puis le déroulement du stage au sein de la direction ou du service qui nous a accueillis. 

#### **_I. 1. 1. 1.     Le Ministère des Travaux Publics_** 

Pour comprendre le cadre du projet ELALANA, il est essentiel de présenter le Ministère des Travaux Publics, qui a servi de terrain d'application à cette étude. Cette présentation s'articule autour de trois axes : 

#### **_a. Historique et missions du Ministère :_** 

**Le Ministère des Travaux Publics** est un département ministériel du gouvernement malgache, dont le siège est à Antananarivo, chargé de la politique de l'État en matière de travaux publics. Conformément au décret n°2021-854 du 25 août 2021, il conçoit, met en œuvre et suit cette politique. 

Ses missions couvrent le développement du secteur routier, avec un plan de développement des infrastructures routières et l'amélioration continue du réseau national, la maîtrise d'ouvrage de la construction, de la réhabilitation et de l'entretien des routes et autres ouvrages, ainsi que les partenariats avec le secteur privé et les organismes nationaux et internationaux. Il veille aussi à la protection du patrimoine routier, au respect des normes techniques et environnementales, et exerce sa tutelle sur les entreprises publiques et organismes rattachés au secteur. Il assure enfin la formation aux métiers des travaux publics. 

#### **_b. Organisation et structures :_** 

Le Ministère est dirigé par le Ministre. Il supervise plusieurs directions. Chacune s'occupe d'un domaine lié aux infrastructures et aux travaux publics. Il compte aussi sur plusieurs organismes rattachés, qui apportent des compétences complémentaires à ses services. 

Le Fonds Routier rassemble les ressources pour financer les travaux routiers. Il vérifie que les contrats signés entre le maître d'ouvrage et les prestataires respectent les règles. Il contrôle les pièces justificatives avant de les envoyer au Trésor. Il fait aussi des visites sur le terrain pour auditer et inspecter les travaux réalisés. Ensuite, il donne des conseils pour améliorer ces travaux.L'Agence Routière travaille pour le Ministère. Elle garde et gère le réseau routier national. Elle aide à faire les travaux de construction, d'aménagement et d'entretien. Elle suit leur déroulement sur les plans technique, administratif et financier. Elle veille aussi à ce que les projets routiers prennent en compte l'environnement. 

Le Laboratoire National des Travaux Publics et du Bâtiment (LNTPB) a plus de soixante ans d'expérience. Il fait des études, des contrôles et des recherches appliquées en génie civil, surtout en mécanique des sols, en géotechnique et en contrôle de la qualité des matériaux. L'Institut National de l'Infrastructure (ININFRA), un établissement public lié techniquement au Ministère, s'occupe de la formation professionnelle continue des opérateurs du bâtiment et des travaux publics. Il propose aussi ses services à d'autres secteurs. 

Ces organismes travaillent avec les directions du Ministère. Ils s'assurent de la qualité et du 

bon déroulement des projets d'infrastructures publiques. La figure 1.1 montre l'organigramme. 



<!-- Start of picture text -->
SOENERAL<br>— me Do<br>pe C= —<br>= oo<br>—<br><!-- End of picture text -->

**_Figure 1.1 : Organigramme du Ministère des Travaux Publics_** 

Source : Décret n°2021-0854 du 25 août 2021 fixant les attributions du Ministre des Travaux Publics ainsi que l'organisation générale de son Ministère 

#### **_c. Le service d’accueil et le cadre de la mission :_** 

Mon stage s'est déroulé à la **Direction des Systèmes d'Information (DSI)** du Ministère des Travaux Publics. Cette direction est rattachée au Secrétariat Général, qui coordonne les directions, les organismes sous tutelle et les services des travaux publics. Selon l'article 17 du décret n°20210854, la DSI veille à l'utilisation des technologies de l'information et de la communication dans la gestion des travaux publics. Elle apporte un appui technique aux structures du Ministère, gère les informations relatives aux travaux publics et met en place des bases de données pour informatiser ses services. Elle assure aussi le développement et la maintenance des logiciels et des équipements informatiques, et gère le Centre d'information et d'Accueil ainsi que le Centre de Documentation et d'Archivages. Elle s'organise en trois services : le Service des Systèmes d'informations, le Service des réseaux et des innovations technologiques, et le Service de la maintenance. 

C'est dans ce cadre que s'inscrit ma mission. Le suivi des travaux reposait sur des 

informations dispersées entre des documents papier, des fichiers Excel et des échanges informels, ce qui rendait difficiles le suivi de l'avancement et la fiabilité des données. Nous avons été chargés de concevoir et de développer ELALANA, une application web de suivi des travaux qui centralise ces informations dans une base de données, en cohérence avec la mission d'informatisation de la DSI. 

#### **_I. 1. 1. 2. Déroulement du stage_** 

Mon stage de fin d'études a eu lieu à la Direction des Systèmes d'Information du Ministère des Travaux Publics. Il a duré trois mois et demi, du 17 août au 27 novembre 2026. Monsieur/Madame [Prénom NOM], [fonction de l'encadreur professionnel, ex: Ingénieur en informatique à la DSI], m'a accompagné pendant tout le projet ELALANA. Du côté de l'école, Monsieur/Madame [Prénom NOM], encadreur pédagogique à l'IS2M, a veillé au respect des exigences académiques et méthodologiques. 

Dès mon arrivée, j'ai rejoint l'équipe de la DSI comme développeur web. Nous avons organisé le travail autour de réunions régulières avec mon encadreur professionnel. Cela m'a permis de valider les étapes importantes du projet et de modifier les fonctionnalités selon les besoins du Ministère. Le travail a avancé petit à petit, en suivant une méthode par étapes. Cela a rendu plus facile l'intégration des retours des utilisateurs finaux. 

Le déroulement de ma mission s'est structuré en plusieurs phases distinctes, correspondant aux étapes classiques d'un projet de développement logiciel : 

• **Une phase d'analyse et de conception (août à septembre):** J'ai commencé par 

m'immerger dans le service pour comprendre son fonctionnement et les difficultés liées à la gestion des travaux publics. Cette étape a inclus des entretiens avec les agents de la DSI et l'étude des documents existants, comme les fichiers Excel et les rapports papier. J'ai ensuite rédigé le cahier des charges et modélisé les données. J'ai utilisé des diagrammes UML et un modèle conceptuel de données pour définir l'architecture de l'application. 

• **Une phase de développement a eu lieu de septembre à octobre:** C'est le centre de ma 

mission. J'ai développé le backend de l'application avec Django et Django REST Framework. J'ai mis en place les modèles de données, les API REST et les règles métier, comme le calcul automatique des longueurs et la validation des chevauchements de segments. En même temps, j'ai développé 

l'interface utilisateur avec React et TypeScript. J'ai fait en sorte de créer une expérience simple et claire pour les agents. 

• **Une phase de tests et de validation (Novembre):** Une fois les fonctionnalités principale développées, j'ai fait des tests fonctionnels pour corriger les anomalies. J'ai organisé des séances de démonstration avec mon encadreur professionnel et les futurs utilisateurs. Cela a permis d'ajuster certains détails et de vérifier que l'application répondait bien aux attentes du Ministère. 

• **Une phase de rédaction et de finalisation a eu lieu (novembre)** Pendant que je faisais 

les tests, j'ai écrit ce mémoire. J'ai aussi préparé la documentation technique de l'application, comme le guide d'utilisation et le manuel d'installation. Cela doit aider les équipes de la DSI à prendre en main l'application. 

Ce stage a donc été une expérience riche. J'ai pu prendre part à toutes les étapes de la vie d'un projet informatique, de l'analyse du besoin à la mise en production. J'ai aussi travaillé avec une équipe aux profils variés. 

### **I. 1. 2. Cadre théorique** 

La compréhension du projet ELALANA nécessite de définir les notions fondamentales qui structurent le domaine des travaux publics et de la gestion de l'information. Cette section pose les bases conceptuelles de l'étude, en clarifiant le vocabulaire technique utilisé dans le suivi des infrastructures routières, en expliquant les principes de la digitalisation administrative, et en présentant l'architecture des applications web modernes. 

#### **_I. 1. 2. 1. Le suivi des travaux routiers : vocabulaire et logique de gestion_** 

Le suivi des infrastructures routières repose sur un ensemble de repères techniques et administratifs. Le premier de ces repères est l'axe routier. Il s'agit d'une voie de communication identifiée par sa désignation et sa catégorie, comme route nationale, régionale ou communale. Sur cet axe, on localise les interventions avec les points kilométriques, ou PK. Ces points servent de marqueurs de distance. Un segment PK est donc une portion de route délimitée par un PK de début et un PK de fin. Cela permet de calculer sa longueur exacte et de définir précisément la zone concernée par les travaux. 

La réalisation de ces travaux fait partie d'un marché public. C'est un contrat administratif où l'État demande à une entreprise d'effectuer des travaux. L'entreprise reçoit un financement fixe et doit respecter un calendrier précis. Le suivi de l'avancement mesure, étape par étape, l'évolution réelle du 

chantier par rapport aux prévisions. Pour que ce suivi marche bien, il faut regrouper et rendre faciles à consulter les informations techniques comme la localisation et la longueur, ainsi que les informations administratives comme le marché, le financement et le responsable. Quand ces données sont dispersées, comme c'était le cas avant ELALANA, cela provoque des erreurs et des retards. 

#### **_I. 1. 2. 2. La digitalisation comme levier de modernisation administrative_** 

La digitalisation de l'administration ne se limite pas à scanner des documents papier. Elle demande de changer les façons de travailler. Elle remplace les échanges informels d'informations par des systèmes centralisés et qu'on peut suivre. Dans le secteur public, ce changement a plusieurs buts. Il aide à rendre les données plus fiables. Il rend aussi le partage d'informations entre les services plus simple. Il permet de prendre des décisions plus vite. 

Pour une administration comme le Ministère des Travaux Publics, la digitalisation représente un enjeu stratégique. Elle permet de passer d'une gestion réactive, où les problèmes sont traités après coup, à une gestion proactive. Les données permettent d'anticiper les besoins et de planifier les interventions. L'application ELALANA s'inscrit dans cette démarche. Elle vise à créer une source unique de vérité pour les données relatives aux axes, aux marchés et aux avancements. Cela permet de réduire les erreurs manuelles et de renforcer la transparence. 

#### **_I. 1. 2. 3. Les applications web et l'architecture client-serveur_** 

ELALANA est une application web. Cela veut dire qu'on peut y accéder avec un navigateur internet. Il n'est pas nécessaire de l'installer sur l'ordinateur de l'utilisateur. Sur le plan technique, elle fonctionne avec une architecture client et serveur. Le "client" désigne l'interface visible par l'utilisateur, appelée le frontend. Le "serveur", ou backend, s’occupe de la logique métier. Il traite les requêtes et échange avec la base de données. 

Dans les applications modernes, cette séparation est souvent renforcée par l'utilisation d'une API REST. Ce système de règles permet au frontend et au backend de communiquer de façon standard. Ils échangent des données au format JSON. Cette approche offre beaucoup de souplesse. Elle permet de faire évoluer l'interface utilisateur et la logique serveur séparément. Elle rend aussi les données accessibles à d'autres applications, comme une application mobile. Des mécanismes d'authentification, comme les jetons JWT (JSON Web Token), protègent ces échanges. Ils font en sorte que seul un utilisateur autorisé puisse accéder aux données. 

### **I. 1. 3. Les technologies utilisées** 

Le développement d'ELALANA a demandé de choisir un ensemble cohérent de technologies, capable de répondre aux besoins de fiabilité, de sécurité et de montée en charge du 

projet. L'architecture choisie sépare clairement le backend, qui gère la logique métier et les données, du frontend, qui s'occupe de l'interface utilisateur. Cette section présente les outils choisis pour chaque partie de l'application et explique ces choix. 

#### **_I. 1. 3. 1. Le backend : Python, Django et PostgreSQL_** 

Pour la partie serveur, nous avons choisi le langage Python et le framework Django. Nous avons retenu Django pour plusieurs raisons. D'une part, il offre un bon niveau de sécurité. Cela est essentiel pour une application qui traite des données administratives sensibles. D'autre part, son ORM, ou Object-Relational Mapping, permet de gérer la base de données avec des classes Python. Cela rend le développement beaucoup plus simple et réduit les risques d'erreur. Enfin, son organisation en applications indépendantes convient bien à un projet structuré en domaines fonctionnels distincts, comme la gestion des axes, des marchés et des avancements. 

Pour exposer les données sous forme d'API REST, nous avons utilisé Django REST Framework (DRF). Cette extension de Django offre des outils utiles pour créer des sérialiseurs. Ceuxci transforment les objets Python en JSON. Elle permet aussi de créer des vues qui gèrent les requêtes HTTP. Elle gère aussi des permissions qui contrôlent l'accès aux données. Les données sont stockées dans PostgreSQL. Ce système de gestion de base de données relationnelle est connu pour sa fiabilité. Il peut gérer des données techniques structurées. 

Trois bibliothèques complémentaires ont été intégrées au backend : 

- **django-filter :** pour filtrer les listes plus précisément, par exemple, filtrer les marchés par axe ou par année. 

- **django-cors-headers :** pour que le frontend React, situé sur un autre domaine, puisse demander des informations à l'API. 

- **django-import-export:** aide à simplifier l'import et l'export de données en format Excel ou CSV. Ce besoin revient souvent dans les administrations. 

L'authentification des utilisateurs se fait avec des jetons JWT (JSON Web Token) et des cookies sécurisés. Cela garantit que seules les personnes autorisées peuvent accéder aux fonctionnalités de l'application. 

**_<mark>À compléter :</mark>_** _<mark>votre document contient deux listes de bibliothèques (l'une avec django-allauth, dj-rest-auth et les icônes Lucide / Phosphor, l'autre sans). J'ai retenu la plus récente. Ajoutez celles que vous utilisez réellement.</mark>_ 

#### **_I. 1. 3. 2. Le frontend : React, TypeScript et Vite_** 

Pour la partie visible de l'application, nous avons choisi React, une bibliothèque JavaScript créée par Meta. React permet de construire des interfaces utilisateur avec des composants réutilisables. Cela rend le code plus modulaire et plus facile à maintenir. Il offre aussi une expérience utilisateur fluide avec des mises à jour dynamiques de l'interface sans recharger la page. 

React fonctionne avec TypeScript, un sur-ensemble typé de JavaScript. TypeScript aide à trouver beaucoup d’erreurs pendant le développement, avant que le code ne s’exécute. Cette précision est très utile pour un projet qui contient beaucoup de données techniques. Une simple erreur de type peut causer des problèmes. 

Pour le build et le serveur de développement, nous avons utilisé Vite. Cet outil est très rapide. Cela a beaucoup accéléré les cycles de développement et de test. Enfin, la mise en page repose sur Bootstrap et des feuilles de style personnalisées. Cela permet d'avoir une interface claire, responsive et adaptée à la gestion de données complexes. 

#### **_I. 1. 3. 3. Synthèse des choix techniques_** 

Le tableau 1.1 résume le rôle de chaque technologie dans le projet et les raisons de son choix. 

**Tableau 1.1 : Technologies utilisées et justification des choix** 

|**Technologie**|**Rôle dans le projet**|**Justification du choix**|**Alternatives**<br>**possibles**|
|---|---|---|---|
|Python / Django|Backend, modèles,<br>logique métier|Performance, sécurité, simplicité de<br>modélisation des données|Flask, FastAPI|
|Django REST<br>Framework|API REST|Sérialiseurs, vues et permissions prêts à<br>l'emploi|_[à confirmer]_|
|PostgreSQL|Stockage des données|Base relationnelle adaptée à des<br>données techniques structurées|MySQL|
|React|Interface utilisateur|Interface moderne, interactive et simple<br>à manipuler|Vue.js, Angular|
|TypeScript|Fiabilité du code<br>frontend|Typage qui limite les erreurs et facilite<br>la maintenance|JavaScript|
|Vite|Build et développement|Serveur de développement rapide|_[à confirmer]_|
|Bootstrap / CSS|Mise en page<br>|Interface fluide et claire<br>_Source : Auteur_|_Tailwind / CSS_|



## **Chapitre I. 2. MÉTHODES : conception et réalisation de l'application** 

Ce chapitre décrit la démarche méthodologique suivie pour concevoir et réaliser ELALANA. Il présente d'abord l'analyse de l'existant et l'identification des besoins, puis la démarche de 

développement adoptée, la modélisation des données, l'architecture de l'application, et enfin les aspects liés à la réalisation et à la validation. 

### **I. 2. 1. Analyse de l'existant et des besoins** 

Avant de développer une solution, il est indispensable de comprendre le contexte dans lequel elle va s'insérer. Cette section présente l'analyse de la situation existante au sein du Ministère, puis les besoins des différents acteurs concernés. 

#### **_I. 2. 1. 1. Analyse de l'existant_** 

Avant qu’ELALANA soit mis en place, la gestion des travaux publics à la DSI se faisait avec des méthodes manuelles et dispersées. Les informations sur les axes routiers, les segments PK, les marchés et les avancements étaient notées sur des documents papier, dans des fichiers Excel ou transmises par des échanges informels comme des courriels ou des appels téléphoniques. Cette organisation avait plusieurs limites. 

Premièrement, l'absence de base de données centralisée rendait difficile la recherche rapide d'une information fiable. Les agents devaient souvent chercher des données dans plusieurs fichiers. Cela créait un risque d'incohérence entre les sources. Deuxièmement, le suivi de l'avancement des travaux était pénible. Il n'existait pas d'outil pour voir l'état d'un chantier ou pour calculer automatiquement des indicateurs de progression. Troisièmement, la traçabilité des interventions et des marchés était faible. Cela compliquait les audits et la coordination entre les services. 

Ces observations ont défini les priorités du projet. Il fallait avoir une seule source de données fiables. Il fallait aussi rendre l'état des travaux visible et garder une trace des interventions et des marchés. 

#### **_I. 2. 1. 2. Acteurs et besoins_** 

La solution s'adresse principalement aux acteurs chargés de la gestion des travaux publics. Le tableau 1.2 résume leurs besoins. 

##### **Tableau 1.2 : Acteurs de l'application et besoins principaux** 

|**Acteur**|**Besoins principaux**|**Périmètre d’accès**|**Besoin principaux**|
|---|---|---|---|
|Administrateur|Administration<br>générale de la<br>plateforme|Accès complet à toutes les<br>données et à tous les modeles, y<br>compris la gestion des<br>utilisateurs|Gérer les comptes et les rôles,<br>affecter les utilisateurs à des<br>groupes et à des périmètres,<br>superviser l'ensemble du<br>système|
|Chef de projet|Responsable d’un ou<br>plusieurs marchés<br>attribués|Uniquement les marchés, projets<br>et éléments liés à son périmètre<br>(axe, route, projet)|Suivre l'avancement de ses<br>marchés, saisir et modifier les<br>données d'avancement,<br>visualiser les informations de<br>son périmètre|
|DRTP /<br>Gestionnaire de<br>référence|Gestion des<br>référentiels techniques<br>et des données de base|Données de base, projets,<br>référentiels et marchés liés à son<br>périmètre|Gérer les axes, les PK, les bacs<br>de traversée, les conventions<br>de programme, et consulter les<br>marchés associés|
|Visiteur|Consultation et<br>pilotage stratégique|Vue globale, tableaux de bord,<br>cartographie et rapports|Consulter les synthèses,<br>visualiser les données de suivi<br>sans modification, accéder à la<br>cartographie|



_Source : Auteur_ 

Au-delà de ces besoins fonctionnels, l'application doit aussi répondre à des exigences non fonctionnelles. La sécurité est essentielle. L'accès aux données dépend de l'affectation de l'utilisateur à un marché, un projet ou un axe, ainsi que du groupe auquel il appartient. L'interface doit rester simple à utiliser et fluide. La navigation doit s'adapter au rôle de chaque utilisateur. La traçabilité des interventions et une organisation modulaire qui facilite la maintenance et l'extension sont aussi des exigences importantes. 

#### **_I.2.1.3. Modélisation des données_** 

### **I. 2. 2. Démarche de développement** 

Le projet a été développé en progressant étape par étape. Nous avons parfois dû revenir en arrière. Au lieu de suivre un modèle linéaire, où chaque phase est validée avant de passer à la suivante, nous avons choisi des cycles courts. Cela nous a permis de recevoir souvent les retours des utilisateurs et d'ajuster les fonctionnalités au fur et à mesure. 

La démarche s'est faite en plusieurs étapes. Elle a commencé par l'étude du besoin métier, avec des entretiens auprès des agents de la DSI et l'examen des documents existants. Cette étape a permis d'écrire un cahier des charges fonctionnel et de modéliser les données. Les modèles Django ont été développés ensuite. Puis, les API REST ont été créées. En même temps, l'interface frontend a été faite avec React. L'intégration du frontend avec le backend a permis de valider le fonctionnement et de corriger les écarts. Des améliorations ont été faites au fur et à mesure, selon les retours de l'encadreur professionnel et des utilisateurs. 

Cette méthode répétée a structuré le développement. Elle a permis d'ajuster la solution aux vrais besoins de gestion des travaux. Cela a aussi réduit les risques d'erreurs graves. 

### **I. 2. 3. Conception** 

#### **_I. 2. 3. 1. Modélisation des données_** 

Le système repose sur plusieurs modèles de données essentiels à la gestion des travaux, qui structurent les besoins techniques et administratifs du domaine routier. Le tableau 1.3 les présente. 

**Tableau 1.3 : Principaux modèles de données** 

|**Modèles**|**Rôle**|**Données principales**|
|---|---|---|
|Localisation|Base géographique du<br>système|Province, région, district|
|Axe|Infrastructure routière|Désignation, type (nationale, régionale, communale,<br>etc.), description, longueur totale, départ et fin selon les<br>districts, utilisateur responsable (attache_suivi)|
|Segment PK|Portion d’un axe routier|PK de début et de fin, district traversé, lieux de début et<br>de fin, longueur calculée automatiquement|



|**Modèles**|**Rôle**|**Données principales**|
|---|---|---|
|Marché|Contrat lié aux travaux|Numéro, axe concerné, description, catégorie,<br>responsable institutionnel, mode de financement,<br>montant, tiers et titulaire, dates d'ordonnancement et de<br>délai|
|Avancement / Média|Suivi de l'évolution des<br>travaux|Situation actuelle, pourcentage d'avancement, étapes<br>clés, observations, photos et pièces jointes|
|Convention<br>Programme|Cadre administratif des<br>travaux|Glisse, OS, Bac (à préciser selon votre modèle)|



_Source : Auteur_ 

Les relations entre ces modèles sont les suivantes. Un axe est découpé en plusieurs segments PK (relation un-à-plusieurs). Un marché est rattaché à un axe spécifique. Un avancement est lié à un marché, et peut contenir plusieurs médias (photos, pièces jointes). Ces relations garantissent la cohérence des données et permettent de naviguer facilement entre les différentes informations. 

**Figure 1.2 : Diagramme de cas d’utilisation général** 



<!-- Start of picture text -->
2 Suivi<br>des travaux<br>CO sureties<br>avancerents<br>SaisieTavancement! modifier<br>(périmatreChef@Ade assignéy<Iprojet ordeniSulvre essevice“<br>~<br>marchesconsultees asignés<br>“Administration systéme<br>f ‘tres<br>¢<br>Administrateurface |<br>(systeme) “Comune<br>7 3. Référentiels<br>@ et données métier<br>G 4 a /ConsuterVannuaire _/<br>Tousous lesles cas dutlisutilis tion a ti supposent t lecturevereetetage)<br>‘une authentification préalable. “ plowsge<br>y comprisLLadministrateur uiisateurs eta paramétresun acces complet techniques. | GérerCorer ests anes<br>as<br>Dashboard,ChefdeAvancement,Cartographieprojet: menulimité& ¢ GéreresettronconsPx<br>surson périmétre uniquement, GestionnaireRTP? ee<br>de referent<br>C “Getraversée<br>SS eens<br>Usiisateurq p z<br>outhenn tesa comnions<br>7 Accés et navigation<br>a SauthentifierConsuttere ><br>Deshooard<br>CartographicConsuter<br>a (Vote menla<br>{selon<br>son rate)<br><!-- End of picture text -->

_Source : Auteur_ 

**Figure 1.2 : Diagramme de cas d’utilisation général** 



<!-- Start of picture text -->
ile<br>Geographieet réseau rower er<br>Locasaton ew<br>= cone tig<br>‘prone | ema sing<br>seg:‘oe—erum —oxsne‘oteseg<br>Li f<br>\ issiperseboo<br>|\\__\ \ as feinafpai.|<br>|| ® A ae of ongGroupe| ope ‘ in .<br>4 WUD<br>ne TEeaesy feeIseat ||=[naar(loon eee<br>ce |<br>eatencoe al|_| [ann ri rare<br>Spimidonme || | (5<br>[ ‘\ ———————————— eee<br>| P< eea<br>)\|| | | \ rereronanve \ \\<br>\ || ‘ helelve songeal \\<br>|| || Tabi deste ‘atee ting oeof<br>) | ——= —Caracrstues | _Comvernenroganme<br>\/ } z eperseerner | [eum<br>oo eum seen eg “ac eg<br>[rose]eum ‘ Suan‘nmeatchesg seeps:emcee enan sregorenenore ar)“<br>‘pe il ‘coepreenmoy s wovesemorageic oerOa noes<br>‘eked resp en nage nee shee ek srg sear eu<br>treywaaay-ssechore string ‘tre‘oer+05 come sey datera —‘wetortestrg‘rchef bac‘pb sting —{ ‘bates|islongueur: decimal eebiel‘telephone! seysting |<br>longer deinal pe cmet—| ele pseu rum slong rate:ecinl satasap.sng<br>‘sua en oe ssrepserjeciepr teste “aaapp sg<br>Troe ‘etl fracemer: sg ‘bre passe,ct eer aude, sera<br>‘on fers sng bepress ‘moran deer | a<br>eo! ——taterenretep— sera shat: inal<br>éljee ut en "elecseabacenm Trawaededeine‘ e s ine |<br>atajone ag omenrien goede<br>], \ Seceweenngy |<br>/ \ [ere‘Nema ca<br>/ \ veal on<br>‘Topco<br>// \ \ vue<br>/ \ \<br>/ \ ‘dateorcreate: datetime |<br>// \ \ jie rone<br>/ \ \<br>res k vancemens ‘oresserie \\<br>// ci A“ieee \ \<br>a/Lau L__«er ist \\<br>rata) apart \<br>vawo | (recenftgert)snencoentpig decal stewed‘peone o —\___, _==)|<br>eel casio pe Ld déterminert tat éexécuton du marché. ave es autres eri.<br>secon)“ “arr<br>acefeosaa ap {eerelu‘+cean()  serenesuperar: imagerbeer<br>a<br>edo<br>ew<br>er<br>‘a‘gragtne<br><!-- End of picture text -->

#### **_I. 2. 3. 2. Architecture de l'application_** 

ELALANA repose sur une architecture client-serveur avec une séparation claire entre le frontend et le backend. Ce choix architectural, courant pour les applications web modernes, permet de faire évoluer l'interface utilisateur et la logique métier de manière indépendante, tout en garantissant la sécurité et la cohérence des données. 

#### **_a. Le frontend : une interface réactive et adaptée aux rôles_** 

Le frontend, développé avec React et TypeScript, est l'interface que les utilisateurs voient et utilisent. Il fonctionne dans le navigateur de l'utilisateur et parle avec le backend en utilisant des requêtes HTTP. Le code frontend est organisé pour être modulaire et facile à maintenir. Le dossier src est rangé par domaine fonctionnel. Le dossier api regroupe les fonctions qui appellent les points de terminaison de l'API. Pages contient les composants principaux pour chaque écran, comme AvancementView.tsx ou UserManagementPage.tsx. Components héberge les composants réutilisables, par exemple les boutons, les formulaires ou les barres de navigation. Routes gère la navigation avec React Router. Types définit les types TypeScript pour les données. Styles contient les feuilles de style. 

Un point important de l'architecture frontend est la gestion des accès selon les rôles. Le menu de navigation (Sidebar.tsx) et les routes de l'application (AppRoutes.tsx) dépendent du rôle de l'utilisateur. Par exemple, un Chef de projet ne voit que les menus "Dashboard", "Avancement" et "Cartographie". Un Administrateur a aussi un menu pour gérer les utilisateurs. Cette logique fait en sorte que chaque utilisateur a une interface adaptée à son travail. Cela réduit les risques d'erreur et améliore la sécurité. 

#### **_b. Le backend : une API REST sécurisée et métier_** 

Le backend, construit avec Django et Django REST Framework (DRF), est le centre de l'application. Il propose une API REST qui sert de point d'entrée unique pour toutes les données. Cette API gère les règles métier, contrôle les droits d'accès et stocke les données dans PostgreSQL. 

L'architecture backend repose sur plusieurs applications Django indépendantes. Cela rend le système modulaire. L'application travaux gère les modèles pour les axes, les segments PK, les marchés et les avancements. L'application users s'occupe des comptes utilisateurs et des groupes de permissions. La configuration générale du projet se trouve dans le dossier TPAPP/TPAPP. 

La sécurité joue un rôle clé dans cette architecture. L'authentification utilise des jetons JWT (JSON Web Token) ou des cookies sécurisés. Chaque requête envoyée à l'API doit contenir un jeton valide. Le serveur vérifie ce jeton avant de donner accès aux données. En plus, des permissions personnalisées (présentes dans TPAPP/travaux/mixins.py ou permissions.py) filtrent 

les données selon le rôle de l'utilisateur. Par exemple, la règle métier axe.attache_suivi = utilisateur fait en sorte qu'un chef de projet ne peut voir que les marchés et les axes qui lui sont attribués. La configuration CORS (Cross-Origin Resource Sharing) permet aussi au frontend React, hébergé sur un autre domaine, de faire des requêtes à l'API en toute sécurité. 

#### **_c. Le stockage des médias et des fichiers_** 

Les photos et les pièces jointes liées aux avancements des travaux ne sont pas stockées dans la base de données PostgreSQL. Elles sont enregistrées dans un espace de stockage dédié, le dossier media, géré par Django. L'API renvoie ensuite les URL de ces fichiers, que le frontend peut afficher ou télécharger. Cette séparation permet de ne pas alourdir la base de données et de faciliter la gestion des fichiers. 

#### **_d. Synthèse de l'architecture_** 

_[Figure 1.4 : Architecture globale d'ELALANA, à insérer]_ 

_Source : Auteur_ 

Le schéma ci-dessus montre l’architecture globale d’ELALANA. Il met en avant les échanges entre les différentes couches : le navigateur de l’utilisateur (frontend React), l’API REST (backend Django), la base de données PostgreSQL et l’espace de stockage des médias. Ce schéma aide à comprendre comment une requête utilisateur, comme l’ajout d’un avancement, est traitée. Elle part du frontend. L’API la valide en appliquant les règles métier et les contrôles d’accès. Ensuite, la requête est enregistrée dans la base de données ou dans l’espace de stockage. 

Cette architecture, faite de modules et sûre, permet à ELALANA de répondre aux demandes du Ministère en termes de fiabilité, de traçabilité et de performance. 

### **I. 2. 4. Réalisation** 

Cette section présente l'organisation concrète du code et les règles métier qui garantissent le bon fonctionnement de l'application. Elle décrit successivement la structure du backend, celle du frontend, les règles de validation des données, et les mécanismes de sécurité mis en place. 

#### **_I. 2. 4. 1. Organisation du backend_** 

Le dépôt est organisé en deux grands ensembles : le backend Django, placé dans le dossier TPAPP, et le frontend React, placé dans le dossier frontend. Le backend comprend le dossier TPAPP/TPAPP, qui porte la configuration générale du projet (settings, URLs, WSGI), et l'application travaux, qui gère les axes, les marchés, les localisations et les avancements. 

Chaque domaine fonctionnel est organisé autour d'un ensemble cohérent de modèles et de vues. Par exemple, le modèle Axe est défini dans TPAPP/travaux/models.py, avec ses champs (désignation, type, description, longueur totale, attache_suivi) et ses relations (clé étrangère vers Localisation, relation un-à-plusieurs vers PK). Les vues API correspondantes sont définies dans TPAPP/travaux/views.py, et les sérialiseurs dans TPAPP/travaux/serializers.py. Cette organisation modulaire facilite l'extension et la maintenance du projet. 

Le dossier media stocke les fichiers et les images liés aux travaux. Les photos et pièces jointes des avancements y sont enregistrées, et l'API renvoie les URL correspondantes au frontend. 

#### **_I. 2. 4. 2. Organisation du frontend_** 

Le dossier src du frontend est organisé par rôle et par domaine fonctionnel. Le dossier api regroupe l'accès aux endpoints (par exemple, travaux.api.ts pour les appels liés aux marchés et aux avancements). Le dossier pages contient les pages de l'application, comme AvancementView.tsx pour le suivi de l'avancement ou CartographieView.tsx pour la cartographie. Le dossier components héberge les composants réutilisables, notamment le Sidebar.tsx (barre de navigation) et le Header.tsx. Le dossier routes gère la navigation via AppRoutes.tsx. Le dossier types contient le typage TypeScript, et le dossier styles les styles applicatifs. 

Cette organisation sépare l'accès aux données, l'affichage et la navigation, ce qui facilite la maintenance. Par exemple, le composant Sidebar.tsx filtre les menus en fonction du rôle de l'utilisateur : un chef de projet ne voit que les menus "Dashboard", "Avancement" et "Cartographie", tandis qu'un administrateur a accès à un menu supplémentaire pour la gestion des utilisateurs. 

#### **_I. 2. 4. 3. Règles métier et validation des données_** 

Plusieurs règles garantissent la cohérence des données techniques. Le système calcule automatiquement la longueur de chaque segment à partir de ses PK de début et de fin. Cela évite les erreurs de saisie. Il vérifie aussi les chevauchements entre les segments d'un même axe pour qu'un tronçon ne soit pas décrit deux fois. Ces contrôles donnent une meilleure précision dans le suivi des interventions sur le terrain. 

Une autre règle métier importante concerne la visibilité des données. Le chef de projet ne voit pas tous les marchés du système. Il voit seulement les marchés qui lui sont attribués et le contexte fonctionnel associé, comme l’axe, la route ou le projet. Cette règle est mise en place côté backend, dans TPAPP/travaux/mixins.py, grâce à la logique axe.attache_suivi = user. Cela garantit que le filtrage des données s’applique de façon sécurisée, peu importe le client qui interroge l’API. 

Vous pouvez ajouter d'autres vérifications sur les marchés et les avancements. Par exemple, il est possible de vérifier que la date de fin d'un marché vient après sa date de début, ou que le pourcentage d'avancement se situe entre 0 et 100. Ces règles se trouvent dans les sérialiseurs ou les modèles Django. 

#### **_I. 2. 4. 4. Sécurité et authentification_** 

Des mécanismes de sécurité essentiels à un usage administratif ont été mis en place. Les utilisateurs sont authentifiés par jetons JWT ou par cookies, et l'accès aux fonctionnalités est géré selon les droits de chacun. Les API sont protégées, la configuration CORS limite les origines autorisées à les interroger, et les informations sensibles sont gérées par des variables d'environnement plutôt qu'écrites dans le code. 

La gestion des utilisateurs repose sur les groupes Django et non sur une simple colonne role dans la table utilisateur. Les rôles actifs du système sont limités à admin, chef_de_projet, drtp et visiteur. Cette approche permet une administration fine des droits et une meilleure traçabilité des accès. Un écran d'administration des utilisateurs (UserManagementPage.tsx) permet à l'administrateur de gérer les comptes, d'affecter les utilisateurs à des groupes et de définir leurs périmètres d'accès. 

#### **_I. 2. 4. 5. Déploiement de l’application_** 

La mise en production d'ELALANA a eu lieu sur un hébergement mutualisé qui utilise l'interface cPanel. Cet outil de gestion de serveur web est largement utilisé pour les applications PHP et Python. Le déploiement a demandé plusieurs étapes de configuration pour assurer un fonctionnement stable et sûr. 

La première étape a été de préparer l'environnement serveur. Sur cPanel, nous avons utilisé l'outil "Setup Python App" pour créer une application Python dédiée à ELALANA. Cela a permis de choisir la version de Python demandée. Nous avons aussi mis en place un environnement virtuel (virtualenv) séparé. Enfin, nous avons indiqué le point d'entrée de l'application. Il s'agit du fichier passenger_wsgi.py généré par cPanel. 

Ensuite, nous avons copié le code source du backend sur le serveur. Nous avons utilisé le gestionnaire de fichiers de cPanel. Nous avons installé les dépendances Python avec pip. Nous avons créé la base de données PostgreSQL via l'interface cPanel. Les paramètres de connexion ont 

été configurés dans le fichier settings.py du projet Django. Nous avons fait attention à ne pas exposer les informations sensibles. 

Pour le frontend, nous avons créé une version de production optimisée de l'application React en utilisant la commande npm run build. Nous avons placé les fichiers statiques générés (dossier build ou dist) dans un dossier accessible par le serveur web, par exemple public_html. La configuration du serveur web, grâce au fichier .htaccess sur cPanel, a permis de rediriger les requêtes vers l'index de l'application React et de servir les fichiers statiques rapidement. 

Enfin, la configuration CORS a été changée pour permettre au domaine de production du frontend de communiquer avec l'API du backend. Les fichiers médias, comme les photos et les pièces jointes, ont été stockés dans un dossier réservé sur le serveur. Les URL associées ont été réglées dans Django. Ce déploiement a rendu ELALANA accessible en ligne, dans un environnement sûr et qui répond aux besoins du Ministère. 

### **. 2. 5. Tests et validation** 

#### **_I. 2. 5. 1.Démarche de test_** 

La démarche de test s'est faite en plusieurs étapes, avec une approche progressive. Nous avons d'abord fait des tests unitaires sur les modèles et les API. Ensuite, nous avons fait des tests d'intégration pour vérifier la communication entre le frontend et le backend. Enfin, nous avons effectué des tests fonctionnels avec les utilisateurs finaux. Nous avons aussi mené des tests de performance pour trouver et corriger les problèmes de lenteur, surtout lors des opérations d'ajout ou de suppression d'avancements. 

#### **_I. 2. 5. 2.Tests unitaires et tests d’intégration_** 

Les tests unitaires ont couvert les modèles Django et les sérialiseurs. Ils ont permis de vérifier que les règles métier s'appliquent bien, comme le calcul automatique de la longueur d'un segment PK ou la validation des chevauchements entre segments. Par exemple, un test a été écrit pour vérifier qu'un segment dont le PK de fin est plus petit que le PK de début provoque une erreur de validation. 

Les tests d'intégration ont servi à vérifier que le frontend React communiquait bien avec l'API REST. L'interface a envoyé des requêtes pour créer, lire, modifier et supprimer des données (opérations CRUD). Le but était de s'assurer que les données passaient bien, étaient enregistrées et renvoyées correctement, et que le système gérait bien les erreurs. D'autres tests ont permis de vérifier le filtrage des données selon le rôle de l'utilisateur. Par exemple, un test a montré qu'un utilisateur 

avec le rôle chef_de_projet recevait seulement les marchés liés à son périmètre, grâce à la logique axe.attache_suivi = user. 

#### **_I. 2. 5. 3.Tests fonctionnels et retours utilisateurs_** 

Les tests fonctionnels ont été réalisés en collaboration avec l'encadreur professionnel et les futurs utilisateurs de la DSI. Des séances de démonstration ont permis de présenter l'application et de recueillir des retours. Les utilisateurs ont pu tester les fonctionnalités clés, comme la saisie d'un avancement, la consultation d'un marché, ou la visualisation de la cartographie. Ces échanges ont été très précieux : ils ont permis d'identifier des ajustements ergonomiques (par exemple, la disposition des champs dans un formulaire) et de valider que l'application répondait bien aux attentes du Ministère. 

#### **_I. 2. 5. 4.Tests de performance et optimisation_** 

Des tests de performance ont été faits pour trouver les goulots d'étranglement, surtout lors des opérations sur les avancements comme l'ajout et la suppression. L'étude a montré que recharger toutes les données après chaque opération pouvait ralentir l'interface. Des optimisations ont été mises en place. Les appels API inutiles ont été réduits. Les données de référence sont maintenant mises en cache côté frontend. Des requêtes SQL plus efficaces sont utilisées côté backend, par exemple avec prefetch_related pour éviter les problèmes N+1. Ces changements ont permis de réduire fortement le temps de réponse et de rendre l'application plus fluide. 

#### **_I. 2. 5. 5.Environnement de déploiement_** 

L'application a été développée et testée dans un environnement local, avec un serveur de développement Django pour le backend et le serveur Vite pour le frontend. La base de données PostgreSQL a été utilisée pour le stockage. Pour la mise en production, des recommandations ont été formulées : utilisation d'un serveur web comme Gunicorn ou Nginx, configuration des variables d'environnement pour les informations sensibles, et mise en place de sauvegardes régulières de la base de données. 

# **Partie II. RÉSULTATS ET DISCUSSION** 

Cette seconde partie présente l'application ELALANA telle qu'elle a été réalisée, puis en évalue l'apport. Le premier chapitre décrit les résultats fonction par fonction et les bénéfices de l'application. Le second chapitre en propose une discussion critique, avec les limites rencontrées, les perspectives d'évolution et des recommandations. 

## **Chapitre II. 1. PRÉSENTATION DES RÉSULTATS : l'application ELALANA** 

Ce chapitre présente les fonctionnalités réellement développées dans ELALANA, illustrées par des captures d'écran de l'application en production. Il décrit successivement l'interface et la navigation, la gestion des axes routiers et l'import de données, le suivi des marchés et des avancements, les fonctionnalités d'import/export, la cartographie interactive, les notifications automatiques, la gestion des utilisateurs, l'archivage, et enfin une évaluation de l'apport de l'application par rapport à la situation antérieure. 

### **II. 1. 1. Interface et navigation** 

L'application ELALANA se compose de plusieurs modules accessibles via une barre latérale (Sidebar) adaptée au rôle de l'utilisateur. Les modules disponibles sont le Dashboard, l'Avancement, la Cartographie, les Bacs, la Convention Programme, l'Annuaire, les Archives (pour les administrateurs) et la Gestion des utilisateurs (pour les administrateurs). Cette navigation conditionnelle garantit que chaque acteur dispose d'une interface correspondant à ses droits et à son périmètre. 

Le Dashboard fournit une vue synthétique de l'état des travaux avec des indicateurs clés : nombre total de marchés, nombre de marchés en retard, avancement physique moyen, etc. Cette vue permet aux décideurs d'avoir une vision globale en un coup d'œil. 

_[Figure 2.1 : Interface principale d'ELALANA avec la Sidebar et le Dashboard]_ 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 2.Gestion des axes routiers et import depuis Excel** 

La gestion des axes routiers constitue une fonctionnalité essentielle d'ELALANA. Les axes sont caractérisés par leur désignation (par exemple RNP2, RNS1), leur type (route nationale, régionale, communale, etc.), leur longueur totale et l'utilisateur responsable de leur suivi. 

Une innovation majeure est l'import des axes depuis un fichier Excel officiel du Ministère. Le fichier « Registre routier juin 10 » contient 1 374 lignes de données réparties sur l'ensemble du réseau routier national. Après traitement, l'import a permis de créer 119 axes uniques dans la base de données, correspondant aux routes effectives du registre officiel. Ce traitement a nécessité une phase de nettoyage des données (suppression des doublons, gestion des valeurs manquantes, normalisation des types) et une logique de génération d'un axe par route unique plutôt que par combinaison route-région. 

_[Figure 2.2 : Modal d’import des axes depuis Excel avec fichier sélectionné]_ 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

Pour faciliter la création de marchés, nous avons remplacé la liste déroulante d'axes par un champ de recherche. L'utilisateur peut désormais taper une partie de la désignation (par exemple « RNP ») et voir les résultats filtrés en temps réel. Ce champ s'adapte automatiquement au thème clair/sombre de l'application grâce aux variables CSS du projet. L'import d'axes est une fonctionnalité réservée aux administrateurs et superadministrateurs pour garantir l'intégrité des données de référence. 

### **II. 1. 3. Suivi des marchés et avancements** 

Le suivi des marchés constitue le cœur fonctionnel d'ELALANA. Chaque marché est caractérisé par son numéro unique, l'axe routier concerné, sa description et son résumé, sa catégorie, le responsable institutionnel, le mode de financement (Fonds Routier, Budget d'État, etc.), le montant en Ariary, le tiers et le titulaire de l'entreprise, ainsi que les dates d'ordonnancement et de délai contractuel. Les marchés peuvent être filtrés par axe, par année, par statut ou par responsable. 

#### **_II. 1.3.1 Onglet Détail_** 

L'onglet Détail affiche les informations administratives du marché dans une carte structurée. Le numéro du marché, le titulaire, le montant et les dates sont regroupés en haut pour une lecture rapide. Les ordres de service (OS) sont listés avec leur numéro, leur date et leur description. Les segments PK associés au marché sont affichés sous forme de tableau avec le PK de début, le PK de fin, le district traversé et la longueur calculée automatiquement. Cette longueur est calculée par la propriété longueur_calculée du modèle SegmentPK, qui soustrait le PK de début au PK de fin. Les avancements récents sont également résumés avec leur date et leur pourcentage de progression. 

_[Figure 2.3 Onglet Détail d’un marché avec les informations administratives et les segment PK]_ 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

#### **_II. 1.3.2 Onglet Rapport_** 

L'onglet Rapport montre le compte rendu des relevés d'avancement sous forme de cartes chronologiques, du plus récent au plus ancien. Chaque relevé affiche la date d'avancement, la situation (En cours, Suspendu, Terminé), le détail de la situation, l'observation et les indicateurs de progression sous forme de jauges visuelles. Ces indicateurs sont l'avancement physique (pourcentage de travaux effectivement réalisés), l'avancement financier (pourcentage de budget consommé) et le délai consommé (pourcentage du temps écoulé par rapport au délai contractuel). 

Une nouveauté importante est la façon dont ces jauges changent de couleur selon le respect du délai prévu. La couleur ne dépend pas de seuils fixes. Elle s'appuie sur une comparaison avec l'avancement dans le temps calculé automatiquement. La jauge est verte (#10b981) si la progression suit le temps (avancement physique supérieur ou égal à l'avancement temporel). Elle devient orange (#f59e0b) en cas de retard modéré (progression inférieure à l'avancement temporel mais l'écart reste sous 20 %). Elle passe au rouge (#ef4444) si le retard dépasse 20 % ou si le délai est dépassé de plus de 100 %. Ce système aide les responsables à repérer rapidement les marchés qui demandent une attention particulière. 

_[Figure 2.4 Onglet Rapport avec jauges colorées selon le délai contractuel]_ 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

#### **_II. 1.3.2 Onglet Discussion_** 

L'onglet Discussion permet aux acteurs d'un marché (chef de projet, administrateurs, visiteurs) d'échanger des messages et de partager des pièces jointes dans un espace collaboratif. Les messages sont organisés chronologiquement avec l'auteur, la date et l'heure, et le contenu textuel. Chaque message peut inclure une ou plusieurs pièces jointes (images, documents) uploadées via un formulaire multipart. Les fichiers sont stockés dans le dossier media du serveur Django, et l'API retourne leurs URLs au frontend. 

Un problème technique important a été rencontré en production : les images ne s'affichaient pas correctement dans l'onglet Discussion et l'onglet Rapport. Les URLs générées par le backend pointaient vers localhost, ce qui ne fonctionnait pas en production. De plus, la configuration cPanel ne permettait pas d'utiliser les directives .htaccess Alias pour servir les fichiers média. La résolution a nécessité trois modifications. D'abord, le backend a été modifié pour retourner des URLs relatives au lieu d'URLs absolues basées sur localhost. Ensuite, une fonction getMediaUrl() a été ajoutée dans le frontend pour construire les URLs absolues en combinant l'URL relative avec l'URL de base 

de l'API (API_BASE_URL) selon l'environnement (développement ou production). Enfin, des routes re_path ont été ajoutées dans urls.py pour que Django serve directement les fichiers média et statiques, contournant la limitation cPanel. 

_[Figure 2.5 Onglet Discussion avec messages et pièces jointes]_ 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 4. Import et export en masse des avancements** 

Pour faciliter la saisie des données d'avancement et réduire le travail manuel, ELALANA propose des fonctionnalités d'import et d'export en masse. Les chefs de projet peuvent importer un fichier Excel ou CSV contenant plusieurs avancements pour différents marchés en une seule opération. L'application utilise la bibliothèque openpyxl [2] pour lire les fichiers Excel et pandas pour traiter les données. Le processus d'import valide les données avant insertion : vérification des pourcentages (entre 0 et 100), vérification de l'existence du marché et de l'axe, et contrôle de la cohérence des dates. Si des erreurs sont détectées, l'application affiche un résumé des modifications planifiées et demande confirmation avant l'import effectif. 

L'export est disponible via le Header, qui permet de sélectionner le jeu de données (marchés, avancements, axes) et le format de sortie. L'export Excel génère un fichier structuré avec tous les détails des marchés et avancements, en utilisant la bibliothèque xlsxwriter [3]. L'export PDF produit un rapport formaté prêt à l'impression, avec jsPDF et jsPDF-autotable [4] pour générer les tableaux. Ces fonctionnalités permettent aux chefs de projet de préparer des rapports périodiques sans avoir à ressaisir les données. 

_[Figure 2.6 Modal d’import/export en masse des avancements]_ 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 5. Cartographie interactive** 

La cartographie permet de visualiser géographiquement les marchés sur une carte interactive du réseau routier malgache. Les axes routiers sont représentés sous forme de lignes colorées selon leur type (nationale en rouge, régionale en orange, communale en bleu). Les marchés sont affichés sous forme de marqueurs (points) positionnés sur les axes selon leur localisation PK. Un code couleur indique l'état du marché : vert pour les marchés en cours, rouge pour ceux en retard (est_en_retard = True), et bleu pour les marchés achevés. Les filtres permettent de cibler les marchés par statut, par axe ou par région. Au clic sur un marché, une infobulle affiche les 

informations principales : numéro, titre, pourcentage d'avancement et responsable. Cette visualisation spatiale aide les décideurs à identifier les zones géographiques qui nécessitent une attention particulière. 

_[Figure 2.7 : Cartographie interactive avec marché en cours affiché en bleu_ 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 6. Notifications automatiques de retard** 

Un système de notifications automatiques a été mis en place pour alerter les responsables quand un marché passe en retard. Le calcul du retard est basé sur la propriété est_en_retard du modèle Avancement, qui compare l'avancement temporel (temps consommé selon le délai contractuel) à l'avancement physique (travaux réellement effectués). La formule est la suivante : si avancement_temporel > avancement_physique, alors le marché est en retard. 

Cette logique est implémentée via un signal Django post_save sur le modèle Avancement. Lorsqu'un avancement est créé ou modifié et que est_en_retard est vrai, le signal crée automatiquement une notification de type marche_en_retard dans la base de données. Les destinataires sont les administrateurs (rôle admin et superadmin) et le chef de projet assigné au marché (déterminé par la relation axe.attache_suivi). Pour éviter de spammer les utilisateurs avec des notifications répétées pour le même marché, le système vérifie si une notification non lue existe déjà pour ce marché et ce type avant d'en créer une nouvelle. 

Sur le frontend, le Header effectue un polling des notifications toutes les cinq secondes via l'endpoint /api/notifications/. Lorsqu'une nouvelle notification de type marche_en_retard est détectée, le Header dispatche un événement custom marche:retard. Le composant MarcheDetailPage écoute cet événement et affiche un modal automatiquement. Ce modal contient une icône d'avertissement rouge (WarningCircle de Phosphor Icons), le titre « Marché en retard », le titre du marché concerné, le message de la notification avec les valeurs d'avancement temporel et physique, un bouton « Fermer » pour ignorer, et un bouton « Voir le marché » qui navigue vers l'onglet Rapport du marché concerné via la fonction buildHash(). Ce système permet une réactivité immédiate face aux retards, sans que les responsables aient à vérifier manuellement chaque marché. 

_[Figure 2.7 : Cartographie interactive avec marché en cours affiché en bleu_ 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 7. Gestion des utilisateurs et sécurité** 

L'application gère les utilisateurs via l'interface d'administration Django et une page de gestion des utilisateurs dédiée (UserManagementPage.tsx). Les rôles actifs dans le système sont : admin, superadmin, chef_de_projet, drtp et visiteur. Les droits d'accès sont basés sur deux mécanismes : les groupes Django et l'attribution fonctionnelle. Par exemple, un chef de projet ne voit que les marchés dont l'axe a attache_suivi égal à son identifiant utilisateur. Cette logique est implémentée côté backend dans les mixins de permissions et les viewsets, ce qui garantit que le filtrage s'applique même si un utilisateur tente d'accéder directement aux API. 

L'authentification des utilisateurs utilise une combinaison de cookies sécurisés et d'un jeton access_v3 stocké dans les cookies de session. L'authentification est gérée par dj-rest-auth et djangoallauth [5], qui fournissent les endpoints de login, logout et d'inscription. La configuration CORS (django-cors-headers) limite les origines autorisées à interroger l'API aux domaines de production (https://elalana.mg, https://dev.elalana.mg, https://back.elalana.mg) et aux domaines de développement. Les informations sensibles (mots de passe, clés API Brevo, jetons secrets) sont gérées via des variables d'environnement dans le fichier .env, qui n'est pas versionné dans le dépôt Git. 

_[Figure 2.8: Gestion des utilisateurs de l’application_ 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 8. Archives et restauration** 

Pour garantir la traçabilité et éviter la perte de données, ELALANA intègre un système d'archivage automatique. Lorsqu'un objet (Marche, Avancement, OrdreDeService, MediaAvancement) est supprimé, un signal Django pre_delete crée automatiquement une entrée dans le modèle Archive. Les données de l'objet sont sérialisées en JSON et stockées dans le champ donnees de l'Archive. L'Archive enregistre également le modèle d'origine (related_model), l'ID de l'objet (related_id), l'auteur de l'archivage (user), la raison de la suppression (raison) et la date. Les administrateurs peuvent consulter la liste des archives via le menu « Archives » de la Sidebar, qui affiche un tableau avec toutes les entrées archivées. Ils peuvent ensuite cliquer sur le bouton « Restaurer » pour recréer l'objet original à partir des données JSON, en reconstruisant les relations avec les autres objets (par exemple, restaurer un Avancement restaure également ses MediaAvancement associés). Après restauration, l'Archive est marquée comme restaurée mais reste dans la base pour des raisons d'audit. 

_[Figure 2.9: Interface de restauration et archive_ 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 9. Évaluation de l’apport de l’application** 

L'implémentation d'ELALANA apporte plusieurs avantages mesurables par rapport à la 

situation antérieure. Le tableau 2.1 confronte la situation avant et après l'application. 

**Tableau 2.1. Situation avant et avec ELALANA** 

|**Domaine**|**Avant ELALANA**|**Avec ELALANA**|**Mesure**|
|---|---|---|---|
|Données|Dispersées entre papier,<br>Excel et échange informels|Base de données<br>PostgreSQL centralisée|Accèes instantané à toute<br>l’information|
|Axe routtiers|Aucun inventaire centralisé|119 axes importés depuis le<br>fichier Excel officiel du<br>Ministère|Inventaire complet et officiel|
|Segment PK|Aucun suivi des tronçons|Segments PK avec longueur<br>calculée automatiquement et<br>validation des chevauchements|Précision technique garantie|
|Marché|Information dispersée,<br>difficile à retrouver|Fiches détaillées avec numéro,<br>financement, responsable,<br>montant et échéances|Gain de temps dans la<br>recherche|
|Avancement /<br>Média|Pas de visibilité sur l'état<br>réel|Suivi avec pourcentages,<br>étapes, observations, photos et<br>historique|Suivi en temps réel|
|Rapports|Traitement manuel, fichiers<br>Excel séparés|Suivi avec pourcentages,<br>étapes, observations, photos et<br>historique|Automatisation des rapports|
|Traçabilité|Historique inexistant|Archivage automatique avant<br>suppression, historique des<br>avancement et messages|Auditabilité renforcée|



_Source : Auteur_ 

Ce tableau met en évidence les gains apportés par ELALANA sur les plans de la centralisation, de la fiabilité, de la traçabilité et de l'automatisation. Ces améliorations seront discutées plus en détail dans le chapitre suivant, qui en analysera les forces, les faiblesses, les opportunités et les menaces. 

## **Chapitre II. 2. DISCUSSION : apports, limites et perspectives** 

Ce chapitre discute les résultats au regard de la problématique, puis examine les difficultés et les limites rencontrées avant de proposer des perspectives et des recommandations. 

### **II. 2. 1. Apports et validation de l'hypothèse** 

Les résultats montrent qu'une application web dédiée répond aux difficultés identifiées au départ. En regroupant les localisations, les axes, les segments, les marchés et les avancements dans une base unique, ELALANA remédie à la dispersion de l'information et apporte la fiabilité et la traçabilité qui faisaient défaut. Le tableau 2.2 synthétise les forces, les faiblesses, les opportunités et les menaces du projet. 

**Tableau 2.2 : Analyse SWOT d'ELALANA** 

|**Forces**|**Faiblesses**|
|---|---|
|Architecture modulaire et extensible ; séparation<br>frontend / backend ; validation des règles métier<br>(longueurs, chevauchements) ; centralisation des<br>données|Maintenance régulière des données nécessaire ;<br>dépendance à une bonne configuration serveur ;<br>sécurisation à renforcer en production|
|Opportunités|Menaces|
|Extension mobile (application React Native) ; tableaux<br>de bord avancés avec KPIs ; intégration SMS pour les<br>notifications (Brevo/Twilio) ; module de planification<br>des interventions ; connecteur avec d'autres systèmes<br>ministériels|Évolution des procédures internes ; obsolescence des<br>données de référence ; risque de non-adoption par les<br>agents ; continuité de la maintenance après le stage|



_Source : Auteur_ 

### **II. 2. 2. Défis rencontrés et limites** 

Plusieurs défis techniques ont marqué le développement. La complexité de l'import Excel a constitué le premier défi : le fichier officiel contenait 1 374 lignes avec des formats variables, et il a fallu nettoyer les données, gérer les valeurs manquantes et créer une logique pour générer un axe par route unique (119 axes) plutôt que par combinaison route-région. La gestion des médias en production a également posé problème : sur cPanel, les directives .htaccess Alias étant bloquées, il a fallu configurer Django pour servir les fichiers média lui-même via re_path et serve, en contournant la limitation. La coloration dynamique des jauges a nécessité d'adapter la logique pour comparer chaque jauge à l'avancement temporel plutôt qu'à un seuil fixe. La détection d'images a demandé l'ajout d'une détection basée sur l'extension côté frontend pour compléter la détection backend. Enfin, pour les notifications de retard, le système vérifie si une notification non lue existe déjà avant d'en créer une nouvelle, afin d'éviter de spammer les utilisateurs. 

Un défi majeur a été la différence de comportement entre l'environnement de 

développement local et l'environnement de production sur cPanel. Plusieurs ajustements ont été nécessaires pour garantir le bon fonctionnement de l'application en ligne. Premièrement, les URLs des fichiers média générées par le backend pointaient vers localhost en local, ce qui ne fonctionnait pas en production. Nous avons modifié les sérialiseurs pour retourner des URLs relatives, puis ajouté une fonction getMediaUrl() dans le frontend pour construire les URLs absolues à partir de l'URL de base de l'API (API_BASE_URL), définie selon l'environnement. Deuxièmement, la configuration des fichiers statiques et média a dû être revue : en local, Django sert ces fichiers automatiquement en mode DEBUG=True, mais en production, cette approche n'est pas valide. Nous avons ajouté des routes re_path dans urls.py pour que Django serve directement les fichiers média et statiques, contournant ainsi la limitation de cPanel sur les directives .htaccess. Troisièmement, les paramètres de connexion à la base de données PostgreSQL ont été externalisés dans des variables d'environnement (fichier .env) pour ne pas exposer les identifiants en production. Enfin, la configuration CORS a été ajustée pour autoriser uniquement les domaines de production, et le jeton d'authentification (access_v3) a été configuré pour être stocké dans des cookies sécurisés, avec les attributs Secure et HttpOnly activés en production. Ces modifications ont permis de garantir que l'application se comporte de manière identique en local et en production, tout en respectant les contraintes de sécurité et de configuration du serveur cPanel. 

La solution présente aussi des limites. Elle nécessite une maintenance régulière des données (mise à jour des axes, des avancements). Elle dépend d'une bonne configuration du serveur cPanel. L'interface mobile, bien que responsive, n'est pas optimisée pour les petits écrans. Enfin, certaines fonctionnalités avancées (SMS, tableaux de bord complexes) restent à développer. 

### **II. 2. 3. Perspectives et recommandations** 

Plusieurs évolutions sont envisageables pour enrichir ELALANA. Sur le plan technique, on peut citer le développement d'une application mobile React Native pour permettre le suivi sur le terrain, l'ajout de tableaux de bord avancés avec des KPIs et des graphiques d'évolution, ou encore l'intégration de l'envoi de SMS via Brevo ou Twilio pour les notifications critiques. Un module de planification et de calendrier des interventions pourrait également être développé, ainsi que des connecteurs avec d'autres systèmes ministériels (système financier, etc.). 

Sur le plan fonctionnel, un module de gestion des ressources humaines et des affectations pourrait être ajouté, permettant une meilleure répartition des chefs de projet sur les marchés. La génération automatique de rapports périodiques (mensuels, trimestriels) faciliterait le suivi et le 

reporting. Un espace de partage de documents techniques et de normes pourrait être créé, ainsi que des fonctionnalités de collaboration entre chefs de projet. 

Pour le Ministère, plusieurs recommandations peuvent être formulées. Il est essentiel de former les agents de la DSI et des directions techniques à l'utilisation d'ELALANA, afin de garantir une adoption rapide et efficace. Un responsable de la qualité des données devrait être désigné pour assurer la mise à jour régulière des axes, des marchés et des avancements. Un hébergement stable et une maintenance régulière (mises à jour de sécurité, sauvegardes) doivent être prévus pour garantir la pérennité de l'application. Les procédures d'utilisation et les règles de gestion des données doivent être documentées, et des sessions de retour d'expérience après six mois d'utilisation permettraient d'identifier les améliorations nécessaires. 

Cette seconde partie a montré que l'application répond aux besoins identifiés, tout en révélant des limites et des évolutions possibles. Ces éléments permettent de dresser le bilan du projet dans la conclusion. 

## **CONCLUSION** 

Ce mémoire portait sur la conception et la réalisation d'ELALANA, une application web de suivi des travaux publics développée au sein du Ministère des Travaux Publics. Partant d'une situation où les informations sur les routes, les tronçons, les marchés et les avancements étaient dispersées entre des documents papier, des fichiers Excel et des échanges informels, nous nous sommes demandé comment une application web pouvait améliorer la fiabilité, la traçabilité et l'efficacité de la gestion des infrastructures routières. 

En mettant en place un système fondé sur Django et React, le projet permet de centraliser les données, d'améliorer la traçabilité des interventions et de faciliter le suivi de l'avancement des infrastructures routières. Il structure les localisations, les axes, les segments PK, les marchés et les avancements, avec des règles de validation qui garantissent la cohérence des données. [Compléter avec les résultats mesurés, s'il y en a.] 

Cette étude a ses limites : maintenance régulière des données, dépendance à une bonne configuration serveur et sécurisation à renforcer en production. Elle ouvre des perspectives, notamment des tableaux de bord, des rapports automatiques, des exports Excel ou PDF, des notifications et une meilleure exploitation sur mobile. 

Au-delà de la création d'une application, ce projet montre l'importance de la numérisation des processus techniques et administratifs. Il offre une base solide pour une meilleure organisation, une meilleure gestion des projets et une optimisation des décisions liées aux travaux publics. Sur le plan personnel, il nous a permis de renforcer nos compétences en développement web et en modélisation de données. 

## **BIBLIOGRAPHIE** 

**_<mark>À compléter :</mark>_** _<mark>références numérotées, par ordre alphabétique, selon la norme ISO 690. Modèle pour un ouvrage : NOM, Prénom. Titre de l'ouvrage. Lieu d'édition : Éditeur, année.</mark>_ 

- [1] [NOM, Prénom. Titre de l'ouvrage. Ville : Éditeur, année.] 

- [2] [Texte officiel : décret ou arrêté, intitulé, date et référence.] 

viii 

## **WEBOGRAPHIE** 

**_<mark>À compléter :</mark>_** _<mark>ordre alphabétique, avec URL et date de consultation. Ne gardez que les sites que vous avez réellement consultés.</mark>_ 

- [1] DJANGO REST FRAMEWORK. Documentation [en ligne]. Disponible sur : https://www.django-rest-framework.org (consulté le [date]). 

- [2] DJANGO SOFTWARE FOUNDATION. Django documentation [en ligne]. Disponible sur : https://docs.djangoproject.com (consulté le [date]). 

- [3] META OPEN SOURCE. React documentation [en ligne]. Disponible sur : https://react.dev (consulté le [date]). 

- [4] MICROSOFT. TypeScript documentation [en ligne]. Disponible sur : https://www.typescriptlang.org/docs/ (consulté le [date]). 

- [5] POSTGRESQL GLOBAL DEVELOPMENT GROUP. PostgreSQL documentation [en ligne]. Disponible sur : https://www.postgresql.org/docs/ (consulté le [date]). 

ix 

## **ANNEXES** 

**_<mark>À compléter :</mark>_** _<mark>chaque annexe est titrée et numérotée en continu, et citée dans le texte. Ajoutez le contenu sous chaque titre.</mark>_ 

**ANNEXE 1 : Cahier des charges de l'application** 

**ANNEXE 2 : Diagrammes UML complets** 

**ANNEXE 3 : Modèle de données détaillé** 

**ANNEXE 4 : Extraits de code significatifs** 

**ANNEXE 5 : Captures d'écran complémentaires** 

**ANNEXE 6 : Guide d'utilisation** 

x 

## **TABLE DES MATIÈRES** 

**_<mark>À compléter :</mark>_** _<mark>elle reprend tous les titres sans exception. Clic droit > « Mettre à jour les champs » avant l'impression.</mark>_ 

xi 

#### **[Prénoms NOM]** 

#### [Adresse] 

_[Photo d'identité 4 × 4 cm]_ 

**Thème :** ELALANA : conception et réalisation d'une application web de suivi des travaux publics au Ministère des Travaux Publics 

## **RÉSUMÉ** 

Ce mémoire présente la conception et la réalisation d'ELALANA, une application web de suivi des travaux publics, développée lors de mon stage de fin d'études au Ministère des Travaux Publics de Madagascar. Avant ce projet, les informations relatives aux axes routiers, aux tronçons, aux marchés et aux avancements étaient dispersées entre des documents papier, des fichiers Excel et des échanges informels, ce qui rendait difficiles le suivi de l'état d'avancement des projets, la planification des interventions et la fiabilité des données. La problématique était donc de savoir comment une application web pouvait centraliser ces informations et améliorer la fiabilité, la traçabilité et l'efficacité de la gestion des infrastructures routières. Conformément à la méthodologie IMRED, l'étude présente d'abord le cadre de travail, les fondements théoriques et les technologies retenues : Django, Django REST Framework et PostgreSQL pour le backend, React, TypeScript et Vite pour le frontend, avec une authentification par jetons JWT et par cookies. La démarche de développement, progressive, va de l'analyse du besoin à la modélisation des données, puis à la création des API REST, de l'interface et à la validation fonctionnelle. L'application gère les localisations par province, région et district, les axes routiers, leurs segments définis par points kilométriques dont la longueur est calculée automatiquement, les marchés et leurs financements, ainsi que le suivi de l'avancement des travaux avec étapes, observations et photos. Les bénéfices attendus sont une centralisation des données, une meilleure traçabilité des interventions, une réduction du travail manuel et une amélioration de la prise de décision. La discussion souligne aussi des limites, comme la maintenance régulière des données et le renforcement de la sécurité en production, puis propose des perspectives : tableaux de bord, rapports automatiques, exports Excel ou PDF, notifications et usage mobile. 

**Mots clés :** ELALANA, Suivi des travaux publics, Infrastructures routières, Django, React. 

**_<mark>À compléter :</mark>_** _<mark>vérifiez que le résumé reste entre 250 et 300 mots après vos modifications.</mark>_ 

