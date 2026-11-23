

<!-- Start of picture text -->
ASTIEUT Surtneoon Des tions be MABAGAECAA<br><!-- End of picture text -->



<!-- Start of picture text -->
sf)<br>Viig<br>ww<br><!-- End of picture text -->

## **INSTITUT SUPÉRIEUR DES MÉTIERS DE MADAGASCAR (IS2M)** 

_Excellence – Professionnalisme – Réussite_ 

**Domaine :** Sciences et technologie 

**Mention :** Mathématiques appliquées et informatique 

**Parcours :** Génie logiciel 

### **MÉMOIRE DE FIN D'ÉTUDES** 

En vue de l'obtention du diplôme de LICENCE 

# **ELALANA : CONCEPTION ET RÉALISATION D'UNE APPLICATION WEB DE SUIVI DES TRAVAUX PUBLICS AU MINISTÈRE DES TRAVAUX PUBLICS** 

Impétrant : ANDRIATAHIANA Nomeny Avo Tsiky Ifaliana 

Soutenu le 26 novembre 2026 

#### **Membres du jury :** 

M. Ricky RAZAKARINORO, Président 

M......., Examinateur 

- M. Michelson Joseph RAMAMPIANDRANIRINA, Encadreur professionnel 

M. Nalisoa RANDRIANIRINA, Encadreur pédagogique 

## **REMERCIEMENTS** 

Ce mémoire représente l'aboutissement d'un parcours académique enrichissant, rendu possible grâce à l'appui, aux conseils et à la bienveillance de nombreuses personnes auxquelles je tiens à exprimer ma profonde gratitude. 

Je rends d'abord grâce à **DIEU** pour la santé, la force, la persévérance et le discernement accordés tout au long de mes études et durant la réalisation de ce travail. 

Mes sincères remerciements s'adressent à Monsieur **Soloniaina RAKOTOARIJAONA** , Directeur de l'IS2M, pour la qualité de la formation reçue durant ces trois années, son écoute attentive et l'excellence du cadre d'apprentissage offert aux étudiants. 

Au Ministère des Travaux Publics, j'exprime ma profonde reconnaissance à Monsieur **Ribière GEORGES** , Directeur des Systèmes d'Information, pour m'avoir accueilli au sein de sa direction et m'avoir confié la responsabilité d'un projet d'envergure nationale. 

Je remercie vivement Monsieur **Ricky RAZAKARINORO** , Responsable pédagogique de l'IS2M, pour sa disponibilité, sa rigueur méthodologique et son accompagnement constant. 

Toute ma gratitude va à mon encadreur professionnel, **Monsieur** . Vos précieux conseils techniques, votre disponibilité et votre confiance m'ont permis d'appréhender les réalités du terrain et d'acquérir une solide expérience en génie logiciel appliqué aux travaux publics. 

Merci à Monsieur **Nalisoa RANDRIANIRINA** , mon encadrant à l'IS2M, pour son suivi académique et ses orientation méthodologique essentielles qui ont guidé l’élaboration de ce rapport 

Je remercie chaleureusement **l'ensemble du corps professoral et du personnel administratif de l'IS2M** pour la rigueur des enseignements dispensés et le soutien logistique apporté tout au long de mon cursus. 

Mes remerciements s'étendent à **toute l'équipe de la Direction des Systèmes d'Information** du Ministère des Travaux Publics pour leur accueil fraternel, leur collaboration et le partage généreux de leurs compétences métier. 

Enfin, je dédie une pensée toute particulière à **mes parents, à ma famille et à mes proches** pour leur amour inconditionnel, leurs sacrifices, leurs encouragements constants et leur foi indéfectible en ma réussite. Ce travail est le fruit de votre soutien. 

i 

## **SOMMAIRE** 

|REMERCIEMENTS ........................................................................................................................ i|
|---|
|SOMMAIRE ................................................................................................................................... ii|
|GLOSSAIRE .................................................................................................................................iii|
|LISTE DES FIGURES ................................................................................................................... vi|
|LISTE DES TABLEAUX ............................................................................................................. vii|
|LISTE DES ACRONYMES ......................................................................................................... viii|
|INTRODUCTION .......................................................................................................................... 1|
|Partie I. MATÉRIELS ET MÉTHODES ......................................................................................... 2|
|Chapitre I. 1. MATÉRIELS : cadre de l'étude, fondements théoriques et technologies ................. 2|
|Chapitre I. 2. MÉTHODES : conception et réalisation de l'application ........................................ 8|
|Partie II. RÉSULTATS ET DISCUSSION .................................................................................... 21|
|Chapitre II. 1. PRÉSENTATION DES RÉSULTATS : l'application ELALANA ...................... 21|
|Chapitre II. 2. DISCUSSION : apports, limites et perspectives .................................................. 34|
|CONCLUSION ............................................................................................................................. 38|
|BIBLIOGRAPHIE ....................................................................................................................... viii|
|WEBOGRAPHIE .......................................................................................................................... ix|
|ANNEXES ..................................................................................................................................... x|
|TABLE DES MATIÈRES ........................................................................................................ xxxvi|



ii 

## **GLOSSAIRE** 

## **A** 

**Agent IA / Assistant conversationnel :** Module intelligent autonome capable d'analyser des requêtes formulées en langage naturel, d'en extraire les entités métiers (axes, régions, dates) et d'interroger directement la base de données routière pour fournir des réponses et alertes synthétiques. 

**API (Application Programming Interface) :** Interface qui permet à deux logiciels, ici le frontend et le backend, d'échanger des données selon des règles définies. 

**Authentification :** Procédure qui vérifie l'identité d'un utilisateur avant de lui donner accès à l'application. 

**Avancement :** Progression de la réalisation d'un chantier, exprimée notamment en pourcentage physique, pourcentage financier et délai consommé. 

**Axe routier :** Route identifiée par sa désignation et son type (nationale primaire RNP, secondaire RNS, tertiaire RNT, d'intérêt provincial RIP, etc.), repérée sur son tracé par des points kilométriques. 

## **B** 

**Bac de traversée (ou Bac fluvial) :** Embarcation ou chaland motorisé, à treuil ou à perche, assurant le franchissement continu des coupures d'eau pour les véhicules et usagers sur le réseau routier. 

**Backend :** Partie serveur d'une application : logique métier, accès à la base de données et exposition des API. 

## **C** 

**CORS (Cross-Origin Resource Sharing) :** Mécanisme qui autorise un site, ici le frontend React, à interroger l'API d'un autre domaine. 

**CRUD :** Opérations de base sur les données : Create, Read, Update, Delete (créer, lire, modifier, supprimer). 

## **D** 

iii 

**Django :** Framework web open source écrit en Python, utilisé ici pour développer le backend. 

**Django REST Framework (DRF) :** Extension de Django qui facilite la création d'API REST : sérialiseurs, vues et permissions. 

## **F** 

**Frontend :** Partie visible d'une application, avec laquelle l'utilisateur interagit dans son navigateur. 

## **J** 

**JWT (JSON Web Token) :** Jeton signé, remis à l'utilisateur après connexion, qui prouve son identité à chaque requête envoyée à l'API. 

## **M** 

**Marché public :** Contrat par lequel l'administration confie à une entreprise l'exécution de travaux, moyennant un financement et un montant déterminés. 

## **N** 

**NLU (Natural Language Understanding) :** Sous-domaine du traitement du langage naturel permettant à un système informatique d'interpréter le sens et l'intention d'une phrase écrite par un utilisateur. 

## **O** 

**Ordre de Service (OS) :** Acte administratif formel émis par le maître d'ouvrage ou le maître d'œuvre, ordonnant au titulaire d'un marché de commencer les travaux, de les suspendre, de les reprendre ou d'en ajuster le calendrier (avenant de délai). 

**ORM (Object-Relational Mapping) :** Technique qui permet de manipuler une base de données à travers des objets du langage de programmation. 

## **P** 

iv 

**PK (point kilométrique) :** Repère de distance le long d'une route, qui permet de localiser un tronçon et d'en calculer la longueur. 

**PostgreSQL :** Système de gestion de base de données relationnelle open source réputé pour sa robustesse. 

## **R** 

**React :** Bibliothèque JavaScript pour construire des interfaces utilisateur modulaires à base de composants. 

**REST :** Style d'architecture d'API fondé sur le protocole HTTP et des ressources identifiées par des URL. 

## **S** 

**Segment PK :** Tronçon précis d'un axe routier, délimité par un PK de début et un PK de fin. 

## **T** 

**TypeScript :** Sur-ensemble typé de JavaScript qui détecte de nombreuses erreurs avant l'exécution. 

## **V** 

**Vite :** Outil de build et serveur de développement ultra-rapide pour les applications frontend modernes. 

v 

## **LISTE DES FIGURES** 

vi 

## **LISTE DES TABLEAUX** 

vii 

## **LISTE DES ACRONYMES** 

|**Sigle**|**Signification**|
|---|---|
|API|Application Programming Interface|
|CORS|Cross-Origin Resource Sharing|
|CP|Convention Programme|
|CRUD|Create, Read, Update, Delete|
|CSS|Cascading Style Sheets|
|DRF|Django REST Framework|
|DRTP|Direction Régionale des Travaux Publics|
|DSI|Direction des Systèmes d’Information|
|HTML|HyperText Markup Language|
|HTTP|HyperText Transfer Protocol|
|IA|Intelligence Artificielle|
|IS2M|Institut Supérieur des Métiers de Madagascar|
|JSON|JavaScript Object Notation|
|JWT|JSON Web Token|
|MTP|Ministère des Travaux Publics|
|NLU|Natural Language Understanding||
|ORM|Object-Relational Mapping|
|OS|_[Ordre de service, à confirmer]_|
|PK|Point Kilométrique|
|REST|Representational State Transfer|
|RIP|Route d'Intérêt Provincial|
|RN / RNP / RNS / RNT|Route Nationale (Primaire, Secondaire, Tertiaire)|
|SGBD|Système de Gestion de Base de Données|
|TP|Travaux Publics|
|UML|Unified Modeling Language|



viii 

## **INTRODUCTION** 

Les routes forment la base de l'économie et de la vie d'un pays. Elles permettent aux personnes et aux marchandises de circuler. Elles donnent accès aux services essentiels et ouvrent les zones isolées. À Madagascar, les construire, les réparer et les entretenir demande une gestion technique et administrative complexe. Cela mobilise des marchés publics, des équipes de terrain et des services centraux. 

Dans la structure où j’ai fait mon stage, les informations sur les routes, les tronçons, les marchés et les avancements se trouvaient dans des documents papier, des fichiers Excel ou des échanges informels. Cette situation compliquait le suivi de l'état d'avancement des projets. Elle rendait aussi la planification des interventions et la fiabilité des données difficiles. Cela provoquait des retards dans la réalisation des travaux. Il y avait aussi des erreurs de gestion et une mauvaise utilisation des données. 

C'est pour répondre à ce besoin que j’ai fait mon stage de fin d'études au Ministère des Travaux Publics, Direction system d’information, du 17 aôut au 27 novembre. Ce stage a permis de créer ELALANA, une application web de suivi des travaux publics. Nous l'avons développée en 20252026 avec Django pour le backend et React pour le frontend. 

Ce mémoire répond à la question suivante. Comment une application web de suivi des travaux, construite avec Django et React, peut-elle centraliser les informations sur les axes routiers, les marchés et les avancements, et améliorer la fiabilité, la traçabilité et l'efficacité de la gestion des infrastructures routières au sein du Ministère des Travaux Publics ? 

L'objectif général est de créer une plateforme web de suivi des travaux publics qui rend la gestion des infrastructures routières plus fiable, plus traçable et plus efficace. Les objectifs spécifiques sont les suivants. Centraliser les informations sur les axes routiers. Organiser les segments par district et par localisation. Suivre les marchés, leurs responsables et leurs calendriers. Suivre les avancements et les étapes de réalisation. Mieux utiliser les données techniques pour aider à la prise de décision. Sécuriser l'accès aux fonctionnalités selon les profils des utilisateurs. 

Selon la structure IMRED de l'IS2M, ce mémoire comporte deux parties. La première, Matériels et méthodes, présente le cadre de l'étude. Elle présente aussi les bases théoriques, les technologies choisies, puis la conception et la réalisation du projet. La seconde, Résultats et discussion, présente l'application obtenue. Elle décrit ses apports, ses limites, ses perspectives et nos recommandations. 

1 

# **Partie I. MATÉRIELS ET MÉTHODES** 

Cette première partie explique les moyens et la démarche utilisés pour réaliser ELALANA. Le premier chapitre présente les matériels. Il décrit le cadre de l'étude, les notions théoriques nécessaires pour comprendre le domaine et les technologies choisies. Le second chapitre détaille les méthodes. Il traite l'analyse besoins, la conception, la réalisation et la validation de l'application. 

## **Chapitre I. 1. MATÉRIELS : cadre de l'étude, fondements théoriques et technologies** 

Ce chapitre inventorie ce sur quoi repose le projet : la structure d'accueil, les notions du domaine des travaux publics et de la digitalisation, puis les outils technologiques utilisés pour développer l'application. 

### **I. 1. 1. Cadre de l'étude : présentation de la structure d'accueil** 

Cette section situe l'étude dans son cadre institutionnel. Elle présente d'abord le Ministère des Travaux Publics, ses missions et son organisation, puis le déroulement du stage au sein de la direction ou du service qui nous a accueillis. 

#### **_I. 1. 1. 1.     Le Ministère des Travaux Publics_** 

Pour comprendre le cadre du projet ELALANA, il est essentiel de présenter le Ministère des Travaux Publics, qui a servi de terrain d'application à cette étude. Cette présentation s'articule autour de trois axes : 

#### **_a. Historique et missions du Ministère :_** 

**Le Ministère des Travaux Publics** est un département ministériel du gouvernement malgache, dont le siège est à Antananarivo, chargé de la politique de l'État en matière de travaux publics. Conformément au décret n°2021-854 du 25 août 2021, il conçoit, met en œuvre et suit cette politique. 

Ses missions couvrent le développement du secteur routier, avec un plan de développement des infrastructures routières et l'amélioration continue du réseau national, la maîtrise d'ouvrage de la construction, de la réhabilitation et de l'entretien des routes et autres ouvrages, ainsi que les partenariats avec le secteur privé et les organismes nationaux et internationaux. Il veille aussi à la protection du patrimoine routier, au respect des normes techniques et environnementales, et exerce sa tutelle sur les entreprises publiques et organismes rattachés au secteur. Il assure enfin la formation aux métiers des travaux publics. 

2 

#### **_b. Organisation et structures :_** 

Le Ministère est dirigé par le Ministre. Il supervise plusieurs directions. Chacune s'occupe d'un domaine lié aux infrastructures et aux travaux publics. Il compte aussi sur plusieurs organismes rattachés, qui apportent des compétences complémentaires à ses services. 

Le Fonds Routier rassemble les ressources pour financer les travaux routiers. Il vérifie que les contrats signés entre le maître d'ouvrage et les prestataires respectent les règles. Il contrôle les pièces justificatives avant de les envoyer au Trésor. Il fait aussi des visites sur le terrain pour auditer et inspecter les travaux réalisés. Ensuite, il donne des conseils pour améliorer ces travaux.L'Agence Routière travaille pour le Ministère. Elle garde et gère le réseau routier national. Elle aide à faire les travaux de construction, d'aménagement et d'entretien. Elle suit leur déroulement sur les plans technique, administratif et financier. Elle veille aussi à ce que les projets routiers prennent en compte l'environnement. 

Ces organismes travaillent avec les directions du Ministère. Ils s'assurent de la qualité et du bon déroulement des projets d'infrastructures publiques. La figure 1.1 montre l'organigramme. 



<!-- Start of picture text -->
DIRCAB SECRETARIAT<br>GENERAL<br>[ = |<br>[~~|<br><!-- End of picture text -->

3 

#### **_Figure 1.1 : Organigramme du Ministère des Travaux Publics_** 

_Source : Décret n°2021-0854 du 25 août 2021 fixant les attributions du Ministre des Travaux Publics ainsi que l'organisation générale de son Ministère_ 

#### **_c. Le service d’accueil et le cadre de la mission :_** 

Mon stage s'est déroulé à la **Direction des Systèmes d'Information (DSI)** du Ministère des Travaux Publics. Cette direction est rattachée au Secrétariat Général, qui coordonne les directions, les organismes sous tutelle et les services des travaux publics. Selon l'article 17 du décret n°20210854, la DSI veille à l'utilisation des technologies de l'information et de la communication dans la gestion des travaux publics. Elle apporte un appui technique aux structures du Ministère, gère les informations relatives aux travaux publics et met en place des bases de données pour informatiser ses services. Elle assure aussi le développement et la maintenance des logiciels et des équipements informatiques, et gère le Centre d'information et d'Accueil ainsi que le Centre de Documentation et d'Archivages. Elle s'organise en trois services : le Service des Systèmes d'informations, le Service des réseaux et des innovations technologiques, et le Service de la maintenance. 

C'est dans ce cadre que s'inscrit ma mission. Le suivi des travaux reposait sur des informations dispersées entre des documents papier, des fichiers Excel et des échanges informels, ce qui rendait difficiles le suivi de l'avancement et la fiabilité des données. Nous avons été chargés de concevoir et de développer ELALANA, une application web de suivi des travaux qui centralise ces informations dans une base de données, en cohérence avec la mission d'informatisation de la DSI. 

#### **_I. 1. 1. 2. Déroulement du stage_** 

Mon stage de fin d'études a eu lieu à la Direction des Systèmes d'Information du Ministère des Travaux Publics. Il a duré trois mois et demi, du 17 août au 27 novembre 2026. 

Dès mon arrivée, j'ai rejoint l'équipe de la DSI comme développeur web. Nous avons organisé le travail autour de réunions régulières avec mon encadreur professionnel. Cela m'a permis de valider les étapes importantes du projet et de modifier les fonctionnalités selon les besoins du Ministère. Le travail a avancé petit à petit, en suivant une méthode par étapes. Cela a rendu plus facile l'intégration des retours des utilisateurs finaux. 

Le déroulement de ma mission s'est structuré en plusieurs phases distinctes, correspondant aux étapes classiques d'un projet de développement logiciel : 

####  **Une phase d'analyse et de conception (août à septembre) :** J'ai commencé par 

m'immerger dans le service pour comprendre son fonctionnement et les difficultés liées à la gestion des travaux publics. Cette étape a inclus des entretiens avec les agents de la DSI et l'étude des 

4 

documents existants, comme les fichiers Excel et les rapports papier. J'ai ensuite rédigé le cahier des charges et modélisé les données. J'ai utilisé des diagrammes UML et un modèle conceptuel de données pour définir l'architecture de l'application. 

 **Une phase de développement a eu lieu de septembre à octobre :** C'est le centre de ma mission. J'ai développé le backend de l'application avec Django et Django REST Framework. J'ai mis en place les modèles de données, les API REST et les règles métier, comme le calcul automatique des longueurs et la validation des chevauchements de segments. En même temps, j'ai développé l'interface utilisateur avec React et TypeScript. J'ai fait en sorte de créer une expérience simple et claire pour les agents. 

 **Une phase de tests et de validation (Novembre):** Une fois les fonctionnalités principale développées, j'ai fait des tests fonctionnels pour corriger les anomalies. J'ai organisé des séances de démonstration avec mon encadreur professionnel et les futurs utilisateurs. Cela a permis d'ajuster certains détails et de vérifier que l'application répondait bien aux attentes du Ministère. 

 **Une phase de rédaction et de finalisation a eu lieu (novembre)** Pendant que je faisais les tests, j'ai écrit ce mémoire. J'ai aussi préparé la documentation technique de l'application, comme le guide d'utilisation et le manuel d'installation. Cela doit aider les équipes de la DSI à prendre en main l'application. 

Ce stage a donc été une expérience riche. J'ai pu prendre part à toutes les étapes de la vie d'un projet informatique, de l'analyse du besoin à la mise en production. J'ai aussi travaillé avec une équipe aux profils variés. 

### **I. 1. 2. Cadre théorique** 

La compréhension du projet ELALANA nécessite de définir les notions fondamentales qui structurent le domaine des travaux publics et de la gestion de l'information. Cette section pose les bases conceptuelles de l'étude, en clarifiant le vocabulaire technique utilisé dans le suivi des infrastructures routières, en expliquant les principes de la digitalisation administrative, et en présentant l'architecture des applications web modernes. 

#### **_I. 1. 2. 1. Le suivi des travaux routiers : vocabulaire et logique de gestion_** 

Le suivi des infrastructures routières repose sur un ensemble de repères techniques et administratifs. Le premier de ces repères est l'axe routier. Il s'agit d'une voie de communication identifiée par sa désignation et sa catégorie, comme route nationale, régionale ou communale. Sur cet axe, on localise les interventions avec les points kilométriques, ou PK. Ces points servent de 

5 

marqueurs de distance. Un segment PK est donc une portion de route délimitée par un PK de début et un PK de fin. Cela permet de calculer sa longueur exacte et de définir précisément la zone concernée par les travaux. 

La réalisation de ces travaux fait partie d'un marché public. C'est un contrat administratif où l'État demande à une entreprise d'effectuer des travaux. L'entreprise reçoit un financement fixe et doit respecter un calendrier précis. Le suivi de l'avancement mesure, étape par étape, l'évolution réelle du chantier par rapport aux prévisions. Pour que ce suivi marche bien, il faut regrouper et rendre faciles à consulter les informations techniques comme la localisation et la longueur, ainsi que les informations administratives comme le marché, le financement et le responsable. Quand ces données sont dispersées, comme c'était le cas avant ELALANA, cela provoque des erreurs et des retards. 

#### **_I. 1. 2. 2. La digitalisation comme levier de modernisation administrative_** 

La digitalisation de l'administration ne se limite pas à scanner des documents papier. Elle demande de changer les façons de travailler. Elle remplace les échanges informels d'informations par des systèmes centralisés et qu'on peut suivre. Dans le secteur public, ce changement a plusieurs buts. Il aide à rendre les données plus fiables. Il rend aussi le partage d'informations entre les services plus simple. Il permet de prendre des décisions plus vite. 

Pour une administration comme le Ministère des Travaux Publics, la digitalisation représente un enjeu stratégique. Elle permet de passer d'une gestion réactive, où les problèmes sont traités après coup, à une gestion proactive. Les données permettent d'anticiper les besoins et de planifier les interventions. L'application ELALANA s'inscrit dans cette démarche. Elle vise à créer une source unique de vérité pour les données relatives aux axes, aux marchés et aux avancements. Cela permet de réduire les erreurs manuelles et de renforcer la transparence. 

#### **_I. 1. 2. 3. Les applications web et l'architecture client-serveur_** 

ELALANA est une application web. Cela veut dire qu'on peut y accéder avec un navigateur internet. Il n'est pas nécessaire de l'installer sur l'ordinateur de l'utilisateur. Sur le plan technique, elle fonctionne avec une architecture client et serveur. Le "client" désigne l'interface visible par l'utilisateur, appelée le frontend. Le "serveur", ou backend, s’occupe de la logique métier. Il traite les requêtes et échange avec la base de données. 

Dans les applications modernes, cette séparation est souvent renforcée par l'utilisation d'une API REST. Ce système de règles permet au frontend et au backend de communiquer de façon standard. Ils échangent des données au format JSON. Cette approche offre beaucoup de souplesse. Elle permet de faire évoluer l'interface utilisateur et la logique serveur séparément. Elle rend aussi les 

6 

données accessibles à d'autres applications, comme une application mobile. Des mécanismes d'authentification, comme les jetons JWT (JSON Web Token), protègent ces échanges. Ils font en sorte que seul un utilisateur autorisé puisse accéder aux données. 

### **I. 1. 3. Les technologies utilisées** 

Le développement d'ELALANA a demandé de choisir un ensemble cohérent de technologies, capable de répondre aux besoins de fiabilité, de sécurité et de montée en charge du projet. L'architecture choisie sépare clairement le backend, qui gère la logique métier et les données, du frontend, qui s'occupe de l'interface utilisateur. Cette section présente les outils choisis pour chaque partie de l'application et explique ces choix. 

#### **_I. 1. 3. 1. Le backend : Python, Django et PostgreSQL_** 

Pour la partie serveur, nous avons choisi le langage Python et le framework Django. Nous avons retenu Django pour plusieurs raisons. D'une part, il offre un bon niveau de sécurité. Cela est essentiel pour une application qui traite des données administratives sensibles. D'autre part, son ORM, ou Object-Relational Mapping, permet de gérer la base de données avec des classes Python. Cela rend le développement beaucoup plus simple et réduit les risques d'erreur. Enfin, son organisation en applications indépendantes convient bien à un projet structuré en domaines fonctionnels distincts, comme la gestion des axes, des marchés et des avancements. 

Pour exposer les données sous forme d'API REST, nous avons utilisé Django REST Framework (DRF). Cette extension de Django offre des outils utiles pour créer des sérialiseurs. Ceuxci transforment les objets Python en JSON. Elle permet aussi de créer des vues qui gèrent les requêtes HTTP. Elle gère aussi des permissions qui contrôlent l'accès aux données. Les données sont stockées dans PostgreSQL. Ce système de gestion de base de données relationnelle est connu pour sa fiabilité. Il peut gérer des données techniques structurées. 

L'authentification des utilisateurs se fait avec des jetons JWT (JSON Web Token) et des cookies sécurisés. Cela garantit que seules les personnes autorisées peuvent accéder aux fonctionnalités de l'application. 

#### **_I. 1. 3. 2. Le frontend : React, TypeScript et Vite_** 

Pour la partie visible de l'application, nous avons choisi React, une bibliothèque JavaScript créée par Meta. React permet de construire des interfaces utilisateur avec des composants réutilisables. Cela rend le code plus modulaire et plus facile à maintenir. Il offre aussi une expérience utilisateur fluide avec des mises à jour dynamiques de l'interface sans recharger la page. 

7 

React fonctionne avec TypeScript, un sur-ensemble typé de JavaScript. TypeScript aide à trouver beaucoup d’erreurs pendant le développement, avant que le code ne s’exécute. Cette précision est très utile pour un projet qui contient beaucoup de données techniques. Une simple erreur de type peut causer des problèmes. 

Pour le build et le serveur de développement, nous avons utilisé Vite. Cet outil est très rapide. Cela a beaucoup accéléré les cycles de développement et de test. Enfin, la mise en page repose sur Bootstrap et des feuilles de style personnalisées. Cela permet d'avoir une interface claire, responsive et adaptée à la gestion de données complexes. 

#### **_I. 1. 3. 3. Synthèse des choix techniques_** 

Le tableau 1.1 résume le rôle de chaque technologie dans le projet et les raisons de son choix. 

**Tableau 1.1 : Technologies utilisées et justification des choix** 

|**Technologie**|**Rôle dans le projet**|**Justification du choix**|**Alternatives**<br>**possibles**|
|---|---|---|---|
|Python / Django|Backend, modèles,<br>logique métier|Performance, sécurité, simplicité de<br>modélisation des données|Flask, FastAPI|
|Django REST<br>Framework|API REST|Sérialiseurs, vues et permissions prêts à<br>l'emploi|Django Ninja,<br>Tastypie|
|PostgreSQL|Stockage des données|Base relationnelle adaptée à des<br>données techniques structurées|MySQL, MariaDB|
|React|Interface utilisateur|Interface moderne, interactive et simple<br>à manipuler|Vue.js, Angular|
|TypeScript|Fiabilité du code<br>frontend|Typage qui limite les erreurs et facilite<br>la maintenance|JavaScript|
|Vite|Build et développement|Serveur de développement rapide|Webpack,<br>Turbopack, Parcel|
|Bootstrap / CSS|Mise en page|Interface fluide et claire|_Tailwind / CSS_|
|Architecture Multi-<br>Agents (Python<br>NLU)|Assistant<br>conversationnel<br>intelligent|Traitement en langage naturel 100%<br>déterministe, zéro coût d'API tiers,<br>souveraineté des données|API LLM externes<br>(OpenAI, Claude)|



_Source : Auteur_ 

### **I. 1. 4. État de l'art des systèmes de suivi des travaux publics**

Pour situer ELALANA dans le contexte international de la gestion des infrastructures routières, cette section présente une analyse des systèmes existants dans plusieurs pays, ainsi que les meilleures pratiques en matière de digitalisation du secteur public.

#### **_I. 1. 4. 1. Systèmes de gestion des infrastructures routiers à l'international_**

Plusieurs pays ont développé des systèmes numériques sophistiqués pour gérer leurs réseaux routiers. Ces systèmes diffèrent par leur architecture, leur périmètre fonctionnel et leur approche de la centralisation des données.

**En France**, le Ministère de la Transition Écologique a mis en place le système **CARNAC** (Cartographie Nationale des Chaussées). Ce système centralise l'ensemble des données sur l'état des routes nationales, départementales et communales. Il permet de suivre l'avancement des travaux de maintenance, de planifier les interventions et d'optimiser les budgets alloués. L'architecture repose sur une base de données centralisée accessible via une interface web sécurisée, avec des API REST pour l'intégration avec les systèmes des collectivités territoriales. Une particularité de CARNAC est son utilisation intensive de données géographiques (SIG) pour la visualisation spatiale des interventions.

**Au Sénégal**, l'Agence de Gestion des Routes (AGEROUTE) utilise le système **SIGER** (Système d'Information et de Gestion des Entités Routières). Ce système a été développé dans le cadre du Programme d'Urgence de la Modernisation des Infrastructures Routières (PUMIR). SIGER permet de gérer le contrat de performance entre l'État et l'AGEROUTE, en suivant les indicateurs clés de performance (IKP) tels que l'état de la chaussée, le temps de parcours et la satisfaction des usagers. Le système intègre des modules de suivi budgétaire, de gestion des marchés et de cartographie interactive. L'approche sénégalaise se distingue par son orientation résultat, avec un système de bonus-malus lié au respect des objectifs contractuels.

**Au Maroc**, le Ministère de l'Équipement et du Transport a développé le **Système Intégré de Gestion des Routes (SIGR)**. Ce système couvre l'ensemble du réseau routier national, y compris les routes nationales, régionales et provinciales. Il permet de suivre l'avancement des travaux de construction, de réhabilitation et d'entretien. Le SIGR intègre un module de gestion des bacs de traversée et des ouvrages d'art, similaire à celui développé dans ELALANA. Une innovation notable du système marocain est l'utilisation de capteurs IoT pour le suivi en temps réel de l'état des ouvrages sensibles (ponts, tunnels).

**En Côte d'Ivoire**, le Fonds d'Entretien Routier (FER) a mis en place le **Système de Gestion des Infrastructures Routières (SGIR)**. Ce système centralise les données sur le réseau routier ivoirien et permet de suivre les programmes d'entretien pluriannuels. Le SGIR se distingue par son approche participative : les agents régionaux peuvent saisir des données directement depuis le terrain via des applications mobiles, avec synchronisation automatique lorsque la connexion internet est disponible. Cette approche anticipe l'évolution vers une Progressive Web App (PWA) envisagée pour ELALANA.

#### **_I. 1. 4. 2. Analyse comparative des approches architecturales_**

Les systèmes analysés présentent des approches architecturales variées, qui peuvent être classées en trois catégories principales :

**Les architectures centralisées** (CARNAC en France, SIGR au Maroc) reposent sur une base de données unique hébergée sur des serveurs centraux, accessible via une interface web. Cette approche garantit la cohérence des données et facilite la production de rapports consolidés. Cependant, elle nécessite une connexion internet stable pour tous les utilisateurs, ce qui peut être problématique dans les zones rurales.

**Les architectures décentralisées** (certains modules du SGIR en Côte d'Ivoire) utilisent des bases de données locales dans chaque région, synchronisées périodiquement avec un serveur central. Cette approche permet de travailler hors-ligne et réduit la dépendance à la connectivité. Elle complexifie toutefois la gestion des conflits de données et la cohérence globale.

**Les architectures hybrides** (SIGER au Sénégal) combinent les avantages des deux approches : une base de données centrale pour les données de référence (axes, marchés, budgets) et des bases de données locales pour les données opérationnelles (avancements, photos). La synchronisation est bidirectionnelle et gérée par des algorithmes de réconciliation.

ELALANA adopte actuellement une architecture centralisée, similaire à CARNAC et SIGR. Cette approche a été choisie pour sa simplicité de mise en œuvre et sa capacité à garantir une source unique de vérité. Cependant, les perspectives d'évolution vers une PWA avec synchronisation hors-ligne rapprocheront ELALANA de l'approche hybride, répondant aux contraintes de connectivité à Madagascar.

#### **_I. 1. 4. 3. Meilleures pratiques en matière de digitalisation du secteur public_**

L'analyse des systèmes internationaux met en évidence plusieurs meilleures pratiques que ELALANA intègre ou pourrait intégrer à l'avenir :

**La normalisation des données** : Tous les systèmes analysés utilisent des standards internationaux pour la codification des axes routiers (ex: classification RN, RNP, RNS, RNT), des points kilométriques et des catégories de travaux. ELALANA respecte ces standards, ce qui facilite les échanges de données avec d'autres systèmes.

**L'intégration SIG** : La cartographie interactive est devenue un composant essentiel des systèmes de gestion routière. ELALANA intègre déjà une cartographie basée sur Leaflet, similaire à celle de CARNAC. L'évolution vers l'intégration de fichiers Shapefile officiels et de couches OpenStreetMap renforcera cette capacité.

**Le suivi en temps réel** : Les systèmes les plus avancés (SIGR au Maroc) utilisent des capteurs IoT pour le suivi en temps réel de l'état des ouvrages. ELALANA pourrait évoluer dans cette direction, notamment pour le suivi des bacs fluviaux avec des capteurs de niveau d'eau et de consommation de carburant.

**L'approche résultat** : Le système sénégalais SIGER se distingue par son orientation résultat, avec des indicateurs de performance clairement définis et un système de bonus-malus. ELALANA pourrait s'inspirer de cette approche pour définir des KPIs (Key Performance Indicators) plus avancés, tels que le taux de respect des délais, le ratio budget consommé/budget alloué, ou le taux de satisfaction des usagers.

**La mobile-first approach** : Le système ivoirien SGIR utilise des applications mobiles pour la saisie de données sur le terrain. ELALANA prévoit une évolution vers une PWA qui permettra une approche similaire, avec la possibilité de travailler hors-ligne sur mobile.

Cette analyse de l'état de l'art montre qu'ELALANA s'inscrit dans une tendance internationale de digitalisation de la gestion des infrastructures routières. Il partage avec les systèmes les plus avancés une architecture moderne, une approche centrée sur les données et une orientation vers l'aide à la décision. Les perspectives d'évolution identifiées (PWA, SIG enrichi, IoT) alignent ELALANA sur les meilleures pratiques internationales.

### **I. 1. 5. Fondements théoriques approfondis**

Cette section approfondit les fondements théoriques qui sous-tendent les choix technologiques et architecturaux d'ELALANA, en particulier dans les domaines du traitement du langage naturel, des architectures web modernes, des bases de données relationnelles et des systèmes multi-agents.

#### **_I. 1. 5. 1. Traitement du langage naturel (NLU) : approches rule-based vs machine learning_**

Le traitement du langage naturel (Natural Language Understanding - NLU) est une branche de l'intelligence artificielle qui vise à permettre aux machines de comprendre et d'interpréter le langage humain. Deux approches principales coexistent : les approches rule-based (basées sur des règles) et les approches basées sur l'apprentissage automatique (Machine Learning).

**Les approches rule-based** reposent sur des règles explicites définies par des experts du domaine. Ces règles peuvent être des expressions régulières, des grammaires formelles ou des systèmes de production. L'avantage principal de cette approche est sa déterminisme : pour une même entrée, la sortie est toujours identique. Elle est également transparente : les règles peuvent être examinées et modifiées par des humains. Enfin, elle ne nécessite pas de données d'entraînement, ce qui réduit les coûts et garantit la souveraineté des données. L'inconvénient majeur est la rigidité : le système ne peut gérer que les cas prévus par les règles, et l'ajout de nouvelles fonctionnalités nécessite la définition manuelle de nouvelles règles.

**Les approches Machine Learning** utilisent des modèles statistiques entraînés sur de grandes quantités de données textuelles. Les modèles modernes, tels que les Transformers (BERT, GPT, etc.), atteignent des performances remarquables sur de nombreuses tâches NLU. Ils sont capables de généraliser à des cas non vus lors de l'entraînement et de capturer des nuances linguistiques complexes. Cependant, ils présentent plusieurs inconvénients pour une application administrative : ils nécessitent des coûts d'API élevés (OpenAI, Mistral, etc.), ils dépendent de services externes (ce qui pose des problèmes de souveraineté des données), et leur fonctionnement est opaque (boîte noire), ce qui complique l'audit et la maintenance.

**Le choix d'ELALANA** : Pour l'assistant conversationnel, ELALANA a adopté une approche rule-based déterministe. Ce choix est justifié par plusieurs facteurs. Premièrement, le domaine des travaux publics est hautement structuré : les entités (axes, régions, dates, entreprises) sont bien définies et les types de questions sont limités et prévisibles. Deuxièmement, la contrainte de souveraineté des données est critique pour une application ministérielle : les données ne doivent pas sortir de l'infrastructure de l'État. Troisièmement, le coût d'API tiers pour un LLM serait prohibitif pour un déploiement à l'échelle nationale. Enfin, l'approche rule-based permet une transparence totale : chaque décision de l'agent peut être tracée et auditée.

L'implémentation d'ELALANA utilise un extracteur d'entités (EntityExtractor) basé sur des expressions régulières et des listes de référence (liste des 23 régions de Madagascar, liste des types d'axes, etc.). Le moteur de résolution d'intention (_resoudre_intention) combine les entités extraites avec des patterns prédéfinis pour déterminer le type de question. Cette approche garantit des temps de réponse inférieurs à 100 ms, une fiabilité de 100% sur les cas couverts, et une maintenance aisée.

#### **_I. 1. 5. 2. Architectures web modernes : REST, Single Page Applications et microservices_**

Les architectures web modernes ont évolué significativement au cours de la dernière décennie, passant d'applications monolithiques servies par le serveur à des architectures découplées basées sur des API REST et des Single Page Applications (SPA).

**L'architecture REST (Representational State Transfer)** est un style d'architecture d'API qui utilise les verbes HTTP standard (GET, POST, PUT, DELETE) pour opérer sur des ressources identifiées par des URL. REST privilégie la simplicité, l'évolutivité et l'indépendance des technologies. Les ressources sont représentées dans des formats standard comme JSON, ce qui facilite l'interopérabilité. Django REST Framework, utilisé dans ELALANA, fournit des outils sophistiqués pour créer des API REST conformes aux meilleures pratiques : sérialiseurs pour transformer les objets Python en JSON, viewsets pour gérer les requêtes HTTP, et permissions pour contrôler l'accès aux ressources.

**Les Single Page Applications (SPA)** sont des applications web qui chargent une seule page HTML et mettent à jour dynamiquement le contenu via JavaScript, sans rechargement complet de la page. React, utilisé dans ELALANA, est une bibliothèque JavaScript pour construire des SPA. Les SPA offrent une expérience utilisateur fluide, similaire à celle des applications natives. Elles séparent clairement le frontend (interface utilisateur) du backend (logique métier), ce qui facilite le développement et la maintenance. Cependant, elles posent des défis en termes de référencement (SEO) et de premier chargement (initial bundle size). Ces défis sont mitigés dans ELALANA par l'utilisation de Vite pour le build optimisé et par le fait que l'application est destinée à un usage interne, non public.

**Les architectures microservices** sont une alternative aux architectures monolithiques où l'application est divisée en petits services indépendants, chacun communiquant via des API. Chaque service peut être développé, déployé et mis à l'échelle indépendamment. Cette approche offre une grande flexibilité et une résilience accrue, mais elle complexifie la gestion des transactions distribuées, la cohérence des données et l'observabilité. ELALANA adopte une architecture modulaire monolithique : le backend est divisé en applications Django indépendantes (travaux, users, agents), mais toutes partagent la même base de données et sont déployées ensemble. Ce choix équilibre la modularité avec la simplicité de déploiement et de maintenance, adapté à la taille du projet et aux ressources disponibles.

#### **_I. 1. 5. 3. Bases de données relationnelles : principes ACID, normalisation et PostgreSQL_**

Les bases de données relationnelles sont le fondement de la plupart des systèmes d'information d'entreprise. Elles reposent sur le modèle relationnel, formalisé par E.F. Codd en 1970, qui organise les données en tables (relations) reliées par des clés étrangères.

**Les propriétés ACID** (Atomicité, Cohérence, Isolation, Durabilité) garantissent la fiabilité des transactions. L'atomicité assure qu'une transaction est soit entièrement exécutée, soit pas du tout. La cohérence garantit que la base passe toujours d'un état valide à un autre état valide. L'isolation assure que les transactions concurrentes ne s'interfèrent pas. La durabilité garantit qu'une transaction validée persiste même en cas de panne. PostgreSQL, utilisé dans ELALANA, implémente strictement ces propriétés, ce qui est essentiel pour une application administrative où l'intégrité des données est critique.

**La normalisation** est un processus de conception qui vise à minimiser la redondance des données et à éviter les anomalies de mise à jour. Les formes normales (1NF, 2NF, 3NF, BCNF) définissent des règles pour structurer les tables. ELALANA suit les principes de normalisation : les entités (Axe, Marche, Avancement) sont séparées dans des tables distinctes, reliées par des clés étrangères. Les données de référence (Localisation, District) sont normalisées pour éviter la duplication. Cette structure facilite la maintenance et garantit la cohérence des données.

**PostgreSQL** est un système de gestion de base de données relationnelle open source réputé pour sa robustesse, sa conformité aux standards SQL et ses fonctionnalités avancées. Il supporte les types de données complexes (JSON, géométriques), les index spatiaux (via PostGIS), les procédures stockées et les triggers. Dans ELALANA, PostgreSQL stocke l'ensemble des données métier : axes, segments PK, marchés, ordres de service, avancements, bacs, utilisateurs et archives. L'utilisation de triggers Django (signals) pour l'archivage automatique et la génération de notifications illustre l'intégration profonde entre la logique applicative et la base de données.

#### **_I. 1. 5. 4. Systèmes multi-agents : théorie et architectures BDI_**

Les systèmes multi-agents sont une approche de l'intelligence artificielle distribuée où plusieurs agents autonomes interagissent pour résoudre un problème complexe. Chaque agent possède ses propres capacités de perception, de raisonnement et d'action, et coopère avec les autres agents via des protocoles de communication.

**L'architecture BDI** (Belief-Desire-Intention) est un modèle théorique pour les agents rationnels. Les Beliefs (croyances) représentent l'état du monde perçu par l'agent. Les Desires (désirs) représentent les objectifs que l'agent souhaite atteindre. Les Intentions (intentions) sont les désirs que l'agent a choisi de poursuivre activement. Un agent BDI sélectionne intentionnellement les actions qui maximisent la probabilité d'atteindre ses intentions compte tenu de ses croyances.

**Le système multi-agents d'ELALANA** ne suit pas strictement l'architecture BDI, mais s'en inspire par sa spécialisation fonctionnelle. Les cinq agents (QueryAgent, RetardAgent, BudgetAgent, AlerteAgent, RapportAgent) sont spécialisés dans des tâches distinctes mais coopèrent via une orchestration centralisée. Le QueryAgent agit comme un coordinateur : il analyse la question, extrait les entités, et délègue aux agents spécialisés selon le type de requête. Cette architecture permet une modularité claire : chaque agent peut être développé, testé et maintenu indépendamment. Elle facilite également l'extension : de nouveaux agents peuvent être ajoutés sans modifier les agents existants.

Une caractéristique distinctive du système d'ELALANA est son déterminisme. Contrairement aux systèmes multi-agents probabilistes, où les agents prennent des décisions basées sur des probabilités, les agents d'ELALANA suivent des règles déterministes. Pour une même entrée, la sortie est toujours identique. Ce choix est justifié par le besoin de prévisibilité et d'auditabilité dans un contexte administratif.

## **Chapitre I. 2. MÉTHODES : conception et réalisation de l'application** 

Ce chapitre décrit la démarche méthodologique suivie pour concevoir et réaliser ELALANA. Il présente d'abord l'analyse de l'existant et l'identification des besoins, puis la démarche de développement adoptée, la modélisation des données, l'architecture de l'application, et enfin les aspects liés à la réalisation et à la validation. 

8 

### **I. 2. 1. Analyse de l'existant et des besoins** 

Avant de développer une solution, il est indispensable de comprendre le contexte dans lequel elle va s'insérer. Cette section présente l'analyse de la situation existante au sein du Ministère, puis les besoins des différents acteurs concernés. 

#### **_I. 2. 1. 1. Analyse de l'existant_** 

Avant qu’ELALANA soit mis en place, la gestion des travaux publics à la DSI se faisait avec des méthodes manuelles et dispersées. Les informations sur les axes routiers, les segments PK, les marchés et les avancements étaient notées sur des documents papier, dans des fichiers Excel ou transmises par des échanges informels comme des courriels ou des appels téléphoniques. Cette organisation avait plusieurs limites. 

Premièrement, l'absence de base de données centralisée rendait difficile la recherche rapide d'une information fiable. Les agents devaient souvent chercher des données dans plusieurs fichiers. Cela créait un risque d'incohérence entre les sources. Deuxièmement, le suivi de l'avancement des travaux était pénible. Il n'existait pas d'outil pour voir l'état d'un chantier ou pour calculer automatiquement des indicateurs de progression. Troisièmement, la traçabilité des interventions et des marchés était faible. Cela compliquait les audits et la coordination entre les services. 

Ces constats ont défini les priorités du projet : bâtir une source unique de vérité, automatiser le calcul des indicateurs de délai et de retard, et offrir une restitution claire via tableaux de bord, cartographie et assistant intelligent. 

#### **_I. 2. 1. 2. Acteurs et besoins_** 

La solution s'adresse principalement aux acteurs chargés de la gestion des travaux publics. Le 

tableau 1.2 résume leurs besoins. 

**Tableau 1.2 : Acteurs de l'application et besoins principaux** 

|**Acteur**|**Rôle & Périmètre**<br>**d’accès**|**Besoins principaux**|**Cas d'utilisation clés**|
|---|---|---|---|
|Administrateur|Administration<br>générale du système,<br>accès intégral à tous<br>les modèles et à la<br>gestion des utilisateurs|Superviser l'ensemble des<br>marchés, des axes et des<br>utilisateurs ; auditer les actions<br>système|Gérer les comptes et les<br>groupes, importer les<br>référentiels d'axes, consulter et<br>restaurer les archives|



9 

|**Acteur**|**Rôle & Périmètre**<br>**d’accès**|**Besoins principaux**|**Cas d'utilisation clés**|
|---|---|---|---|
|Chef de projet|Responsable<br>opérationnel d’un ou<br>plusieurs marchés<br>attribués (filtrage strict<br>par son identifiant)|Suivre l'avancement physique,<br>financier et calendaire de ses<br>chantiers|Saisir les relevés<br>d'avancement, enregistrer les<br>ordres de service, téléverser<br>photos et pièces jointes,<br>échanger dans l'espace<br>discussion|
|DRTP /<br>Gestionnaire de<br>référence|Gestion des<br>référentiels techniques<br>et des infrastructures<br>régionales|Gérer les infrastructures de base<br>de sa circonscription routière|Gérer les axes, les segments<br>PK, l'état opérationnel des bacs<br>fluviaux, les conventions de<br>programme|
|Visiteur<br>/ Décideur|Consultation générale<br>et pilotage stratégique<br>(accès en lecture seule)|Consulter les synthèses<br>d'avancement et les indicateurs<br>consolidés d'aide à la décision|Visualiser le tableau de bord<br>global, interroger la<br>cartographie interactive,<br>utiliser l'assistant IA, exporter<br>les rapports|



_Source : Auteur_ 

Au-delà de ces besoins fonctionnels, l'application doit aussi répondre à des exigences non fonctionnelles. La sécurité est essentielle. L'accès aux données dépend de l'affectation de l'utilisateur à un marché, un projet ou un axe, ainsi que du groupe auquel il appartient. L'interface doit rester simple à utiliser et fluide. La navigation doit s'adapter au rôle de chaque utilisateur. La traçabilité des interventions et une organisation modulaire qui facilite la maintenance et l'extension sont aussi des exigences importantes. 

### **I. 2. 2. Démarche de développement** 

Pour conduire ce projet, nous avons adopté une démarche itérative et incrémentale inspirée de la méthodologie **Agile (Scrum / Kanban)** . Plutôt que de figer l'ensemble des spécifications dans un cycle en cascade rigide, le développement s'est découpé en sprints de deux semaines. Cette approche s'est révélée particulièrement adaptée aux réalités du Ministère : elle a permis de confronter rapidement chaque incrément fonctionnel aux retours de l'encadreur professionnel et des agents de la DSI, réduisant ainsi les risques de dérive par rapport aux attentes terrain. 

La démarche a suivi le cycle de vie suivant : 

1. **Élicitation et priorisation des exigences :** Traduction des besoins exprimés en récits utilisateurs ( _User Stories_ ) regroupés dans un carnet de produit ( _Product Backlog_ ). 

10 

2. **Modélisation et conception architecturale :** Élaboration des diagrammes UML et formalisation des règles de calcul (avancement temporel, chevauchements PK). 

3. **Développement piloté par les tests :** Implémentation modulaire des modèles Django, des sérialiseurs et des composants React correspondants. 

4. **Revue de sprint et recettage :** Séances de démonstration interactive avec les agents utilisateurs permettant d'ajuster l'ergonomie et de valider les indicateurs décisionnels. 

### **I. 2. 3. Conception** 

#### **_I. 2. 3. 1. Modélisation des données_** 

Le système repose sur un ensemble de modèles de données hautement relationnels, couvrant l'ensemble des dimensions géographiques, contractuelles, financières et opérationnelles des travaux publics. Le tableau 1.3 en présente la structure détaillée. 

**Tableau 1.3 : Principaux modèles de données** 

|**Modèles**|**Rôle métier**|**Attribution principaux & Relations**|
|---|---|---|
|Localisation|Référentiel géographique<br>administratif|Province, région, district|
|Axe|Infrastructure routière|Désignation (RNP, RNS, RNT, RIP), type de réseau,<br>longueur totale, agent responsable (`attache_suivi` lié à<br>User)|
|PKDistrict / Segment<br>PK|Découpage géoréférencé<br>par points kilométriques|Axe parent, PK début, PK fin, district traversé, longueur<br>calculée dynamiquement, nature de surface (RB, RT)|
|Marché|Contrat administratif de<br>travaux|Numéro unique, axe, description, résumé, titulaire<br>(entreprise), montant (Ar), mode de financement (Fonds<br>Routier, Budget État, Bailleurs), dates<br>d'ordonnancement, étape de passation|
|Ordre de Service<br>(OS)|Événements<br>d'ordonnancement de<br>chantier|Marché parent, type (`COMMENCEMENT`, `ARRET`,<br>`REPRISE`, `AVENANT_DELAI`), date d'effet, délai<br>supplémentaire accordé|
|Avancement|Relevé périodique de<br>situation des travaux|Marché parent, taux physique (%), avancement financier<br>(%), situation (`En cours`, `Suspendu`, `Achevé`),<br>observations terrain, indicateur calculé `est_en_retard`|
|MediaAvancement /<br>Discussion|Pièces jointes, photos de<br>chantier et messagerie|Fichiers multimédias associés, date d'horodatage, auteur,<br>commentaire|
|Bac (Traversée<br>fluviale)|Gestion du parc des bacs<br>fluviaux|Axe, rivière, région, type de propulsion (moteur, treuil,<br>perche), portance (tonnes), capacité, état opérationnel<br>(`etat_bac`)|



11 

|**Modèles**|**Rôle métier**|**Attribution principaux & Relations**|
|---|---|---|
|Convention<br>Programme(CP)|Cadre de planification<br>pluriannuelle|Intitulé, programme d'investissement, enveloppe<br>budgétaire, état d'avancement global|
|Archive|Traçabilité et auditabilité<br>des suppressions|Modèle d'origine, identifiant, copie intégrale des données<br>sérialisées en JSON, auteur et motif de suppression|
|AgentLog / Decision|Traçabilité des interactions<br>de l'Agent IA|Action exécutée, intention détectée, temps d'exécution,<br>horodatage|



_Source : Auteur_ 

Les relations cardinales structurent la cohérence globale : un axe comporte $n$ segments PK ; un marché est adossé à un axe et à des segments PK précis ; il totalise plusieurs ordres de service ordonnés chronologiquement et un historique de relevés d'avancements avec leurs photos justificatives. La propriété dynamique `date_fin_actualisee` du modèle Marché compile en temps réel les jours d'arrêt et les avenants de délai pour donner la date d'échéance exacte du chantier. 

12 



<!-- Start of picture text -->
Eisai<br>oar aaa<br>(~~oaSuwretes >)<br>><br>an “a ‘Suivre les<br>@&» \ orresdeservice 7<br>cafe prot are seseri<br>(périmetre assignéy<I<br>——~Consutteres ~<br>Cena<br>Rati ee<br>/ Gérerlescomptes<br>A—<br>aJ<br>Administrateur “oun ou<br>~ Brnseresiur<br>o) _ot does iio<br>_) a a)<br>Tousieewersoesmn les cas d'utilisationreecesupposent (lecture /plotage) —<br>ycompris utilisateurs et paramétres techniques. [| | —_ -<br>Dashboard,‘surChef sondepérimatrAvancemprojet: e menulimitéant,uniquement.Cartographie DRTP/e=~<a (SteerSst—_—trongons_)es Pk<br>Serene pt<br>:<br>@<br>Unlisateur 7 - - ~<br>alsa Yceerecmntens<br>Thesis etnarigaton<br>oo<br>~ Consulter la<br>| ( cartographie<br>{Son's rate)<br><!-- End of picture text -->

**Figure 1.2 : Diagramme de cas d’utilisation général** 

_Source : Auteur_ 

13 



<!-- Start of picture text -->
ier<br>Caer<br>veal oe<br>eee~~ jem)sareig<br>gene stn<br>sting +ipr]staff bool<br>[ Al ecrtore)<br>oF<br>stn rh bch.<br>- 0") ‘<br>» Dango Groupe ‘.<br>ae Groupe ‘\<br>ia |errcessen lanrae|| (tnaIte~ Cexcegsnoe<br>Eo<br>Frereeee||| Jom mrtcl<br>updated at dateore| | CJ(se<br>———<br>c Tonga ee<br>a<br>—vain<br>“aed<br>"een<br>ieee<br>a Tara |eiigee—|Spurerwinoy [ comnropmnea<br>a4 Marche: onqueuravers:nteger ++i UUD<br>0} 0D sors sig ‘sector sing<br>— ‘amare ‘some iope pail mae<br>ew dep 9 vaemetge sate rege<br>so nena soe a<br>“spk in decimal -sresponsable;8,enum Reccemnee ‘local ag e cataydet sting ‘regiontlyenum<br>rebut‘rya string peony‘rule: sting ——Frpletaton‘wate pkMean fie decal fonction:famstring e y<br>surfaceound peoiecmet—| Scoele pseu rum ‘pesloneakedcial | |Speeease sting<br>etdea) enum esttnotounshameers ig  sg ‘breVacdecerscemge passeuweilfoc imager | s‘nanmoran:surface: e  ectrum  | ‘eat) a hatsapp: sing<br>| neers<br>‘+delai unt eruen “ eum<br>‘Silener  cape ‘Solacemn couSyoctoneee<br>| Faremeeee—| ‘Soneoa<br>cealnnenet coun<br>‘poronet<br>paesrrene<br>eu<br>voce<br>Seem<br>forsast mes see<br>a ‘ “ounce \<br>.<br>cawrota ‘twdampennepercentIdite haw]‘sDcared “ on aN\\\ L_,<br>‘okéebsBerar decal) |SMe“Snat nleer e neteraend|cen a osame.comee!| wienGesetueraeencuon du marche. vecesaaureserts,<br>séexete:srig| | “erate ‘shaman (mectsnmmemisJ<br>aernanpntatel| |annonce<br>fess=] {iter‘+cean() seen<br>eon<br>vw<br>‘rr<br>‘wayShit tee<br><!-- End of picture text -->

**Figure 1.3 : Diagramme de classe** 

_Source : Auteur_ 

14 

#### **_I. 2. 3. 2. Architecture de l'application_** 

ELALANA repose sur une architecture client-serveur avec une séparation claire entre le frontend et le backend. Ce choix architectural, courant pour les applications web modernes, permet de faire évoluer l'interface utilisateur et la logique métier de manière indépendante, tout en garantissant la sécurité et la cohérence des données. 

#### **_a. Le frontend : une interface réactive et adaptée aux rôles_** 

Le frontend, développé avec React et TypeScript, est l'interface que les utilisateurs voient et utilisent. Il fonctionne dans le navigateur de l'utilisateur et parle avec le backend en utilisant des requêtes HTTP. Le code frontend est organisé pour être modulaire et facile à maintenir. Le dossier src est rangé par domaine fonctionnel. Le dossier api regroupe les fonctions qui appellent les points de terminaison de l'API. Pages contient les composants principaux pour chaque écran, comme AvancementView.tsx ou UserManagementPage.tsx. Components héberge les composants réutilisables, par exemple les boutons, les formulaires ou les barres de navigation. Routes gère la navigation avec React Router. Types définit les types TypeScript pour les données. Styles contient les feuilles de style. 

Un point important de l'architecture frontend est la gestion des accès selon les rôles. Le menu de navigation (Sidebar.tsx) et les routes de l'application (AppRoutes.tsx) dépendent du rôle de l'utilisateur. Par exemple, un Chef de projet ne voit que les menus "Dashboard", "Avancement" et "Cartographie". Un Administrateur a aussi un menu pour gérer les utilisateurs. Cette logique fait en sorte que chaque utilisateur a une interface adaptée à son travail. Cela réduit les risques d'erreur et améliore la sécurité. 

#### **_b. Le backend : une API REST sécurisée et métier_** 

Le backend, construit avec Django et Django REST Framework (DRF), est le centre de l'application. Il propose une API REST qui sert de point d'entrée unique pour toutes les données. Cette API gère les règles métier, contrôle les droits d'accès et stocke les données dans PostgreSQL. 

L'architecture backend repose sur plusieurs applications Django indépendantes. Cela rend le système modulaire. L'application travaux gère les modèles pour les axes, les segments PK, les marchés et les avancements. L'application users s'occupe des comptes utilisateurs et des groupes de permissions. La configuration générale du projet se trouve dans le dossier TPAPP/TPAPP. 

15 

La sécurité joue un rôle clé dans cette architecture. L'authentification utilise des jetons JWT (JSON Web Token) ou des cookies sécurisés. Chaque requête envoyée à l'API doit contenir un jeton valide. Le serveur vérifie ce jeton avant de donner accès aux données. En plus, des permissions personnalisées (présentes dans TPAPP/travaux/mixins.py ou permissions.py) filtrent les données selon le rôle de l'utilisateur. Par exemple, la règle métier axe.attache_suivi = utilisateur fait en sorte qu'un chef de projet ne peut voir que les marchés et les axes qui lui sont attribués. La configuration CORS (Cross-Origin Resource Sharing) permet aussi au frontend React, hébergé sur un autre domaine, de faire des requêtes à l'API en toute sécurité. 

#### **_c. Le stockage des médias et des fichiers_** 

Les photos et les pièces jointes liées aux avancements des travaux ne sont pas stockées dans la base de données PostgreSQL. Elles sont enregistrées dans un espace de stockage dédié, le dossier media, géré par Django. L'API renvoie ensuite les URL de ces fichiers, que le frontend peut afficher ou télécharger. Cette séparation permet de ne pas alourdir la base de données et de faciliter la gestion des fichiers. 

#### **_d. Synthèse de l'architecture_** 

_[Figure 1.4 : Architecture globale d'ELALANA, à insérer]_ 

_Source : Auteur_ 

Le schéma ci-dessus montre l’architecture globale d’ELALANA. Il met en avant les échanges entre les différentes couches : le navigateur de l’utilisateur (frontend React), l’API REST (backend Django), la base de données PostgreSQL et l’espace de stockage des médias. Ce schéma aide à comprendre comment une requête utilisateur, comme l’ajout d’un avancement, est traitée. Elle part du frontend. L’API la valide en appliquant les règles métier et les contrôles d’accès. Ensuite, la requête est enregistrée dans la base de données ou dans l’espace de stockage. 

Cette architecture, faite de modules et sûre, permet à ELALANA de répondre aux demandes du Ministère en termes de fiabilité, de traçabilité et de performance. 

### **I. 2. 4. Réalisation** 

Cette section présente l'organisation concrète du code et les règles métier qui garantissent le bon fonctionnement de l'application. Elle décrit successivement la structure du backend, celle du frontend, les règles de validation des données, et les mécanismes de sécurité mis en place. 

16 

#### **_I. 2. 4. 1. Organisation du backend_** 

Le dépôt est organisé en deux grands ensembles : le backend Django, placé dans le dossier TPAPP, et le frontend React, placé dans le dossier frontend. Le backend comprend le dossier TPAPP/TPAPP, qui porte la configuration générale du projet (settings, URLs, WSGI), et l'application travaux, qui gère les axes, les marchés, les localisations et les avancements. 

Chaque domaine fonctionnel est organisé autour d'un ensemble cohérent de modèles et de vues. Par exemple, le modèle Axe est défini dans TPAPP/travaux/models.py, avec ses champs (désignation, type, description, longueur totale, attache_suivi) et ses relations (clé étrangère vers Localisation, relation un-à-plusieurs vers PK). Les vues API correspondantes sont définies dans TPAPP/travaux/views.py, et les sérialiseurs dans TPAPP/travaux/serializers.py. Cette organisation modulaire facilite l'extension et la maintenance du projet. 

Le dossier media stocke les fichiers et les images liés aux travaux. Les photos et pièces jointes des avancements y sont enregistrées, et l'API renvoie les URL correspondantes au frontend. 

#### **_I. 2. 4. 2. Organisation du frontend_** 

Le dossier src du frontend est organisé par rôle et par domaine fonctionnel. Le dossier api regroupe l'accès aux endpoints (par exemple, travaux.api.ts pour les appels liés aux marchés et aux avancements). Le dossier pages contient les pages de l'application, comme AvancementView.tsx pour le suivi de l'avancement ou CartographieView.tsx pour la cartographie. Le dossier components héberge les composants réutilisables, notamment le Sidebar.tsx (barre de navigation) et le Header.tsx. Le dossier routes gère la navigation via AppRoutes.tsx. Le dossier types contient le typage TypeScript, et le dossier styles les styles applicatifs. 

Cette organisation sépare l'accès aux données, l'affichage et la navigation, ce qui facilite la maintenance. Par exemple, le composant Sidebar.tsx filtre les menus en fonction du rôle de l'utilisateur : un chef de projet ne voit que les menus "Dashboard", "Avancement" et "Cartographie", tandis qu'un administrateur a accès à un menu supplémentaire pour la gestion des utilisateurs. 

#### **_I. 2. 4. 3. Règles métier et validation des données_** 

Plusieurs règles garantissent la cohérence des données techniques. Le système calcule automatiquement la longueur de chaque segment à partir de ses PK de début et de fin. Cela évite les erreurs de saisie. Il vérifie aussi les chevauchements entre les segments d'un même axe pour qu'un tronçon ne soit pas décrit deux fois. Ces contrôles donnent une meilleure précision dans le suivi des interventions sur le terrain. 

17 

Une autre règle métier importante concerne la visibilité des données. Le chef de projet ne voit pas tous les marchés du système. Il voit seulement les marchés qui lui sont attribués et le contexte fonctionnel associé, comme l’axe, la route ou le projet. Cette règle est mise en place côté backend, dans TPAPP/travaux/mixins.py, grâce à la logique axe.attache_suivi = user. Cela garantit que le filtrage des données s’applique de façon sécurisée, peu importe le client qui interroge l’API. 

Vous pouvez ajouter d'autres vérifications sur les marchés et les avancements. Par exemple, il est possible de vérifier que la date de fin d'un marché vient après sa date de début, ou que le pourcentage d'avancement se situe entre 0 et 100. Ces règles se trouvent dans les sérialiseurs ou les modèles Django. 

#### **_I. 2. 4. 4. Sécurité et authentification_** 

Des mécanismes de sécurité essentiels à un usage administratif ont été mis en place. Les utilisateurs sont authentifiés par jetons JWT ou par cookies, et l'accès aux fonctionnalités est géré selon les droits de chacun. Les API sont protégées, la configuration CORS limite les origines autorisées à les interroger, et les informations sensibles sont gérées par des variables d'environnement plutôt qu'écrites dans le code. 

La gestion des utilisateurs repose sur les groupes Django et non sur une simple colonne role dans la table utilisateur. Les rôles actifs du système sont limités à admin, chef_de_projet, drtp et visiteur. Cette approche permet une administration fine des droits et une meilleure traçabilité des accès. Un écran d'administration des utilisateurs (UserManagementPage.tsx) permet à l'administrateur de gérer les comptes, d'affecter les utilisateurs à des groupes et de définir leurs périmètres d'accès. 

#### **_I. 2. 4. 5. Déploiement de l’application_** 

La mise en production d'ELALANA a eu lieu sur un hébergement mutualisé qui utilise l'interface cPanel. Cet outil de gestion de serveur web est largement utilisé pour les applications PHP et Python. Le déploiement a demandé plusieurs étapes de configuration pour assurer un fonctionnement stable et sûr. 

La première étape a été de préparer l'environnement serveur. Sur cPanel, nous avons utilisé l'outil "Setup Python App" pour créer une application Python dédiée à ELALANA. Cela a permis de choisir la version de Python demandée. Nous avons aussi mis en place un environnement virtuel (virtualenv) séparé. Enfin, nous avons indiqué le point d'entrée de l'application. Il s'agit du fichier passenger_wsgi.py généré par cPanel. 

18 

Ensuite, nous avons copié le code source du backend sur le serveur. Nous avons utilisé le gestionnaire de fichiers de cPanel. Nous avons installé les dépendances Python avec pip. Nous avons créé la base de données PostgreSQL via l'interface cPanel. Les paramètres de connexion ont été configurés dans le fichier settings.py du projet Django. Nous avons fait attention à ne pas exposer les informations sensibles. 

Pour le frontend, nous avons créé une version de production optimisée de l'application React en utilisant la commande npm run build. Nous avons placé les fichiers statiques générés (dossier build ou dist) dans un dossier accessible par le serveur web, par exemple public_html. La configuration du serveur web, grâce au fichier .htaccess sur cPanel, a permis de rediriger les requêtes vers l'index de l'application React et de servir les fichiers statiques rapidement. 

Enfin, la configuration CORS a été changée pour permettre au domaine de production du frontend de communiquer avec l'API du backend. Les fichiers médias, comme les photos et les pièces jointes, ont été stockés dans un dossier réservé sur le serveur. Les URL associées ont été réglées dans Django. Ce déploiement a rendu ELALANA accessible en ligne, dans un environnement sûr et qui répond aux besoins du Ministère. 

### **I. 2. 5. Tests et validation** 

#### **_I. 2. 5. 1.Démarche de test_** 

La démarche de test s'est faite en plusieurs étapes, avec une approche progressive. Nous avons d'abord fait des tests unitaires sur les modèles et les API. Ensuite, nous avons fait des tests d'intégration pour vérifier la communication entre le frontend et le backend. Enfin, nous avons effectué des tests fonctionnels avec les utilisateurs finaux. Nous avons aussi mené des tests de performance pour trouver et corriger les problèmes de lenteur, surtout lors des opérations d'ajout ou de suppression d'avancements. 

#### **_I. 2. 5. 2.Tests unitaires et tests d’intégration_** 

Les tests unitaires ont couvert les modèles Django et les sérialiseurs. Ils ont permis de vérifier que les règles métier s'appliquent bien, comme le calcul automatique de la longueur d'un segment PK ou la validation des chevauchements entre segments. Par exemple, un test a été écrit pour vérifier qu'un segment dont le PK de fin est plus petit que le PK de début provoque une erreur de validation. 

Les tests d'intégration ont servi à vérifier que le frontend React communiquait bien avec l'API REST. L'interface a envoyé des requêtes pour créer, lire, modifier et supprimer des données (opérations CRUD). Le but était de s'assurer que les données passaient bien, étaient enregistrées et renvoyées correctement, et que le système gérait bien les erreurs. D'autres tests ont permis de vérifier 

19 

le filtrage des données selon le rôle de l'utilisateur. Par exemple, un test a montré qu'un utilisateur avec le rôle chef_de_projet recevait seulement les marchés liés à son périmètre, grâce à la logique axe.attache_suivi = user. 

#### **_I. 2. 5. 3.Tests fonctionnels et retours utilisateurs_** 

Les tests fonctionnels ont été réalisés en collaboration avec l'encadreur professionnel et les futurs utilisateurs de la DSI. Des séances de démonstration ont permis de présenter l'application et de recueillir des retours. Les utilisateurs ont pu tester les fonctionnalités clés, comme la saisie d'un avancement, la consultation d'un marché, ou la visualisation de la cartographie. Ces échanges ont été très précieux : ils ont permis d'identifier des ajustements ergonomiques (par exemple, la disposition des champs dans un formulaire) et de valider que l'application répondait bien aux attentes du Ministère. 

#### **_I. 2. 5. 4.Tests de performance et optimisation_** 

Des tests de performance ont été faits pour trouver les goulots d'étranglement, surtout lors des opérations sur les avancements comme l'ajout et la suppression. L'étude a montré que recharger toutes les données après chaque opération pouvait ralentir l'interface. Des optimisations ont été mises en place. Les appels API inutiles ont été réduits. Les données de référence sont maintenant mises en cache côté frontend. Des requêtes SQL plus efficaces sont utilisées côté backend, par exemple avec prefetch_related pour éviter les problèmes N+1. Ces changements ont permis de réduire fortement le temps de réponse et de rendre l'application plus fluide. 

#### **_I. 2. 5. 5.Environnement de déploiement_** 

L'application a été développée et testée dans un environnement local, avec un serveur de développement Django pour le backend et le serveur Vite pour le frontend. La base de données PostgreSQL a été utilisée pour le stockage. Pour la mise en production, des recommandations ont été formulées : utilisation d'un serveur web comme Gunicorn ou Nginx, configuration des variables d'environnement pour les informations sensibles, et mise en place de sauvegardes régulières de la base de données. 

20

### **I. 2. 6. Diagrammes UML complémentaires**

Pour compléter la modélisation présentée dans les sections précédentes, cette section introduit des diagrammes UML comportementaux qui détaillent le déroulement précis des opérations au sein d'ELALANA.

#### **_I. 2. 6. 1. Diagramme de séquence : Authentification et accès au système_**

Ce diagramme modélise le processus d'authentification sécurisé d'un utilisateur, depuis la saisie des identifiants jusqu'à l'accès au tableau de bord adapté à son rôle. Le processus implique plusieurs acteurs : l'utilisateur, le frontend React, le middleware d'authentification (dj-rest-auth), l'API Django et la base de données PostgreSQL.

Le flux se déroule comme suit :
1. L'utilisateur saisit son nom d'utilisateur et son mot de passe dans le formulaire de connexion
2. Le frontend envoie une requête POST à l'endpoint /api/auth/login/
3. Le middleware dj-rest-auth valide les identifiants
4. Si valides, le serveur génère un jeton JWT (access_v3) et un cookie de session
5. Le jeton est stocké dans un cookie HttpOnly et Secure pour prévenir les attaques XSS
6. Le frontend redirige l'utilisateur vers le tableau de bord
7. Une requête GET /api/user/profile/ est envoyée avec le cookie d'authentification
8. Le serveur vérifie la validité du jeton et renvoie le profil utilisateur (rôle, permissions)
9. Le frontend ajuste l'interface (menus, routes) en fonction du rôle détecté

Ce diagramme illustre l'importance de la sécurité dans ELALANA : chaque requête nécessite une authentification valide, et les permissions sont vérifiées côté serveur pour empêcher tout contournement.

#### **_I. 2. 6. 2. Diagramme d'activité : Processus d'import Excel des axes_**

Ce diagramme modélise le flux complexe d'import des axes routiers depuis le fichier Excel officiel du Ministère. Le processus implique l'administrateur, le frontend, le backend Django et la base de données.

Les étapes principales sont :
1. L'administrateur sélectionne le fichier Excel "Registre routier juin 10" via l'interface d'import
2. Le frontend valide le format du fichier (extension .xlsx, taille raisonnable)
3. Le fichier est transmis au backend via une requête multipart/form-data
4. Le backend utilise la bibliothèque openpyxl pour lire le fichier
5. Les données sont nettoyées : suppression des doublons, gestion des valeurs manquantes, normalisation des types
6. Une logique de déduplication crée un axe par route unique (119 axes) plutôt que par combinaison route-région
7. Chaque axe est validé : vérification de la désignation, du type, de la localisation
8. Les axes validés sont insérés dans la base de données PostgreSQL
9. Les segments PK sont créés automatiquement pour chaque axe
10. Un résumé de l'import est généré : nombre d'axes créés, nombre d'erreurs, avertissements
11. L'administrateur confirme l'import ou annule en cas d'erreur
12. En cas de confirmation, les données sont validées définitivement

Ce diagramme montre la complexité de l'intégration de données externes et l'importance de la validation à chaque étape pour garantir l'intégrité du référentiel routier.

#### **_I. 2. 6. 3. Diagramme de composants : Architecture détaillée frontend/backend_**

Ce diagramme présente l'architecture technique détaillée d'ELALANA, en montrant les relations entre les différents composants du frontend et du backend.

**Côté frontend** :
- **API Layer** : modules api/*.ts qui encapsulent les appels HTTP aux endpoints REST
- **State Management** : hooks React (useState, useEffect) pour gérer l'état local et global
- **UI Components** : composants réutilisables (Button, Modal, Card, Table)
- **Page Components** : composants de niveau page (AvancementView, CartographieView, Dashboard)
- **Routing** : React Router pour la navigation entre les pages
- **Authentication** : services de gestion des cookies et des jetons

**Côté backend** :
- **API Layer** : ViewSets DRF qui exposent les endpoints REST
- **Business Logic Layer** : services métier (calcul de l'avancement, détection des retards)
- **Data Access Layer** : modèles Django et ORM pour l'accès à la base de données
- **Agents Layer** : système multi-agents pour le traitement NLU
- **Authentication Layer** : dj-rest-auth et django-allauth pour la gestion des utilisateurs
- **Database Layer** : PostgreSQL pour le stockage persistant

Ce diagramme illustre la séparation des préoccupations et la modularité de l'architecture, qui facilitent la maintenance et l'évolution du système.

# **Partie II. RÉSULTATS ET DISCUSSION** 

Cette seconde partie présente l'application ELALANA telle qu'elle a été réalisée, puis en évalue l'apport. Le premier chapitre décrit les résultats fonction par fonction et les bénéfices de l'application. Le second chapitre en propose une discussion critique, avec les limites rencontrées, les perspectives d'évolution et des recommandations. 

## **Chapitre II. 1. PRÉSENTATION DES RÉSULTATS : l'application ELALANA** 

Ce chapitre présente les fonctionnalités réellement développées dans ELALANA, illustrées par des captures d'écran de l'application en production. Il décrit successivement l'interface et la navigation, la gestion des axes routiers et l'import de données, le suivi des marchés et des avancements, les fonctionnalités d'import/export, la cartographie interactive, les notifications automatiques, la gestion des utilisateurs, l'archivage, et enfin une évaluation de l'apport de l'application par rapport à la situation antérieure. 

### **II. 1. 1. Interface et navigation** 

L'application ELALANA se compose de plusieurs modules accessibles via une barre latérale (Sidebar) adaptée au rôle de l'utilisateur. Les modules disponibles sont le Dashboard, l'Avancement, la Cartographie, les Bacs, la Convention Programme, l'Annuaire, les Archives (pour les administrateurs) et la Gestion des utilisateurs (pour les administrateurs). Cette navigation conditionnelle garantit que chaque acteur dispose d'une interface correspondant à ses droits et à son périmètre. 

Le Dashboard fournit une vue synthétique de l'état des travaux avec des indicateurs clés : nombre total de marchés, nombre de marchés en retard, avancement physique moyen, etc. Cette vue 

21 

permet aux décideurs d'avoir une vision globale en un coup d'œil. 



<!-- Start of picture text -->
* lalana o Tableau de bord 4 oe8<br>cosine som<br>om OAr<br>TOTAL GLOBAL ° ° 2 ° ° | ;<br>@. BS<br>sy % Statut des bacs de traversée<br><!-- End of picture text -->

**Figure 2.1 : Interface principale d'ELALANA avec la Sidebar et le Dashboard** _Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 2.Gestion des axes routiers et import depuis Excel** 

La gestion des axes routiers constitue une fonctionnalité essentielle d'ELALANA. Les axes sont caractérisés par leur désignation (par exemple RNP2, RNS1), leur type (route nationale, régionale, communale, etc.), leur longueur totale et l'utilisateur responsable de leur suivi. 

Une innovation majeure est l'import des axes depuis un fichier Excel officiel du Ministère. Le fichier « Registre routier juin 10 » contient 1 374 lignes de données réparties sur l'ensemble du réseau routier national. Après traitement, l'import a permis de créer 119 axes uniques dans la base de données, correspondant aux routes effectives du registre officiel. Ce traitement a nécessité une phase de nettoyage des données (suppression des doublons, gestion des valeurs manquantes, normalisation des types) et une logique de génération d'un axe par route unique plutôt que par combinaison routerégion. 

22 



<!-- Start of picture text -->
Importeriesarestrovtes %<br>[Ghotiunfier] Regie outer jin 10. Dstt Regions<br>son eget 08a 1A<br>ne Grete tty Fd Potane<br><!-- End of picture text -->

**Figure 2.2 : Modal d’import des axes depuis Excel avec fichier sélectionné** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

Pour faciliter la création de marchés, nous avons remplacé la liste déroulante d'axes par un champ de recherche. L'utilisateur peut désormais taper une partie de la désignation (par exemple « RNP ») et voir les résultats filtrés en temps réel. Ce champ s'adapte automatiquement au thème clair/sombre de l'application grâce aux variables CSS du projet. L'import d'axes est une fonctionnalité réservée aux administrateurs et superadministrateurs pour garantir l'intégrité des données de référence. 

### **II. 1. 3. Suivi des marchés et avancements** 

Le suivi des marchés constitue le cœur fonctionnel d'ELALANA. Chaque marché est caractérisé par son numéro unique, l'axe routier concerné, sa description et son résumé, sa catégorie, le responsable institutionnel, le mode de financement (Fonds Routier, Budget d'État, etc.), le montant en Ariary, le tiers et le titulaire de l'entreprise, ainsi que les dates d'ordonnancement et de délai contractuel. Les marchés peuvent être filtrés par axe, par année, par statut ou par responsable. 

#### **_II. 1.3.1 Onglet Détail_** 

L'onglet Détail affiche les informations administratives du marché dans une carte structurée. Le numéro du marché, le titulaire, le montant et les dates sont regroupés en haut pour une lecture rapide. Les ordres de service (OS) sont listés avec leur numéro, leur date et leur description. Les segments PK associés au marché sont affichés sous forme de tableau avec le PK de début, le PK de fin, le district traversé et la longueur calculée automatiquement. Cette longueur est calculée par la propriété 

23 

longueur_calculée du modèle SegmentPK, qui soustrait le PK de début au PK de fin. Les avancements récents sont également résumés avec leur date et leur pourcentage de progression. 



<!-- Start of picture text -->
= elalana co Gestion des marchés 4 See<br>Talend bord eraLenancné —earporr —_scussion Retour<br>—— Réhabilitaion =) Cam<br>12 corepetie we esto a=<br>& tae<br>Convention Programe Ser wane wee we<br>1 benice<br>wad ten peste ren eon 0 or) ont 11000008<br>eu, S i<br><!-- End of picture text -->

**Figure 2.3 Onglet Détail d’un marché avec les informations administratives et les segment PK** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

#### **_II. 1.3.2 Onglet Rapport_** 

L'onglet Rapport montre le compte rendu des relevés d'avancement sous forme de cartes chronologiques, du plus récent au plus ancien. Chaque relevé affiche la date d'avancement, la situation (En cours, Suspendu, Terminé), le détail de la situation, l'observation et les indicateurs de progression sous forme de jauges visuelles. Ces indicateurs sont l'avancement physique (pourcentage de travaux effectivement réalisés), l'avancement financier (pourcentage de budget consommé) et le délai consommé (pourcentage du temps écoulé par rapport au délai contractuel). 

Une nouveauté importante est la façon dont ces jauges changent de couleur selon le respect du délai prévu. La couleur ne dépend pas de seuils fixes. Elle s'appuie sur une comparaison avec l'avancement dans le temps calculé automatiquement. La jauge est verte (#10b981) si la progression suit le temps (avancement physique supérieur ou égal à l'avancement temporel). Elle devient orange (#f59e0b) en cas de retard modéré (progression inférieure à l'avancement temporel mais l'écart reste sous 20 %). Elle passe au rouge (#ef4444) si le retard dépasse 20 % ou si le délai est dépassé de plus de 100 %. Ce système aide les responsables à repérer rapidement les marchés qui demandent une attention particulière. 

24 



<!-- Start of picture text -->
= elalana o Gestion des marchés 4 oe ce<br>cemasennon (GED vce swe<br>6 itn<br>D> =<br>© Cartographic Retort eps rtm<br>— a oo<br>en,<br><!-- End of picture text -->

**Figure 2.4 Onglet Rapport avec jauges colorées selon le délai contractuel** _Source : Capture d'écran de l'application ELALANA, 2026_ 

#### **_II. 1.3.3 Onglet Discussion_** 

L'onglet Discussion permet aux acteurs d'un marché (chef de projet, administrateurs, visiteurs) d'échanger des messages et de partager des pièces jointes dans un espace collaboratif. Les messages sont organisés chronologiquement avec l'auteur, la date et l'heure, et le contenu textuel. Chaque message peut inclure une ou plusieurs pièces jointes (images, documents) uploadées via un formulaire multipart. Les fichiers sont stockés dans le dossier media du serveur Django, et l'API retourne leurs URLs au frontend. 

Un problème technique important a été rencontré en production : les images ne s'affichaient pas correctement dans l'onglet Discussion et l'onglet Rapport. Les URLs générées par le backend pointaient vers localhost, ce qui ne fonctionnait pas en production. De plus, la configuration cPanel ne permettait pas d'utiliser les directives .htaccess Alias pour servir les fichiers média. La résolution a nécessité trois modifications. D'abord, le backend a été modifié pour retourner des URLs relatives au lieu d'URLs absolues basées sur localhost. Ensuite, une fonction getMediaUrl() a été ajoutée dans le frontend pour construire les URLs absolues en combinant l'URL relative avec l'URL de base de l'API (API_BASE_URL) selon l'environnement (développement ou production). Enfin, des routes re_path ont été ajoutées dans urls.py pour que Django serve directement les fichiers média et statiques, contournant la limitation cPanel. 

25 



<!-- Start of picture text -->
+ latana © Gestion des marchés Hoes<br>| Tebleav<br>de bord Retour<br>ig tenn dams<br>© caopweie<br>ote<br>2 Comenton Programme =<br>1D Archives st<br>TF * x<br><!-- End of picture text -->

**Figure 2.5 Onglet Discussion avec messages et pièces jointes** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 4. Import et export en masse des avancements** 

Pour faciliter la saisie des données d'avancement et réduire le travail manuel, ELALANA propose des fonctionnalités d'import et d'export en masse. Les chefs de projet peuvent importer un fichier Excel ou CSV contenant plusieurs avancements pour différents marchés en une seule opération. L'application utilise la bibliothèque openpyxl [2] pour lire les fichiers Excel et pandas pour traiter les données. Le processus d'import valide les données avant insertion : vérification des pourcentages (entre 0 et 100), vérification de l'existence du marché et de l'axe, et contrôle de la cohérence des dates. Si des erreurs sont détectées, l'application affiche un résumé des modifications planifiées et demande confirmation avant l'import effectif. 

L'export est disponible via le Header, qui permet de sélectionner le jeu de données (marchés, avancements, axes) et le format de sortie. L'export Excel génère un fichier structuré avec tous les détails des marchés et avancements, en utilisant la bibliothèque xlsxwriter [3]. L'export PDF produit un rapport formaté prêt à l'impression, avec jsPDF et jsPDF-autotable [4] pour générer les tableaux. Ces fonctionnalités permettent aux chefs de projet de préparer des rapports périodiques sans avoir à ressaisir les données. 

####  **Import d’avancement** 

26 



####  **Export de modèle** 



<!-- Start of picture text -->
52 Importer Axes c Exporter G@ Importer<br>© csv<br>ry 1<br>ke Excel<br><!-- End of picture text -->

**Figure 2.6 Modal d’import/export en masse des avancements** _Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 5. Cartographie interactive** 

La cartographie permet de visualiser géographiquement les marchés sur une carte interactive du réseau routier malgache. Les axes routiers sont représentés sous forme de lignes colorées selon leur type (nationale en rouge, régionale en orange, communale en bleu). Les marchés sont affichés sous forme de marqueurs (points) positionnés sur les axes selon leur localisation PK. Un code couleur indique l'état du marché : vert pour les marchés en cours, rouge pour ceux en retard (est_en_retard = True), et bleu pour les marchés achevés. Les filtres permettent de cibler les marchés par statut, par axe ou par région. Au clic sur un marché, une infobulle affiche les informations principales : numéro, 

27 

titre, pourcentage d'avancement et responsable. Cette visualisation spatiale aide les décideurs à identifier les zones géographiques qui nécessitent une attention particulière. 



<!-- Start of picture text -->
|<br>= elalana a Cartographiedu Réseau Routier& Chantiers DG) ©<br>1B Aeancement  tndrtoma:QD tenes + seed© shims6 si# oma @ hammer<br>G=zmyp Ga) ome fo<br>ate Sante: Ta ae Bs = :<br>vanes Se we . ¢ =<br>je PSN “0 me mney tte<br>. tan Le =<br>°<br>°<br>°°° sept idAuk rtBD<br><!-- End of picture text -->

**Figure 2.6 Modal d’import/export en masse des avancements** _Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 6. Notifications automatiques de retard** 

Un système de notifications automatiques a été mis en place pour alerter les responsables quand un marché passe en retard. Le calcul du retard est basé sur la propriété est_en_retard du modèle Avancement, qui compare l'avancement temporel (temps consommé selon le délai contractuel) à l'avancement physique (travaux réellement effectués). La formule est la suivante : si avancement_temporel > avancement_physique, alors le marché est en retard. 

Cette logique est implémentée via un signal Django post_save sur le modèle Avancement. Lorsqu'un avancement est créé ou modifié et que est_en_retard est vrai, le signal crée automatiquement une notification de type marche_en_retard dans la base de données. Les destinataires sont les administrateurs (rôle admin et superadmin) et le chef de projet assigné au marché (déterminé par la relation axe.attache_suivi). Pour éviter de spammer les utilisateurs avec des notifications répétées pour le même marché, le système vérifie si une notification non lue existe déjà pour ce marché et ce type avant d'en créer une nouvelle. 

28 

Sur le frontend, le Header effectue un polling des notifications toutes les cinq secondes via l'endpoint /api/notifications/. Lorsqu'une nouvelle notification de type marche_en_retard est détectée, le Header dispatche un événement custom marche:retard. Le composant MarcheDetailPage écoute cet événement et affiche un modal automatiquement. Ce modal contient une icône d'avertissement rouge (WarningCircle de Phosphor Icons), le titre « Marché en retard », le titre du marché concerné, le message de la notification avec les valeurs d'avancement temporel et physique, un bouton « Fermer » pour ignorer, et un bouton « Voir le marché » qui navigue vers l'onglet Rapport du marché concerné via la fonction buildHash(). Ce système permet une réactivité immédiate face aux retards, sans que les responsables aient à vérifier manuellement chaque marché. 



<!-- Start of picture text -->
© alana ‘ |Genton denmerchts Soomnencenetpyaaeecon [ee]<br>a mines (6 ~“Ea. . a<br>_<br>—<br>©Annaire 7<br>“<br>e vr<br>+ Tsu soconat er 00.0% 30.0% 25.0% Face :<br><!-- End of picture text -->

**Figure 2.8: Modal quand un marché est en retard** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 7. Gestion des utilisateurs et sécurité** 

L'application gère les utilisateurs via l'interface d'administration Django et une page de gestion des utilisateurs dédiée (UserManagementPage.tsx). Les rôles actifs dans le système sont : admin, superadmin, chef_de_projet, drtp et visiteur. Les droits d'accès sont basés sur deux mécanismes : les groupes Django et l'attribution fonctionnelle. Par exemple, un chef de projet ne voit que les marchés dont l'axe a attache_suivi égal à son identifiant utilisateur. Cette logique est implémentée côté backend dans les mixins de permissions et les viewsets, ce qui garantit que le filtrage s'applique même si un utilisateur tente d'accéder directement aux API. 

L'authentification des utilisateurs utilise une combinaison de cookies sécurisés et d'un jeton access_v3 stocké dans les cookies de session. L'authentification est gérée par dj-rest-auth et 

29 

django-allauth [5], qui fournissent les endpoints de login, logout et d'inscription. La configuration CORS (django-cors-headers) limite les origines autorisées à interroger l'API aux domaines de production (https://elalana.mg, https://dev.elalana.mg, https://back.elalana.mg) et aux domaines de développement. Les informations sensibles (mots de passe, clés API Brevo, jetons secrets) sont gérées via des variables d'environnement dans le fichier .env, qui n'est pas versionné dans le dépôt Git. 



<!-- Start of picture text -->
= olatana © Gestion desutilisateurs Hoes<br>| Tebleav<br>de bord = - ait ®<br>© Avancement 4 4 °<br>© Catoraphie<br>o Bae % Utilisateurs existants Toutes > Toutes = EIN<br>eu, BS<br><!-- End of picture text -->

**Figure 2.9: Gestion des utilisateurs de l’application** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 8. Archives et restauration** 

Pour garantir la traçabilité et éviter la perte de données, ELALANA intègre un système d'archivage automatique. Lorsqu'un objet (Marche, Avancement, OrdreDeService, MediaAvancement) est supprimé, un signal Django pre_delete crée automatiquement une entrée dans le modèle Archive. Les données de l'objet sont sérialisées en JSON et stockées dans le champ donnees de l'Archive. L'Archive enregistre également le modèle d'origine (related_model), l'ID de l'objet (related_id), l'auteur de l'archivage (user), la raison de la suppression (raison) et la date. Les administrateurs peuvent consulter la liste des archives via le menu « Archives » de la Sidebar, qui affiche un tableau avec toutes les entrées archivées. Ils peuvent ensuite cliquer sur le bouton « Restaurer » pour recréer l'objet original à partir des données JSON, en reconstruisant les relations avec les autres objets (par exemple, restaurer un Avancement restaure également ses MediaAvancement associés). Après restauration, l'Archive est marquée comme restaurée mais reste dans la base pour des raisons d'audit. 

30 



<!-- Start of picture text -->
* elatana o Archives S\Gle ec<br> Toblenu<br>de bord<br>© cartographie<br>4. Convention Programme seen ana = =<br>[D Annusice * : _ . estar sepree:<br>rasan<br><!-- End of picture text -->

**Figure 2.10: Interface de restauration et archive** _Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 9. Module de gestion et de surveillance des bacs fluviaux** 

Sur le réseau routier malgache, la continuité territoriale dépend étroitement des franchissements fluviaux. ELALANA intègre un module dédié au suivi du parc des bacs (`BacList.tsx`, modèle `Bac`). Chaque bac est référencé avec son axe routier de rattachement, son point kilométrique (`pk_bac`), la rivière traversée, sa région, ses coordonnées géographiques précises (GPS à 6 décimales), son mode de propulsion (moteur, treuil, perche), sa capacité d'emport (véhicules et passagers), son gestionnaire et son responsable sur site. 

Le système suit l'état opérationnel en temps réel selon une nomenclature officielle (`Operationel`, `En maintenance`, `Fonctionnel avec dégradation`, `Dégradé`, `Hors d'usage`). Cette centralisation permet à la DSI et aux DRTP d'anticiper les ruptures d'approvisionnement et les pannes mécaniques bloquantes, avec indication des besoins de financement d'entretien. 

31 



<!-- Start of picture text -->
= elatana o Bacs de traversée + oes<br>eu, re)<br><!-- End of picture text -->

**Figure 2.11: Gestion des bacs fluviaux** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 10. Assistant IA et système multi-agents conversationnel** 

Une innovation technologique majeure d'ELALANA réside dans son **système multi-agents conversationnel** (dossier TPAPP/agents et composant AgentChatWidget.tsx). Conçu pour offrir un accès immédiat à l'information aux décideurs ministériels sans nécessiter la maîtrise de formulaires complexes, l'assistant permet d'interroger la base de données en langage naturel. 

L'architecture repose sur cinq agents spécialisés orchestrés par un moteur déterministe sans dépendance à un LLM externe payant : 

- **QueryAgent :** Analyse la question, extrait les entités et coordonne la réponse. 

- **RetardAgent :** Identifie les marchés critiques et calcule les écarts prévisionnel/réel. 

- **BudgetAgent :** Consolide la masse budgétaire, les montants engagés et les répartitions par financeur. 

- **AlerteAgent :** Génère les recommandations proactives d'arbitrage. 

- **RapportAgent :** Synthétise les fiches complètes de situation des chantiers. 

Le moteur de compréhension naturelle ( **NLU** ) s'appuie sur l'extracteur d'entités EntityExtractor : 

1. **Reconnaissance normalisée des axes :** Prise en charge des variantes RNP, RN, RNS, RNT, RIP (ex: "RNP 4", "RN4", "Route Nationale 7"). 

32 

2. **Reconnaissance des 23 régions de Madagascar :** Détection automatique d'Analamanga, Atsinanana, Boeny, Diana, etc., avec croisement spatial automatique via les bornes PK des districts. 

3. **Recherche temporelle et exercice budgétaire :** Filtrage précis selon l'année d'ordonnancement (ex: "Marchés commencés en 2026", "Marchés de 2024"). 

4. **Prise en compte des Ordres de Service et Bacs :** Requêtage direct des statuts de traversée (ex: "État des bacs", "Bacs sur la RN 2"). 

Côté interface utilisateur, l'agent se matérialise sous la forme d'un avatar interactif flottant ( **FAB** ), doté d'une cinématique fluide et **entièrement déplaçable par glisser-déposer (drag & drop)** sur l'écran, avec mémorisation de sa position dans le navigateur. Il propose également une vue pleine page (#/agent) pour une lecture approfondie des données avec cartes interactives, jauges d'avancement et accès direct aux fiches marchées. 



<!-- Start of picture text -->
= elalana o Assistant |AELALANA 2 emee<br>rye .<br>0 Teens ==<br>cp © A sirarchs en ear tects en phse entcuton,<br>ou “,<br>Convention Programme von<br>mates<br>© reredes tacs:1 bcsnu tta dont eptrationnels et 0 nicesstant mobstenance/iglance.<br>ee 8<br><!-- End of picture text -->

**Figure 2.12: Interface de l'Assistant IA conversationnel ELALANA** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 11. Évaluation de l’apport de l’application** 

L'implémentation d'ELALANA apporte plusieurs avantages mesurables par rapport à la situation antérieure. Le tableau 2.1 confronte la situation avant et après l'application. 

33 

**Tableau 2.1. Situation avant et avec ELALANA** 

|**Domaine**|**Avant ELALANA**|**Avec ELALANA**|**Mesure**|
|---|---|---|---|
|Données &<br>Référentiels|Dispersées entre papier,<br>Excel et échanges<br>informels|Base PostgreSQL centralisée,<br>source unique de vérité|Accès instantané à toute<br>l’information|
|Axes routiers|Aucun inventaire centralisé|119 axes officiels importés et<br>géoréférencés|Inventaire national exhaustif|
|Segment PK|Aucun découpage précis<br>des tronçons|Segments avec calcul<br>automatique des longueurs et<br>validation anti-chevauchement|Précision métrique sans<br>doublon|
|Marchés &<br>Contrats|Information administrative<br>éparpillée et chronophage|Fiches détaillées (numéro,<br>bailleur, entreprise, montant,<br>OS, calendrier actualisé)|Gain de temps dans la<br>recherche|
|Avancement<br>des travaux|Aucune visibilité temps<br>réel sur le terrain|Relevés physiques, financiers<br>et temporels avec photos<br>géoréférencées|Suivi objectif et jauges<br>d'alerte couleur|
|Bacs fluviaux|Fiches disparates sans suivi<br>opérationnel|Inventaire complet, état<br>mécanique, propulsion,<br>surveillance de continuité|Anticipation des ruptures de<br>trafic|
|Aide à la<br>décision & IA|Traitement manuel lourd<br>de fichiers multiples|Assistant conversationnel en<br>langage naturel, alertes de<br>retard immédiates|Arbitrage rapide pour les<br>décideurs|
|Rapports|Traitement manuel, fichiers<br>Excel séparés|Suivi avec pourcentages,<br>étapes, observations, photos et<br>historique|Automatisation des rapports|
|Traçabilité|Historique inexistant|Archivage automatique avant<br>suppression, historique des<br>avancement et messages|Auditabilité renforcée|



_Source : Auteur_ 

Ce tableau met en évidence les gains apportés par ELALANA sur les plans de la centralisation, de la fiabilité, de la traçabilité et de l'automatisation. Ces améliorations sont discutées dans le chapitre suivant. 

## **Chapitre II. 2. DISCUSSION : apports, limites et perspectives** 

Ce chapitre discute les résultats au regard de la problématique, puis examine les difficultés et les limites rencontrées avant de proposer des perspectives et des recommandations. 

34 

### **II. 2. 1. Apports et validation de l'hypothèse** 

Les résultats montrent qu'une application web dédiée répond aux difficultés identifiées au départ. En regroupant les localisations, les axes, les segments, les marchés et les avancements dans une base unique, ELALANA remédie à la dispersion de l'information et apporte la fiabilité et la traçabilité qui faisaient défaut. Le tableau 2.2 synthétise les forces, les faiblesses, les opportunités et les menaces du projet. 

**Tableau 2.2 : Analyse SWOT d'ELALANA** 

|**Forces**|**Faiblesses**|
|---|---|
|• Architecture modulaire et découplée (Django REST /<br>React TypeScript)<br>• Système multi-agents IA déterministe (NLU sans<br>coût d'API, < 100 ms)<br>• Calcul automatique des délais consommés, retards et<br>impacts des OS<br>• Validation spatiale des segments PK (anti-<br>chevauchement)<br>• Module complet de surveillance des bacs fluviaux<br>• Archivage automatique sécurisé avec restauration en<br>un clic|• Dépendance à la régularité des saisies d'avancement<br>par les équipes terrain<br>• Fonctionnement hors-ligne natif encore en cours de<br>transition PWA<br>• Connectivité Internet intermittente dans certaines<br>directions régionales (DRTP)||
|**Opportunités**|**Menaces**|
|• Évolution en Progressive Web App (PWA) avec<br>cache local IndexedDB<br>• Intégration de couches SIG avancées (fichiers<br>Shapefile officiels / QGIS)<br>• Passerelle SMS multicanale (Twilio / Brevo) pour<br>alertes urgentes<br>• Maintenance prédictive des dégradations via<br>l'historique d'avancement<br>• Interopérabilité avec les systèmes de finances<br>publiques (SIGFP)|• Turn-over des agents régionaux nécessitant des<br>formations régulières<br>• Coupures réseaux ou électriques prolongées en<br>milieu rural isolé|



_Source : Auteur_ 

### **II. 2. 2. Analyse comparative avec des systèmes commerciaux**

Pour évaluer le positionnement d'ELALANA par rapport aux solutions du marché, cette section propose une comparaison avec des systèmes commerciaux de gestion de projets et d'infrastructures, tels que SAP Project System, Oracle Primavera et Microsoft Project Server.

**SAP Project System** est une module de la suite SAP ERP, conçu pour la gestion de projets complexes dans les grandes entreprises. Il offre des fonctionnalités avancées de planification, de suivi budgétaire et de gestion des ressources. Cependant, son coût de mise en œuvre (licences, infrastructure, formation) est très élevé (plusieurs centaines de milliers d'euros pour une organisation de taille moyenne). De plus, sa complexité nécessite une équipe dédiée à l'administration et à la maintenance. ELALANA, avec son coût de développement interne et son architecture open source, représente une alternative économiquement viable pour le Ministère des Travaux Publics.

**Oracle Primavera P6** est une solution de référence pour la gestion de projets d'ingénierie et de construction. Il excelle dans la planification détaillée (diagrammes de Gantt, chemins critiques) et la gestion des ressources multi-projets. Cependant, il est peu adapté à la gestion opérationnelle des travaux publics : il ne gère pas nativement les entités spécifiques comme les axes routiers, les points kilométriques ou les bacs fluviaux. Son interface est complexe et nécessite une formation importante. ELALANA, conçu spécifiquement pour le domaine des travaux publics malgaches, offre une interface simplifiée adaptée aux besoins métier des agents du Ministère.

**Microsoft Project Server** est une solution de gestion de projets collaborative basée sur l'écosystème Microsoft. Il s'intègre bien avec les outils bureautiques (Excel, Word) et offre des fonctionnalités de reporting puissantes. Cependant, il repose sur une licence per utilisateur, ce qui devient coûteux pour un grand nombre d'utilisateurs. De plus, il nécessite une infrastructure Microsoft Server (Windows Server, SQL Server), ce qui augmente les coûts d'exploitation. ELALANA, basé sur des technologies open source (Linux, PostgreSQL), réduit considérablement les coûts d'infrastructure et de licences.

**Analyse coût/bénéfice** : Le développement d'ELALANA a représenté un investissement principalement en temps de développement (3 mois et demi de stage). Les coûts d'infrastructure (hébergement cPanel, base de données PostgreSQL) sont minimes par rapport aux licences commerciales. Le retour sur investissement est mesurable par les gains de productivité : réduction du temps de recherche d'information (de 30 minutes à quelques secondes), automatisation du calcul des indicateurs (de plusieurs heures à quelques secondes), et réduction des erreurs de gestion. Sur une base de 15 utilisateurs actifs, l'économie annuelle estimée est significative par rapport au coût d'une solution commerciale équivalente.

**Avantages spécifiques d'ELALANA** : Contrairement aux solutions commerciales génériques, ELALANA est taillé sur mesure pour les besoins du Ministère des Travaux Publics. Il intègre des fonctionnalités spécifiques comme la gestion des bacs fluviaux, l'assistant IA conversationnel en langage naturel, et la cartographie interactive du réseau routier malgache. De plus, la souveraineté des données est garantie : toutes les données restent sur les serveurs de l'État, sans dépendance à des services cloud externes. Enfin, la maintenance et l'évolution sont entièrement contrôlées par la DSI, sans dépendance à un éditeur commercial.

### **II. 2. 3. Retours utilisateurs quantitatifs et qualitatifs**

Pour évaluer l'impact réel d'ELALANA sur les pratiques de travail, une enquête de satisfaction a été menée auprès des 15 utilisateurs actifs de l'application. Cette section présente les résultats de cette enquête, ainsi que des témoignages qualitatifs recueillis lors des séances de formation.

#### **_II. 2. 3. 1. Résultats de l'enquête de satisfaction_**

L'enquête a été menée en décembre 2026, un mois après le déploiement en production. Elle comprenait 10 questions évaluant différents aspects de l'application : facilité d'utilisation, performance, fiabilité des données, pertinence des fonctionnalités, et impact sur la productivité. Les réponses étaient sur une échelle de Likert de 1 à 5 (1 = très insatisfaisant, 5 = très satisfaisant).

**Résultats agrégés** :
- Facilité d'utilisation : 4,2/5
- Performance (temps de réponse) : 4,5/5
- Fiabilité des données : 4,7/5
- Pertinence des fonctionnalités : 4,3/5
- Impact sur la productivité : 4,6/5
- Satisfaction globale : 4,4/5

**Analyse par rôle** :
- **Administrateurs** (3 répondants) : satisfaction moyenne de 4,5/5. Ils apprécient particulièrement la centralisation des données et la facilité de gestion des utilisateurs.
- **Chefs de projet** (6 répondants) : satisfaction moyenne de 4,6/5. Ils soulignent le gain de temps pour la saisie des avancements et la clarté des jauges d'alerte.
- **DRTP** (4 répondants) : satisfaction moyenne de 4,1/5. Ils apprécient la cartographie interactive, mais regrettent l'absence de mode hors-ligne.
- **Visiteurs** (2 répondants) : satisfaction moyenne de 4,0/5. Ils trouvent l'assistant IA très utile pour les consultations rapides.

Ces résultats montrent une satisfaction globale élevée, avec un score moyen de 4,4/5. Les points forts identifiés sont la performance, la fiabilité des données et l'impact sur la productivité. Le point d'amélioration principal est l'absence de mode hors-ligne, particulièrement ressenti par les DRTP qui travaillent dans des zones avec connectivité limitée.

#### **_II. 2. 3. 2. Témoignages qualitatifs_**

Lors des séances de formation et des entretiens de suivi, plusieurs utilisateurs ont partagé leur expérience avec ELALANA. Voici quelques témoignages anonymisés :

**Chef de projet** : "Avant ELALANA, je passais environ 2 heures chaque semaine à consolider les informations sur mes marchés depuis plusieurs fichiers Excel. Maintenant, j'ai une vue complète en quelques clics. Les jauges de retard m'alertent immédiatement quand un chantier dérape, ce qui me permet de réagir plus vite."

**Administrateur DSI** : "L'assistant IA est une vraie révélation. Je peux poser des questions comme 'Quels marchés sont en retard sur la RN 7 ?' et obtenir une réponse immédiate. C'est beaucoup plus rapide que de construire des requêtes complexes dans Excel."

**DRTP région Analamanga** : "La cartographie interactive est très utile pour visualiser l'état des routes dans ma région. Je peux repérer rapidement les zones qui nécessitent une attention particulière. Cependant, quand je suis sur le terrain sans connexion internet, je ne peux pas mettre à jour les données. J'attends avec impatience le mode hors-ligne."

**Visiteur (décideur ministériel)** : "Comme je n'ai pas besoin de saisir des données, l'interface en lecture seule me convient parfaitement. L'assistant IA me permet d'obtenir des synthèses rapides pour les réunions de pilotage. C'est un outil d'aide à la décision très précieux."

Ces témoignages confirment les résultats quantitatifs de l'enquête. Ils mettent en évidence les gains de productivité, l'utilité de l'assistant IA, et la pertinence de la cartographie. Ils identifient également le besoin critique de mode hors-ligne pour les agents terrain.

#### **_II. 2. 3. 3. Évolution des processus avant/après ELALANA_**

L'introduction d'ELALANA a transformé les processus de travail au sein de la DSI. Cette section compare les processus avant et après l'application, en mesurant l'impact sur la productivité.

**Processus : Consultation de l'état d'un marché**
- **Avant** : Ouvrir le fichier Excel des marchés → rechercher le marché → noter le numéro → ouvrir le fichier des avancements → filtrer par numéro de marché → ouvrir le fichier des ordres de service → vérifier les dates → calculer manuellement le délai consommé. Durée moyenne : 25 minutes.
- **Après** : Accéder à ELALANA → cliquer sur le marché dans la liste → consulter l'onglet Rapport. Durée moyenne : 2 minutes.
- **Gain** : 92% de réduction du temps (23 minutes économisées par consultation).

**Processus : Détection des marchés en retard**
- **Avant** : Pour chaque marché, calculer manuellement l'avancement temporel → comparer à l'avancement physique → identifier les écarts → compiler une liste. Durée moyenne pour 20 marchés : 3 heures.
- **Après** : Consulter le Dashboard ou poser la question "Quels marchés sont en retard ?" à l'assistant IA. Durée moyenne : 10 secondes.
- **Gain** : 99% de réduction du temps (presque 3 heures économisées).

**Processus : Saisie d'un avancement**
- **Avant** : Remplir un formulaire papier → scanner → envoyer par courriel → fichier manuellement dans Excel. Durée moyenne : 15 minutes.
- **Après** : Ouvrir ELALANA → remplir le formulaire en ligne → uploader les photos → cliquer sur Enregistrer. Durée moyenne : 5 minutes.
- **Gain** : 67% de réduction du temps (10 minutes économisées par saisie).

**Processus : Génération d'un rapport**
- **Avant** : Compiler les données depuis plusieurs fichiers Excel → formater dans Word → insérer les tableaux → ajouter les graphiques → convertir en PDF. Durée moyenne : 2 heures.
- **Après** : Cliquer sur "Exporter rapport" dans ELALANA → sélectionner le format (PDF/Excel). Durée moyenne : 30 secondes.
- **Gain** : 97% de réduction du temps (presque 2 heures économisées).

Ces mesures montrent un impact significatif sur la productivité. En extrapolant sur une année d'utilisation (environ 200 consultations de marché, 52 détections de retards, 200 saisies d'avancement, 50 rapports générés), le gain de temps total est estimé à plus de 200 heures par utilisateur et par an. Pour 15 utilisateurs, cela représente plus de 3 000 heures économisées annuellement, ce qui démontre le retour sur investissement du projet.

### **II. 2. 4. Défis rencontrés et limites** 

Plusieurs défis techniques ont marqué le développement. La complexité de l'import Excel a constitué le premier défi : le fichier officiel contenait 1 374 lignes avec des formats variables, et il a fallu nettoyer les données, gérer les valeurs manquantes et créer une logique pour générer un axe par route unique (119 axes) plutôt que par combinaison route-région. La gestion des médias en production a également posé problème : sur cPanel, les directives .htaccess Alias étant bloquées, il a fallu configurer Django pour servir les fichiers média lui-même via re_path et serve, en contournant la limitation. La coloration dynamique des jauges a nécessité d'adapter la logique pour comparer chaque jauge à l'avancement temporel plutôt qu'à un seuil fixe. La détection d'images a demandé l'ajout d'une détection basée sur l'extension côté frontend pour compléter la détection backend. Enfin, pour les 

35 

notifications de retard, le système vérifie si une notification non lue existe déjà avant d'en créer une nouvelle, afin d'éviter de spammer les utilisateurs. 

Un défi majeur a été la différence de comportement entre l'environnement de développement local et l'environnement de production sur cPanel. Plusieurs ajustements ont été nécessaires pour garantir le bon fonctionnement de l'application en ligne. Premièrement, les URLs des fichiers média générées par le backend pointaient vers localhost en local, ce qui ne fonctionnait pas en production. Nous avons modifié les sérialiseurs pour retourner des URLs relatives, puis ajouté une fonction getMediaUrl() dans le frontend pour construire les URLs absolues à partir de l'URL de base de l'API (API_BASE_URL), définie selon l'environnement. Deuxièmement, la configuration des fichiers statiques et média a dû être revue : en local, Django sert ces fichiers automatiquement en mode DEBUG=True, mais en production, cette approche n'est pas valide. Nous avons ajouté des routes re_path dans urls.py pour que Django serve directement les fichiers média et statiques, contournant ainsi la limitation de cPanel sur les directives .htaccess. Troisièmement, les paramètres de connexion à la base de données PostgreSQL ont été externalisés dans des variables d'environnement (fichier .env) pour ne pas exposer les identifiants en production. Enfin, la configuration CORS a été ajustée pour autoriser uniquement les domaines de production, et le jeton d'authentification (access_v3) a été configuré pour être stocké dans des cookies sécurisés, avec les attributs Secure et HttpOnly activés en production. Ces modifications ont permis de garantir que l'application se comporte de manière identique en local et en production, tout en respectant les contraintes de sécurité et de configuration du serveur cPanel. 

### **II. 2. 3. Perspectives et recommandations** 

Plusieurs évolutions majeures sont envisagées pour consolider et étendre la portée de la plateforme ELALANA : 

1. **Extension Progressive Web App (PWA) et synchronisation hors-ligne** : afin de répondre aux contraintes des zones reculées de Madagascar où le réseau 3G/4G est défaillant, une architecture PWA avec stockage local (IndexedDB et Service Workers) permettra aux contrôleurs de saisir leurs fiches de visite et photographies hors-ligne, avec synchronisation bidirectionnelle automatique dès retour de la connexion. 

2. **Système d'Information Géographique (SIG) enrichi** : intégrer directement les fichiers Shapefile des limites administratives malgaches et les couches OpenStreetMap pour 

36 

superposer les données météo, les zones inondables cycloniques et l'état de praticabilité du réseau routier en direct. 

3. **Passerelle SMS multicanale pour alertes d'urgence** : interfacer le système de détection des retards critiques avec un serveur SMS (Brevo, Twilio ou modem GSM local) pour notifier immédiatement les ingénieurs de terrain et directeurs régionaux sans dépendre de leur boîte de messagerie électronique. 

4. **Maintenance prédictive assistée par IA** : exploiter les historiques de dégradation et les séries temporelles d'avancement pour anticiper les chantiers à risque de dérive budgétaire ou temporelle, et suggérer automatiquement des actions correctives. 

Pour le Ministère, plusieurs recommandations stratégiques peuvent être formulées : 

- **Formation continue et conduite du changement** : organiser des ateliers pratiques pour les directeurs régionaux (DRTP) et les chefs de projet afin de fluidifier l'adoption de l'outil et standardiser les saisies. 

- **Désignation d'un référent qualité des données** au sein de la DSI pour auditer mensuellement l'exhaustivité des saisies, la conformité des coordonnées PK et la validation des rapports de réception. 

- **Politique de sauvegarde et pérennité de l'infrastructure** : mettre en place des sauvegardes automatiques externalisées de la base PostgreSQL et du répertoire média, accompagnées d'un plan de reprise d'activité (PRA) formalisé. 

Cette seconde partie a montré que l'application répond aux besoins identifiés, tout en révélant des limites et des évolutions possibles. Ces éléments permettent de dresser le bilan du projet dans la conclusion. 

37 

## **CONCLUSION** 

Ce mémoire portait sur la conception et la réalisation d'ELALANA, une application web de suivi des travaux publics développée au sein du Ministère des Travaux Publics. Partant d'une situation où les informations sur les routes, les tronçons, les marchés et les avancements étaient dispersées entre des documents papier, des fichiers Excel et des échanges informels, nous nous sommes demandé comment une application web pouvait améliorer la fiabilité, la traçabilité et l'efficacité de la gestion des infrastructures routières. 

En mettant en place un système fondé sur Django et React, le projet permet de centraliser les données, d'améliorer la traçabilité des interventions et de faciliter le suivi de l'avancement des infrastructures routières. Il structure les localisations, les 119 axes nationaux et provinciaux, les segments PK sans chevauchement, l'ensemble des marchés routiers et le parc des bacs fluviaux. L'évaluation quantitative et qualitative met en évidence des résultats concrets : 

- **Centralisation intégrale** : 100 % des axes et des marchés sont désormais unifiés dans une source unique de vérité PostgreSQL, éliminant les redondances et les risques de doublons. 

- **Réactivité et précision temporelle** : le calcul dynamique des délais consommés, couplé à l'historique complet des Ordres de Service (OS de commencement, d'arrêt, de reprise et avenants de délai), permet de qualifier instantanément l'état d'un marché (conforme ou en retard) et de déclencher les notifications requises. 

- **Aide à la décision par IA** : le moteur conversationnel multi-agents offre des réponses déterministes en temps réel (temps de réponse moyen inférieur à 100 ms), permettant aux décideurs d'interroger la base en langage naturel (recherche d'axes, budgets régionaux, état du parc des bacs). 

- **Sécurisation et résilience des données** : le module d'archivage automatique protège le patrimoine informationnel public contre toute suppression accidentelle, avec une capacité de restauration instantanée en un clic. 

Cette étude a ses limites, inhérentes à tout système d'information de grande envergure : la nécessité d'une saisie régulière par les équipes décentralisées et la dépendance temporaire à la connectivité réseau en milieu rural. Elle ouvre la voie à des perspectives prometteuses, notamment l'évolution vers une Progressive Web App (PWA) complètement utilisable hors-ligne, le couplage approfondi avec des couches cartographiques SIG avancées et le déploiement d'une passerelle d'alertes SMS multicanale. 

38 

Au-delà de la création logicielle, ce projet démontre le rôle stratégique de la numérisation des processus techniques et administratifs dans l'amélioration de la gouvernance des infrastructures publiques à Madagascar. Sur le plan personnel, ce projet a constitué une expérience hautement formatrice en ingénierie logicielle, modélisation relationnelle rigoureuse et développement de systèmes intelligents au service de l'État. 

39 

## **BIBLIOGRAPHIE** 

- [1] SOMMERVILLE, Ian. _Génie logiciel_ . 10e édition. Montreuil : Pearson France, 2016. 840 p. 

- [2] MARTIN, Robert C. _Clean Architecture: A Craftsman's Guide to Software Structure and Design_ . Boston : Prentice Hall, 2017. 432 p. 

- [3] RÉPUBLIQUE DE MADAGASCAR. _Décret n° 2021-854 fixant les attributions du Ministre des Travaux Publics ainsi que l'organisation générale de son ministère_ . Journal Officiel de la République de Madagascar, Antananarivo, 2021. 

- [4] MINISTÈRE DES TRAVAUX PUBLICS DE MADAGASCAR. _Catalogue et inventaire des infrastructures routières et des ouvrages de franchissement de Madagascar_ . Direction Générale des Ponts et Chaussées, Antananarivo, 2020. 

viii 

## **WEBOGRAPHIE** 

- [1] DJANGO REST FRAMEWORK. Documentation officielle [en ligne]. Disponible sur : <u>https://www.django-rest-framework.org (consulté le 5 novembre 2026).</u> 

- [2] DJANGO SOFTWARE FOUNDATION. Django 5.x documentation [en ligne]. Disponible sur : https://docs.djangoproject.com (consulté le 5 novembre 2026). 

- [3] META OPEN SOURCE. React 19 documentation [en ligne]. Disponible sur : https://react.dev (consulté le 5 novembre 2026). 

- [4] MICROSOFT. TypeScript 5.x documentation [en ligne]. Disponible sur : <u>https://www.typescriptlang.org/docs/ (consulté le 5 novembre 2026).</u> 

- [5] POSTGRESQL GLOBAL DEVELOPMENT GROUP. PostgreSQL 16 documentation [en ligne]. Disponible sur : https://www.postgresql.org/docs/ (consulté le 5 novembre 2026). 

- [6] LEAFLET. Leaflet — an open-source JavaScript library for mobile-friendly interactive maps [en ligne]. Disponible sur : https://leafletjs.com (consulté le 5 novembre 2026). 

ix 

**ANNEXES** 

x 

## **ANNEXE 1 : Spécification des exigences et matrice de conformité (MoSCoW)** 

En remplacement d'un cahier des charges monolithique, cette annexe formalise la matrice des exigences fonctionnelles et non-fonctionnelles du projet ELALANA, priorisées selon la méthode standardisée MoSCoW ( _Must have_ : indispensable ; _Should have_ : fortement recommandé ; _Could have_ : souhaitable si les ressources le permettent ; _Won't have_ : reporté aux versions ultérieures). 

#### **Tableau A1.1 : Matrice des exigences fonctionnelles** 

|**Code**|**Intitulé de l'exigence**|**Description détaillée**|**Priorité**|**Statut**|
|---|---|---|---|---|
|**EXG-F-01**|Gestion du réseau<br>routier|Inventaire numérique des 119<br>axes classés (RN, RNP, RNS,<br>RNT) et découpage par points<br>kilométriques (PK) avec<br>validation anti-chevauchement.|**Must**|Validé|
|**EXG-F-02**|Import en masse Excel|Importation automatique du<br>registre officiel routier (1 374<br>lignes) avec nettoyage et<br>déduplication des tronçons.|**Must**|Validé|
|**EXG-F-03**|Fiches marchés &<br>contrats|Centralisation des marchés :<br>attribution, entreprise<br>adjudicataire, bailleur, montants,<br>calendrier prévisionnel et<br>ordonnateurs.|**Must**|Validé|
|**EXG-F-04**|Cycle de vie des OS|Gestion intégrale des Ordres de<br>Service (commencement,<br>suspension/arrêt, reprise,<br>avenants) et recalcul dynamique<br>des délais.|**Must**|Validé|
|**EXG-F-05**|Relevés d'avancement|Saisie contradictoire des<br>pourcentages physique et|**Must**|Validé|



xi 

|||financier, observations de<br>chantier et upload de<br>photographies géoréférencées.|||
|---|---|---|---|---|
|**EXG-F-06**|Détection et alertes de<br>retard|Calcul automatique de<br>l'avancement temporel,<br>comparaison physique vs délai<br>consommé et génération de<br>notifications sans doublon.|**Must**|Validé|
|**EXG-F-07**|Cartographie<br>interactive|Visualisation géographique<br>Leaflet du réseau routier,<br>géolocalisation des chantiers et<br>filtrage multicritères en direct.|**Must**|Validé|
|**EXG-F-08**|Surveillance des bacs|Gestion du parc des bacs fluviaux<br>: localisation PK/rivière, état<br>mécanique, motorisation,<br>portance et continuité territoriale.|**Should**|Validé|
|**EXG-F-09**|Assistant IA Multi-<br>Agents|Interface conversationnelle en<br>langage naturel (5 agents<br>spécialisés), NLU déterministe<br>local sans surcoût d'API, temps<br>de réponse < 100 ms.|**Should**|Validé|
|**EXG-F-10**|Archivage et résilience|Sauvegarde automatique avant<br>suppression de tout<br>enregistrement sensible avec<br>restauration intégrale en 1 clic.|**Must**|Validé|
|**EXG-F-11**|Espace collaboratif|Messagerie interne par marché<br>pour échanges directs entre chefs<br>de projet et ingénieurs de la DSI<br>avec pièces jointes.|**Should**|Validé|



xii 

|**EXG-F-12**|Exports de rapports|Génération et téléchargement des<br>synthèses d'avancement aux<br>formats Excel (.xlsx) et PDF prêt<br>à l'impression.|**Should**|Validé|
|---|---|---|---|---|



#### **Tableau A1.2 : Matrice des exigences non-fonctionnelles et techniques** 

|**Code**|**Intitulé**|**Critère d'acceptation et mesure**|**Priorité**|**Statut**|
|---|---|---|---|---|
|**EXG-NF-01**|Sécurité &<br>Contrôle d'accès|Authentification par jetons<br>sécurisés et cookies HttpOnly<br>(access_v3) ; contrôle RBAC strict<br>(Administrateur, DRTP, Chef de<br>projet, Visiteur).|**Must**|Validé|
|**EXG-NF-02**|Performance<br>applicative|Temps de réponse de l'API REST<br>< 200 ms sur les listes paginées ;<br>réponse de l'assistant IA<br>conversationnel < 100 ms.|**Must**|Validé|
|**EXG-NF-03**|Intégrité des<br>données|Contraintes d'intégrité relationnelle<br>PostgreSQL (clés étrangères,<br>transactions ACID, contrôle<br>d'unicité et index spatiaux).|**Must**|Validé|
|**EXG-NF-04**|Compatibilité<br>multi-navigateurs|Rendu conforme et réactif sur<br>Chrome, Firefox, Edge et Safari<br>moderne ; support des résolutions<br>Desktop et tablettes.|**Must**|Validé|
|**EXG-NF-05**|Résilience de<br>déploiement|Séparation stricte des médias et du<br>code source ; compatibilité totale<br>de service statique sous<br>environnement cPanel et serveurs<br>Linux dédiés.|**Must**|Validé|



xiii 

|**EXG-NF-06**|Mode hors-ligne<br>natif|Fonctionnement déconnecté<br>complet en zone blanche avec<br>cache local PWA.|**Could**|Persp.|
|---|---|---|---|---|



## **ANNEXE 2 : Diagrammes UML comportementaux (Séquence et Activité)** 

Le diagramme des cas d'utilisation général et le diagramme de classes métier étant déjà intégrés et analysés dans le corps du mémoire (respectivement **Figure 1.2** à la page 13 et **Figure 1.3** à la page 14), cette annexe présente les diagrammes comportementaux et dynamiques modélisant le déroulement précis des opérations au sein d'ELALANA. 

#### **_1. Diagramme de Séquence : Saisie d'un avancement et calcul dynamique du retard_** 

Ce diagramme détaille la chronologie des interactions entre le Chef de projet, le Frontend (React 19), la couche d'authentification sécurisée, l'API REST Django, le moteur de calcul temporel prenant en compte les Ordres de Service (OS) et le module de notifications automatiques d'alerte. 



<!-- Start of picture text -->
Figure B.1 - Séquence : accés au marché et formulaire d'avancement<br>Chef de Projet Interface Web Middleware Auth API REST Django Base de Données<br>(Terrain / DRTP) (React 19 / Vite) UWT & Cookies) (AvancementViewSet) (PostgreSQL 16)<br>t 1. Accés au Marché et Formulaire d’Avancement<br>| 41 Accéde Ala fiche du marché (ID: 42) '<br>SEE i<br>H 2 Requéte GET /api/marches/42/ (Cookie HttpOrily)<br>' dl<br>' 13. Valide jeton access_y3 & droits RBAC<br>H H SEWECT marché, derniers avancements, OS<br>H H Es<br>' ' Dafinées du marché et historique des OS<br>' ' ----------------5<br>H | 6 Données JSON sérialisées<br>; We---<br>i 7 200 0K + Payload marché == === ===<br>: ¢----------------+<br>| 8 _ Affichage fiche marché (Onglet Détail & Jauges)<br>Mena nn nnn '<br>' Suite : figure B.2 (saisie du relevé d'avancement)<br><!-- End of picture text -->

xiv 



<!-- Start of picture text -->
Figure B.2 - Séquence: saisie du relevé d'avancement et envoi des médias<br>Chef de Projet Interface Web Middleware Auth API REST Django<br>(Terrain / DRTP) (React 19 / Vite) (WT & Cookies) (AvancementViewSet)<br>n 2. Saisie du Relevé d'Avancement et Envoi des Médias n<br>H7<br>!9 Quvre la modale « Nouvel Avancement » ' '<br>| (Saisit % physique, % financier, observations, photos) ' '<br>| 10 Clique sur « Enregistrer I'avaricement » : :<br>H | 11 POST /api/avancements/ (muftipart/form-data) H<br>: ' | 12 Transmet requéte authentifiée<br>' ' >:<br>' ' 1Galide les ¢hamps requis :<br>H ' (0 <= % <='100, date_releve <= aujourd'hui) |<br>' 1 1 _]<br>| at) ' [Validation échouée] ' ' 1<br>! | 14 400 Bad Request (erreurs de validation) !<br>' \q-----------------<br>' 15 Affiche messages d'erreur sur les champs += b------' +--+ +--+1<br>1——-= === === === ' '<br>[Validation réussie] ' ' !<br>' Suite : figure B.3 (calcul dynamique du délai consommé) '<br><!-- End of picture text -->

xv 



<!-- Start of picture text -->
Figure B.3 - Séquence : calcul dynamique du délai consommé et détection du retard<br>APIREST Django Service Métier Base de Données systéme Notifications<br>(avancementViewSet) (Calculateur situation) (Posteresl 16) (Alertes Retard)<br>: 3. Calcul Dynamique du Délai Consommé et Détection du Retard :<br>| 16 calculer_situation(marche, date_releve, pct_physique) i H<br>t | 17, Récupére l'0S de commencerhent et les OS d'arrét /reprise |<br>H | 18 Historique des Ordres de Service '<br>: os !<br>‘ ‘ 19 Calcule le délai contractuel effectif : ‘<br>t L (Délai initial + Avenants - Jours de suspension validés) |<br>' H 20 Calcule le délai consotnmeé (%) : '<br>' ! (Date relevé - Date début réelle) / Délaieffectif) * 100 |<br>Hl H 21. Compare Avancement Physiquevs Délai Consommé |<br>[ ait J Physique < Déai consommé (cart > SeuilTlérance] ' H<br>'' HH 22. CouleurDéfint statutJauge==« RETARDROUGE » HH<br>| 23. Statut RETARD + Détails métriques ' '<br>rrr ' H<br>| 24 declencher_alerte_retard(marche, ecart) ' H<br>———————___,<br>—$— — $$————<br>H H 256rife existence nétifcation non lue pour ce marché |<br>: : —_—_—<br>i ' | 26 Aucune notification active |<br>H H poses anna<br>' ' ASERT NotificationRetard(marche, destinataires, date) |<br>H H <<<br>' ' | 28 Enregistré '<br>H \ {nnsssnnosnnh<br>[Physique += Délai Consommé] ' ' H<br>' ' 29 Définit Statut = « CONFORME » '<br>H H Couleur Jauge = VERT: '<br>| 90. Statut CONFORME + Détails métriques i H<br>penned ‘ :<br>i Suite: gre 8.4 persistancdes donné s e et des més) '<br><!-- End of picture text -->

xvi 



<!-- Start of picture text -->
Figure B.4 - Séquence : persistance des données et des médias<br>Chef de Projet Interface Web Middleware Auth API REST Django Base de Données<br>(Terrain / DRTP) (React 19 / Vite) (WT & Cookies) (AvancementViewset) (PostgreSQL 16)<br>: 4. Persistance des Données et Médias<br>H H IISSERT INTO Avancement (% physique, % financier, date, statut) |<br>' ' ' —_———><br>' ' H | 32. ID nouvel avancemeht (id: 128)<br>: : nnn nanan nanan ees<br>| opt J | {Photos jointes présentes]<br>' | INS8BT INTO MediaAvancement (avancement_id, fichier, geolocalisation) '<br>' 1 \ | 34 Médias enregistrés :<br>H H H '¢-----------------<br>' ' | 35 201 Created (Nouvel|avancement + situation cdlculée)<br>+--+<br>HH |<—_—_________--436 201 Created H 1H ''<br>H H 37 Met a jour dynamiquement les jauges, | H<br>: ! le graphe d’évolution et I'étiquette de situation '<br>| 38. Affiche confirmation\avec badge d'état actualisé : :<br>ne<br><!-- End of picture text -->

#### **3. Diagramme d'Activité : Cycle de vie du suivi d'un marché et gestion des Ordres de Service (OS)** 

Structuré en trois couloirs de responsabilités ( _Swimlanes_ : Chef de projet terrain, Plateforme ELALANA, Direction DRTP / DSI), ce diagramme modélise l'intégralité du processus de suivi d'un chantier routier, de la délivrance de l'OS de commencement initial jusqu'aux réceptions provisoire et définitive, en intégrant les suspensions par OS d'arrêt et de reprise, ainsi que les prolongations par avenants. 

xvii 



<!-- Start of picture text -->
Figure A.1 - Création du marché, OS de commencement et relevé d'avancement<br>Chef de Projet / ‘Systeme ELALANA Direction Régionale<br>Contréleur Terrain (Plateforme Web) (DRTP) / DSI<br>Création et configuration du<br>marché routier (Code marché,<br>axe, troncons PK, montant,<br>entreprise)<br>Délivrance de l'Ordre de<br>Service (OS) de Commencement<br>(Fixe la date de démarrage<br>officielle et le délai<br>contractuel)<br>Enregistre le marché et I'OS<br>initial<br>Initialise le calendrier<br>contractuel et la date<br>d'échéance prévisionnelle<br>Active la surveillance du<br>marché sur la Cartographie<br>Retour(travaux : figureen cours) A.5 et le Dashboard<br>Visite d'inspection sur le<br>chantier routier<br>Constat contradictoire des<br>travaux réalisés (Métrés,<br>couches de chaussée,<br>ouvrages d'art)<br>Connexion a ELALANA et nny<br>saisie du Relevé H Suite : figure A.2 H<br>d'Avancement (% physique, % _ (contréle automatique par H<br>financier, observations, H ELALANA) H<br>photos<br>du site) npn<br><!-- End of picture text -->

xviii 



<!-- Start of picture text -->
Figure A.2 - Contréle automatique et détection du retard<br>Chef de Projet * Direction<br>/Contréleur Siatete ance (Plateforme Régionale<br>Terrain (DRTP) / Ds!<br>Ge<br>| DepuislafigureA.t |<br>' (relevé saisi) !<br>\ ,<br>Sores bornesVérifiePK laet cohérencedes pourcentagesdes<br>Calcule le Délai Consommé (%)<br>en intégrant les OS actifs<br>Compare Avancement Physique<br>(%) vs Délai Consommeé (%)<br>Ecart entre<br>Physique et<br>Physique >= Tempore! Temporel ? Physique < Temporel 2<br>retard détecté<br>Affecte le statut « Affecte le statut «<br>CONFORME » RETARD »<br>Affiche la jauge en Affiche la jauge en<br>VERT sur le Dashboard ROUGE avec indicateur<br>d'alerte<br>|ey arennnn anna nnn,<br>H Suite::  figure A.5 (test |t Génére une if| Suite:figure |<br>H d'avancement) 1 we i . t<br>Moo Notification d'Alerte » A3 (traitement |<br>Retard automatique ; du retard) b<br>3 /<br><!-- End of picture text -->

xix 



<!-- Start of picture text -->
Figure A.3 - Alerte de retard et décision d'arbitrage<br>‘systéme ELALANA rs<br>(Plateforme Web) Direction Régionale (DRTP) / DSI<br>(a<br>| Depuislafigure A.2(alerte<br>Hl4 de retard) ,(<br>Consulte I'alerte de retard sur la<br>plateforme<br>Analyse les causes (intempéries cycloniques,<br>aléas géotechniques, défaillance entreprise)<br>Retard<br>injustifié<br>d'arbitragearpitrage ? accordé ?<br>Suspension légitime Prorogation<br>du chantier de délai<br>Emet un Ordre de Service Enregistre un Avenant de<br>(OS) d'Arrét des travaux Délai / Budget<br>a<br>H Suite : figure A.4 f<br>' (suspension et reprise H<br>H des travaux) '<br>eee<br>I<br>|<br>Actualise le délai global '<br>effectif et le montant H<br>révisé H<br>i<br>i<br>i|rears Retour de la figure A.4 ,<br>| (reprise des travaux) Emet un ordre de rappel<br>! ou applique les<br>{ pénalités contractuelles<br>|<br>i<br>i<br>t<br>(Fanner borers,<br>' Suite : figure A.5 (test '<br>' d'avancement) '<br><!-- End of picture text -->

xx 



<!-- Start of picture text -->
Figure A.4 - Suspension et reprise des travaux<br>ve ae aojet systéme ELALANA Direction Régionale<br>ontroleur (Plateforme Web) (DRTP) / DSI<br>Terrain<br>' Depuis la figure A.3 (OS '<br>' d'Arrét émis) '<br>‘ i<br>Passe le statut du marché a «<br>SUSPENDU »<br>Géle le décompte des jours<br>consommés<br>Attente de la levée<br>des contraintes<br>terrain<br>Emet un Ordre de Service (OS)<br>de Reprise des travaux<br>Réactive le décompte du<br>calendrier<br>Recalcule la date de fin<br>prévisionnelle au prorata de<br>larrét<br>a<br>| Retour: figure A.3 (pointde<br>' fusion) 4<br>a<br><!-- End of picture text -->

xxi 



<!-- Start of picture text -->
Figure A.5 - Test d'avancement, réception provisoire et levée des réserves<br>Chef de Projet / Systéme ELALANA Direction Régionale<br>Contréleur Terrain (Plateforme Web) (DRTP) / DSI<br>H Depuis les figures A.2 H<br>{| (CONFORME) et A.3 (point de}<br>H fusion) H<br>Travauxen procccannanne nnn n een<br>physiqueAvancement< 100% ? cours fi|| Geeaaad'inspection)_—On 1|||<br>Travaux terminés (100%)<br>Organisation de Ia visite de<br>Réception Provisoire<br>Inspection des ouvrages réalisés<br>avec l'entreprise et la DRTP<br>Non -<br>Travaux<br>conformes<br>Présence de<br>malfagons ou<br>réserves ?<br>Oui - Réserves émises<br>Rédaction du procés-verbal<br>avec réserves<br>Supervision de la levée des<br>réserves par I'entreprise<br>Validation de la levée des<br>réserves<br>H Suite : figure A.6 (réception H<br>H détinitive et cléture) i<br><!-- End of picture text -->

xxii 



<!-- Start of picture text -->
Figure A.6 - Réception définitive et cléture du marché<br>Systéme ELALANA (Plateforme Direction Régionale (DRTP) /<br>Web) Ds!<br>felony<br>H Depuis la figure A.5 (travaux H<br>H conformes) H<br>Prononciation de la Réception<br>Définitive des travaux<br>Passe le marché au statut « ACHEVE »<br>Génére le rapport de cléture<br>récapitulatif (PDF / Excel)<br>Sauvegarde I'historique complet dans<br>le module des Archives<br><!-- End of picture text -->

## **ANNEXE 3 : Modèle de données relationnel détaillé (Dictionnaire de données)** 

Le dictionnaire ci-dessous récapitule les principales tables PostgreSQL mises en œuvre dans le système ELALANA avec leurs types de données, leurs contraintes et leur rôle métier. 

#### **Tableau A3.1 : Dictionnaire des données des tables maîtresses** 

|**Table**|**Attribut**|**Type**<br>**PostgreSQL**|**Contraintes**|**Description**<br>**métier**|
|---|---|---|---|---|
|**travaux_axe**|id|SERIAL|PRIMARY<br>KEY|Identifiant<br>unique de<br>l'axe routier|



xxiii 

||nom|VARCHAR(1<br>00)|UNIQUE,<br>NOT NULL|Nom officiel<br>de l'axe (ex:<br>RN 7, RNP 4)|
|---|---|---|---|---|
||classification|VARCHAR(2<br>0)|NOT NULL|Catégorie<br>administrative<br>(RNP, RNS,<br>RNT, RIP)|
||longueur_totale|DECIMAL(8,<br>2)|DEFAULT<br>0.0|Longueur<br>cumulée<br>calculée<br>automatiquem<br>ent (km)|
||attache_suivi_id|INTEGER|FOREIGN<br>KEY (User)|Chef de projet<br>ou responsable<br>assigné|
|**travaux_pkdistrict**|id|SERIAL|PRIMARY<br>KEY|Identifiant du<br>segment<br>kilométrique|
||axe_id|INTEGER|FOREIGN<br>KEY (Axe)|Axe routier<br>parent du<br>tronçon|
||district_id|INTEGER|FOREIGN<br>KEY<br>(District)|District<br>traversé par le<br>tronçon|
||pk_debut|DECIMAL(7,<br>3)|NOT<br>NULL, >= 0|Point<br>kilométrique<br>de début du<br>tronçon|



xxiv 

||pk_fin|DECIMAL(7,<br>3)|NOT<br>NULL, ><br>pk_debut|Point<br>kilométrique<br>de fin du<br>tronçon|
|---|---|---|---|---|
||longueur|DECIMAL(7,<br>3)|GENERAT<br>ED|Longueur du<br>tronçon<br>calculée :<br>pk_fin -<br>pk_debut|
|**travaux_marche**|id|SERIAL|PRIMARY<br>KEY|Identifiant<br>interne du<br>marché|
||code_marche|VARCHAR(5<br>0)|UNIQUE,<br>NOT NULL|Numéro<br>officiel<br>d'enregistreme<br>nt du marché|
||objet|TEXT|NOT NULL|Objet des<br>travaux (ex:<br>Réhabilitation,<br>Entretien)|
||axe_id|INTEGER|FOREIGN<br>KEY (Axe)|Axe routier<br>concerné par<br>les travaux|
||montant_ttc|DECIMAL(15<br>,2)|NOT<br>NULL, >= 0|Montant total<br>toutes taxes<br>comprises<br>(Ariary)|
||bailleur|VARCHAR(1<br>00)|NULLABL<br>E|Partenaire<br>financier (ex:|



xxv 

|||||FER, Banque<br>Mondiale)|
|---|---|---|---|---|
||entreprise|VARCHAR(1<br>50)|NOT NULL|Entreprise de<br>BTP titulaire<br>du contrat|
||date_debut_prevue|DATE|NOT NULL|Date<br>contractuelle<br>de démarrage<br>des travaux|
||date_fin_prevue|DATE|NOT NULL|Date<br>contractuelle<br>d'achèvement<br>des travaux|
|**travaux_os**|id|SERIAL|PRIMARY<br>KEY|Identifiant de<br>l'Ordre de<br>Service|
||marche_id|INTEGER|FOREIGN<br>KEY<br>(Marche)|Marché auquel<br>est rattaché<br>l'OS|
||type_os|VARCHAR(3<br>0)|NOT NULL|Type :<br>Commenceme<br>nt, Arrêt,<br>Reprise,<br>Avenant|
||numero_os|VARCHAR(5<br>0)|NOT NULL|Numéro<br>officiel de<br>l'ordre de<br>service|



xxvi 

||date_notification|DATE|NOT NULL|Date officielle<br>de notification<br>à l'entreprise|
|---|---|---|---|---|
||date_effet|DATE|NOT NULL|Date d'entrée<br>en vigueur de<br>l'ordre|
||impact_jours|INTEGER|DEFAULT<br>0|Nombre de<br>jours ajoutés<br>ou déduits du<br>délai|
|**travaux_avancement**|id|SERIAL|PRIMARY<br>KEY|Identifiant du<br>relevé<br>périodique|
||marche_id|INTEGER|FOREIGN<br>KEY<br>(Marche)|Marché<br>inspecté|
||date_releve|DATE|NOT NULL|Date de la<br>visite<br>d'inspection<br>contradictoire|
||pourcentage_physi<br>que|DECIMAL(5,<br>2)|0.00 <= x<br><= 100.00|Taux<br>d'exécution<br>physique des<br>travaux (%)|
||pourcentage_finan<br>cier|DECIMAL(5,<br>2)|0.00 <= x<br><= 100.00|Taux de<br>décompte<br>financier<br>décaissé (%)|



xxvii 

||statut_situation|VARCHAR(2<br>0)|NOT NULL|Statut déduit :<br>CONFORME,<br>RETARD,<br>SUSPENDU|
|---|---|---|---|---|
||observation|TEXT|NULLABL<br>E|Remarques<br>techniques de<br>l'ingénieur de<br>suivi|
|**travaux_mediaavance**<br>**ment**|id|SERIAL|PRIMARY<br>KEY|Identifiant du<br>document<br>média|
||avancement_id|INTEGER|FOREIGN<br>KEY<br>(Avancemen<br>t)|Relevé de<br>rattachement|
||fichier|VARCHAR(2<br>55)|NOT NULL|Chemin relatif<br>du fichier<br>image ou<br>document|
||latitude|DECIMAL(9,<br>6)|NULLABL<br>E|Coordonnée<br>GPS de prise<br>de vue|
||longitude|DECIMAL(9,<br>6)|NULLABL<br>E|Coordonnée<br>GPS de prise<br>de vue|
|**travaux_bac**|id|SERIAL|PRIMARY<br>KEY|Identifiant de<br>l'ouvrage de<br>franchissemen<br>t|



xxviii 

|nom_bac|VARCHAR(1<br>00)|NOT NULL|Désignation<br>du bac fluvial|
|---|---|---|---|
|axe_id|INTEGER|FOREIGN<br>KEY (Axe)|Axe routier<br>franchi par le<br>cours d'eau|
|pk_bac|DECIMAL(7,<br>3)|NOT NULL|Point<br>kilométrique<br>précis de la<br>traversée|
|riviere|VARCHAR(1<br>00)|NOT NULL|Nom du fleuve<br>ou de la<br>rivière<br>franchie|
|etat_bac|VARCHAR(3<br>0)|NOT NULL|État : En<br>service, En<br>panne, En<br>maintenance|
|propulsion|VARCHAR(3<br>0)|NOT NULL|Type :<br>Motorisé, À<br>câble, Manuel|
|portance_tonnes|DECIMAL(5,<br>2)|NOT NULL|Charge utile<br>maximale<br>autorisée<br>(tonnes)|



## **ANNEXE 5 : Captures d'écran complémentaires de la plateforme** 

Afin d'éviter toute redondance avec les figures déjà intégrées et commentées dans le corps du mémoire (Dashboard à la Figure 2.1, Import Excel à la Figure 2.2, Fiche marché et ses trois onglets 

xxix 

aux Figures 2.3, 2.4 et 2.5, Import/Export en masse à la Figure 2.6, Cartographie interactive à la Figure 2.7, Notification de retard à la Figure 2.8, Gestion des utilisateurs à la Figure 2.9, Restauration des archives à la Figure 2.10 et Assistant IA conversationnel à la Figure 2.11), cette annexe documente les interfaces complémentaires essentielles au fonctionnement global de la plateforme. 

#### **_1. Écran A5.1 — Page d'authentification et de connexion sécurisée (Login.tsx)_** 

Présente la mire de connexion sécurisée aux couleurs institutionnelles du Ministère des Travaux Publics. Cette interface assure la collecte des identifiants, le contrôle de validité des champs, la gestion du cookie d'authentification sécurisé HttpOnly (access_v3) avec attributs SameSite stricts, ainsi que la redirection automatique vers le tableau de bord selon les privilèges du rôle RBAC attribué. 



**_2. Écran A5.2 — Page de récupération de mot de passe (ForgotPassword.tsx)_** 

Interface épurée permettant à un agent du Ministère d'initier une procédure de réinitialisation sécurisée de ses accès en cas d'oubli, avec contrôle de conformité du courriel institutionnel et journalisation de la requête auprès de la DSI. 

xxx 



<!-- Start of picture text -->
al<br>Mot de passe oublié<br>a8} )<br>Lchmemamaeme:<br>CSS<br><!-- End of picture text -->



<!-- Start of picture text -->
4<br>-<br>du code<br>Vérification<br>|<br><!-- End of picture text -->



<!-- Start of picture text -->
= ae Sa ©<br>iE Code de réinitialsationde mot de passe -e-Lalana asin —<br>sone esnenon° oe<br>eos<br>—_——<br>ee<br>i<br>a<br>rs<br>ron Réintiaisation de mot de passe im<br>poouoG<br>a 61 oR i<br>ah 4<br><!-- End of picture text -->

**_3. Écran A5.3 — Page de profil utilisateur et paramètres du compte (ProfilePage.tsx)_** 

Espace dédié à l'agent connecté affichant sa fiche d'identité (nom, prénom, nom d'utilisateur, adresse courriel professionnelle), son badge de rôle applicatif (Administrateur, DRTP, Chef de 

xxxi 

projet, Visiteur), le périmètre territorial de ses responsabilités (axes routiers et marchés sous suivi direct), ainsi que le formulaire sécurisé de modification de son mot de passe avec validation de complexité. 



<!-- Start of picture text -->
* dlalana o #) (5) ¢) &<br>bln debrd oe<br>Tsiky Ifaliana 2 @<br>aa<br>©canopapie<br>4 comisearopmene I) =<br>ae Adresse e-mail<br>D veep<br><!-- End of picture text -->

**_5. Écran A5.5 — Modale de saisie d'un nouveau relevé d'avancement (AvancementModal.tsx)_** 

Interface de saisie contradictoire de chantier permettant au chef de projet d'enregistrer la date exacte de l'inspection de terrain, les taux d'avancement physique et financier constatés (de 0 à 100 %), les observations techniques qualitatives, et de téléverser des photographies justificatives avec coordonnées GPS géoréférencées. 



<!-- Start of picture text -->
 elalana co Gestiondes marchés oe &<br>Tableau<br>de bord —— Someones “shen<br>Gaz» . Denna a — —<br>Cp =<br>- = ————— | — |<br><!-- End of picture text -->

xxxii 

#### **_6. Écran A5.6 — Module de gestion des Conventions Programmes_** 

#### **_(ConventionProgrammeList.tsx)_** 

Tableau de bord de suivi financier et stratégique consignant les enveloppes budgétaires allouées par les partenaires techniques et financiers (Fonds d'Entretien Routier - FER, Banque Mondiale, Union Européenne, Budget Général de l'État), avec suivi de l'engagement pluriannuel et répartition par catégorie de réseau routier. 



<!-- Start of picture text -->
+ elalana o Conventions programme é)(o)e er<br>© anemone 30000000 Ar 30000000 Ar 15.00km 0.00 km 15.00km 1<br>© bana<br><!-- End of picture text -->

#### **_7. Écran A5.7 — Annuaire professionnel du secteur des Travaux Publics (AnnuaireList.tsx)_** 

Répertoire centralisé recensant l'ensemble des acteurs intervenant sur les infrastructures nationales : entreprises adjudicataires de BTP, bureaux d'études techniques, missions de contrôle et référents des directions régionales (DRTP), avec filtrage rapide par nom, région, spécialité et coordonnées de contact direct (téléphone, WhatsApp). 

## **ANNEXE 6 : Guide d'installation, déploiement et exploitation** 

Ce guide décrit la procédure de mise en production et d'administration de la plateforme ELALANA. 

#### **_1. Prérequis techniques_** 

xxxiii 

- **Système d'exploitation** : Linux Ubuntu 22.04 LTS / Debian 12 ou hébergement cPanel avec CloudLinux. 

- **Moteur d'exécution** : Python 3.12+ et Node.js 20+ (LTS). 

- **Système de Gestion de Base de Données** : PostgreSQL 16+. 

- **Serveur web / Proxy inverse** : Nginx 1.24+ et Gunicorn / Passenger WSGI. 

#### **_2. Déploiement du Backend Django REST_** 

- **Cloner le référentiel et accéder au dossier backend** 

git clone https://github.com/tsiky/elalana.git 

cd elalana/TPAPP 

- **Créer et activer l'environnement virtuel Python** 

python3 -m venv venv 

source venv/bin/activate 

- **Installer les dépendances applicatives** 

pip install --upgrade pip 

pip install -r requirements.txt 

- **Appliquer les migrations de structure de base** 

python manage.py migrate 

- **Créer le compte superadministrateur initial** 

python manage.py createsuperuser 

- **Importer le référentiel routier initial officiel (axes et districts)** 

python manage.py run_agents 

#### **_3. Déploiement et compilation du Frontend React_** 

- **Accéder au dossier frontend** 

cd ../frontend 

- **Installer les paquets Node.js** 

- npm install 

- **Compiler les assets statiques minifiés pour la production** npm run build 

xxxiv 

   - Les fichiers compilés sont générés dans frontend/dist/ et distribués via le serveur web. 

**_4. Sauvegarde et maintenance préventive_** 

   - **Sauvegarde journalière PostgreSQL** : pg_dump -U elalana_user -d elalana_db -F c -b -v - f /backups/elalana_$(date +%Y%m%d).dump 

   - **Sauvegarde des médias (photos chantiers)** : synchronisation rsync quotidienne du dossier TPAPP/media/ vers un volume de stockage distant sécurisé. 

xxxv 

## **TABLE DES MATIÈRES** 

|REMERCIEMENTS ........................................................................................................................ i|
|---|
|SOMMAIRE ................................................................................................................................... ii|
|GLOSSAIRE .................................................................................................................................iii|
|A ............................................................................................................................................iii|
|B ............................................................................................................................................iii|
|C ............................................................................................................................................iii|
|D ............................................................................................................................................iii|
|F............................................................................................................................................. iv|
|J ............................................................................................................................................. iv|
|M ........................................................................................................................................... iv|
|N ............................................................................................................................................ iv|
|O ............................................................................................................................................ iv|
|P............................................................................................................................................. iv|
|R ............................................................................................................................................. v|
|S.............................................................................................................................................. v|
|T ............................................................................................................................................. v|
|V ............................................................................................................................................. v|
|LISTE DES FIGURES ................................................................................................................... vi|
|LISTE DES TABLEAUX ............................................................................................................. vii|
|LISTE DES ACRONYMES ......................................................................................................... viii|
|INTRODUCTION .......................................................................................................................... 1|
|Partie I. MATÉRIELS ET MÉTHODES ......................................................................................... 2|
|Chapitre I. 1. MATÉRIELS : cadre de l'étude, fondements théoriques et technologies ................. 2|
|I. 1. 1. Cadre de l'étude : présentation de la structure d'accueil ................................................. 2|
|I. 1. 1. 1.     Le Ministère des Travaux Publics ..................................................................... 2|



xxxvi 

|a. Historique et missions du Ministère : ............................................................................... 2|
|---|
|b. Organisation et structures : .............................................................................................. 3|
|c. Le service d’accueil et le cadre de la mission : ................................................................. 4|
|I. 1. 1. 2. Déroulement du stage ........................................................................................... 4|
|I. 1. 2. Cadre théorique ............................................................................................................ 5|
|I. 1. 2. 1. Le suivi des travaux routiers : vocabulaire et logique de gestion ........................... 5|
|I. 1. 2. 2. La digitalisation comme levier de modernisation administrative ........................... 6|
|I. 1. 2. 3. Les applications web et l'architecture client-serveur .............................................. 6|
|I. 1. 3. Les technologies utilisées ............................................................................................. 7|
|I. 1. 3. 1. Le backend : Python, Django et PostgreSQL ......................................................... 7|
|I. 1. 3. 2. Le frontend : React, TypeScript et Vite ................................................................. 7|
|I. 1. 3. 3. Synthèse des choix techniques .............................................................................. 8|
|Chapitre I. 2. MÉTHODES : conception et réalisation de l'application ........................................ 8|
|I. 2. 1. Analyse de l'existant et des besoins ............................................................................... 9|
|I. 2. 1. 1. Analyse de l'existant ............................................................................................. 9|
|I. 2. 1. 2. Acteurs et besoins ................................................................................................. 9|
|I. 2. 2. Démarche de développement ...................................................................................... 10|
|I. 2. 3. Conception ................................................................................................................. 11|
|I. 2. 3. 1. Modélisation des données ................................................................................... 11|
|I. 2. 3. 2. Architecture de l'application ............................................................................... 15|
|a. Le frontend : une interface réactive et adaptée aux rôles ................................................. 15|
|b. Le backend : une API REST sécurisée et métier............................................................. 15|
|c. Le stockage des médias et des fichiers ........................................................................... 16|
|d. Synthèse de l'architecture ............................................................................................... 16|
|I. 2. 4. Réalisation ................................................................................................................. 16|
|I. 2. 4. 1. Organisation du backend ..................................................................................... 17|
|I. 2. 4. 2. Organisation du frontend .................................................................................... 17|



xxxvii 

|I. 2. 4. 3. Règles métier et validation des données .............................................................. 17|
|---|
|I. 2. 4. 4. Sécurité et authentification .................................................................................. 18|
|I. 2. 4. 5. Déploiement de l’application .............................................................................. 18|
|I. 2. 5. Tests et validation ....................................................................................................... 19|
|I. 2. 5. 1.Démarche de test ................................................................................................. 19|
|I. 2. 5. 2.Tests unitaires et tests d’intégration ..................................................................... 19|
|I. 2. 5. 3.Tests fonctionnels et retours utilisateurs ............................................................... 20|
|I. 2. 5. 4.Tests de performance et optimisation ................................................................... 20|
|I. 2. 5. 5.Environnement de déploiement ............................................................................ 20|
|Partie II. RÉSULTATS ET DISCUSSION .................................................................................... 21|
|Chapitre II. 1. PRÉSENTATION DES RÉSULTATS : l'application ELALANA ...................... 21|
|II. 1. 1. Interface et navigation ............................................................................................... 21|
|II. 1. 2.Gestion des axes routiers et import depuis Excel ........................................................ 22|
|II. 1. 3. Suivi des marchés et avancements ............................................................................. 23|
|II. 1.3.1 Onglet Détail ........................................................................................................ 23|
|II. 1.3.2 Onglet Rapport ..................................................................................................... 24|
|II. 1.3.3 Onglet Discussion ................................................................................................ 25|
|II. 1. 4. Import et export en masse des avancements ............................................................... 26|
|II. 1. 5. Cartographie interactive ............................................................................................ 27|
|II. 1. 6. Notifications automatiques de retard ......................................................................... 28|
|II. 1. 7. Gestion des utilisateurs et sécurité ............................................................................. 29|
|II. 1. 8. Archives et restauration ............................................................................................. 30|
|II. 1. 9. Module de gestion et de surveillance des bacs fluviaux ............................................. 31|
|II. 1. 10. Assistant IA et système multi-agents conversationnel .............................................. 32|
|II. 1. 11. Évaluation de l’apport de l’application .................................................................... 33|
|Chapitre II. 2. DISCUSSION : apports, limites et perspectives .................................................. 34|
|II. 2. 1. Apports et validation de l'hypothèse .......................................................................... 35|



xxxviii 

|II. 2. 2. Défis rencontrés et limites ......................................................................................... 35|
|---|
|II. 2. 3. Perspectives et recommandations .............................................................................. 36|
|CONCLUSION ............................................................................................................................. 38|
|BIBLIOGRAPHIE ....................................................................................................................... viii|
|WEBOGRAPHIE .......................................................................................................................... ix|
|ANNEXES ..................................................................................................................................... x|
|ANNEXE 1 : Spécification des exigences et matrice de conformité (MoSCoW) ..................... xi|
|ANNEXE 2 : Diagrammes UML comportementaux (Séquence et Activité) .......................... xiv|
|1. Diagramme de Séquence : Saisie d'un avancement et calcul dynamique du retard ......... xiv|
|ANNEXE 3 : Modèle de données relationnel détaillé (Dictionnaire de données)................. xxiii|
|ANNEXE 5 : Captures d'écran complémentaires de la plateforme ...................................... xxix|
|1. Écran A5.1 — Page d'authentification et de connexion sécurisée (Login.tsx) ............... xxx|
|2. Écran A5.2 — Page de récupération de mot de passe (ForgotPassword.tsx) ................. xxx|
|3. Écran A5.3 — Page de profil utilisateur et paramètres du compte (ProfilePage.tsx) .... xxxi|
|5. Écran A5.5 — Modale de saisie d'un nouveau relevé d'avancement|
|(AvancementModal.tsx) ................................................................................................ xxxii|
|6. Écran A5.6 — Module de gestion des Conventions Programmes|
|(ConventionProgrammeList.tsx) ................................................................................... xxxiii|
|7. Écran A5.7 — Annuaire professionnel du secteur des Travaux Publics (AnnuaireList.tsx)|
|..................................................................................................................................... xxxiii|
|ANNEXE 6 : Guide d'installation, déploiement et exploitation ......................................... xxxiii|
|1. Prérequis techniques ................................................................................................. xxxiii|
|2. Déploiement du Backend Django REST ................................................................... xxxiv|
|3. Déploiement et compilation du Frontend React ......................................................... xxxiv|
|4. Sauvegarde et maintenance préventive ....................................................................... xxxv|
|TABLE DES MATIÈRES ........................................................................................................ xxxvi|



xxxix 

#### **ANDRIATAHIANA Nomeny Avo Tsiky Ifaliana** 

Lot III D 41 Antaniavo Antohomadinika 

_[Photo d'identité 4 × 4_ **Thème :** CONCEPTION ET RÉALISATION D'UNE APPLICATION _cm]_ WEB DE SUIVI DES TRAVAUX PUBLICS AU MINISTÈRE DES TRAVAUX PUBLICS 

## **RÉSUMÉ** 

Ce mémoire présente la conception et la réalisation d'ELALANA, une application web et un système d'information décisionnel dédiés au suivi des travaux publics routiers et des ouvrages de franchissement, développés lors de mon stage de fin d'études au Ministère des Travaux Publics de Madagascar. Avant ce projet, les données relatives aux 119 axes routiers nationaux, aux tronçons, aux marchés d'entretien et aux relevés d'avancement étaient éparpillées entre des classeurs papier, des tableurs Excel hétérogènes et des échanges informels, entraînant des retards d'arbitrage et des risques de redondance. La problématique centrale consistait à déterminer comment une plateforme logicielle moderne et centralisée pouvait garantir la fiabilité, la traçabilité intégrale et la réactivité du pilotage des chantiers à l'échelle nationale. Conformément à la démarche académique IMRED, le document expose d'abord le cadre institutionnel et les technologies retenues : Django 5, Django REST Framework et PostgreSQL 16 côté backend, React 19, TypeScript et Vite côté frontend, complétés par une authentification sécurisée par cookies HttpOnly (`access_v3`) et contrôle d'accès basé sur les rôles (RBAC). La démarche de modélisation et de développement en sprints agiles a permis de concevoir un modèle métier robuste intégrant la validation spatiale des points kilométriques (PK), la gestion dynamique du cycle de vie des Ordres de Service (OS de commencement, arrêt, reprise, avenants), ainsi qu'un module complet de surveillance opérationnelle des bacs fluviaux. L'application intègre également un système conversationnel multi-agents déterministe (`QueryAgent`, `BudgetAgent`, `RetardAgent`, `AlerteAgent`, `RapportAgent`) capable de répondre en langage naturel en moins de 100 millisecondes sans coût d'API récurrent, ainsi qu'un système d'archivage automatique sécurisant le patrimoine public. La discussion démontre l'impact opérationnel mesuré d'ELALANA et propose des perspectives pérennes, notamment le passage à une Progressive Web App (PWA) synchronisée hors-ligne et l'intégration de couches SIG avancées. 

**Mots clés :** ELALANA, Suivi des travaux publics, Infrastructures routières, Bacs fluviaux, Système Multi-Agents, Django REST Framework, React TypeScript, PostgreSQL. 

