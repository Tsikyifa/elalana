

<!-- Start of picture text -->
INSTITUT SUPERIEUR DES IMETIERS DE MADAGASCAR<br><!-- End of picture text -->



<!-- Start of picture text -->
o<br>ie \<br>y<br>oa }<br>) 4<br><<br><!-- End of picture text -->

## **INSTITUT SUPÉRIEUR DES MÉTIERS DE MADAGASCAR (IS2M)** 

_Excellence – Professionnalisme – Réussite_ 

**Domaine :** Sciences et technologie 

**Mention :** Mathématiques appliquées et informatique 

**Parcours :** Génie logiciel 

### **MÉMOIRE DE FIN D'ÉTUDES** 

En vue de l'obtention du diplôme de LICENCE 

# **CONCEPTION ET RÉALISATION D'UNE APPLICATION WEB DE SUIVI DES TRAVAUX PUBLICS AU MINISTÈRE DES TRAVAUX PUBLICS** 

Impétrant : ANDRIATAHIANA Nomeny Avo Tsiky Ifaliana 

Soutenu le 26 novembre 2026 

**Membres du jury :** 

Monsieur., Président M......., Examinateur 

Monsieur. Michelson Joseph RAMAMPIANDRANIRINA, Encadreur professionnel Monsieur. Nalisoa RANDRIANIRINA, Encadreur pédagogique 

## **REMERCIEMENTS** 

Ce mémoire représente l'aboutissement d'un parcours académique enrichissant, rendu possible grâce à l'appui, aux conseils et à la bienveillance de nombreuses personnes auxquelles je tiens à exprimer ma profonde gratitude. 

Je rends d'abord grâce à **DIEU** pour la santé, la force, la persévérance et le discernement accordés tout au long de mes études et durant la réalisation de ce travail. 

Mes sincères remerciements s'adressent à Monsieur **Soloniaina RAKOTOARIJAONA** , Directeur de l'IS2M, pour la qualité de la formation reçue durant ces trois années, son écoute attentive et l'excellence du cadre d'apprentissage offert aux étudiants. 

Au Ministère des Travaux Publics, j'exprime ma profonde reconnaissance à Monsieur **Ribière GEORGES** , Directeur des Systèmes d'Information, pour m'avoir accueilli au sein de sa direction et m'avoir confié la responsabilité d'un projet d'envergure nationale. 

Je remercie vivement Monsieur **Ricky RAZAKARINORO** , Responsable pédagogique de l'IS2M, pour sa disponibilité, sa rigueur méthodologique et son accompagnement constant. 

Toute ma gratitude va à mon encadreur professionnel, Monsieur **Michelson Joseph RAMAMPIANDRANIRINA** . Vos précieux conseils techniques et votre confiance m'ont permis d'appréhender les réalités du terrain et d'acquérir une solide expérience en génie logiciel. 

Merci à Monsieur **Nalisoa RANDRIANIRINA** , mon encadrant à l'IS2M, pour son suivi académique et ses orientation méthodologique essentielles qui ont guidé l’élaboration de ce rapport 

Je remercie chaleureusement **l'ensemble du corps professoral et du personnel administratif de l'IS2M** pour la rigueur des enseignements dispensés et le soutien logistique apporté tout au long de mon cursus. 

Mes remerciements s'étendent à **toute l'équipe de la Direction des Systèmes d'Information** du Ministère des Travaux Publics pour leur accueil fraternel, leur collaboration et le partage généreux de leurs compétences métier. 

Enfin, je dédie une pensée toute particulière à **mes parents, à ma famille et à mes proches** pour leur amour inconditionnel, leurs sacrifices, leurs encouragements constants et leur foi indéfectible en ma réussite. Ce travail est le fruit de votre soutien. 

i 

## **SOMMAIRE** 

|REMERCIEMENTS .............................................................................................................................i|
|---|
|SOMMAIRE ....................................................................................................................................... ii|
|GLOSSAIRE ...................................................................................................................................... iii|
|LISTE DES FIGURES........................................................................................................................vi|
|LISTE DES TABLEAUX ................................................................................................................. vii|
|LISTE DES ACRONYMES ............................................................................................................ viii|
|INTRODUCTION ............................................................................................................................... 1|
|Partie I. MATÉRIELS ET MÉTHODES ............................................................................................. 3|
|Chapitre I. 1. MATÉRIELS : cadre de l'étude, fondements théoriques et technologies .................. 3|
|Chapitre I. 2. MÉTHODES : conception et réalisation de l'application .......................................... 9|
|Partie II. RÉSULTATS ET DISCUSSION........................................................................................ 23|
|Chapitre II. 1. PRÉSENTATION DES RÉSULTATS : l'application ELALANA ........................ 23|
|Chapitre II. 2. DISCUSSION : apports, limites et perspectives .................................................... 36|
|CONCLUSION .................................................................................................................................. 40|
|BIBLIOGRAPHIE ........................................................................................................................... viii|
|WEBOGRAPHIE................................................................................................................................ix|
|TABLE DES MATIÈRES ............................................................................................................ xxxii|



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

**Marché public :** Contrat par lequel l'administration confie à une entreprise l'exécution de travaux, moyennant un financement et un montant déterminé. 

## **N** 

**NLU (Natural Language Understanding) :** Sous-domaine du traitement du langage naturel permettant à un système informatique d'interpréter le sens et l'intention d'une phrase écrite par un utilisateur. 

## **O** 

**Ordre de Service (OS) :** Acte administratif formel émis par le maître d'ouvrage ou le maître d'œuvre, ordonnant au titulaire d'un marché de commencer les travaux, de les suspendre, de les reprendre ou d'en ajuster le calendrier (avenant de délai). 

**ORM (Object-Relational Mapping) :** Technique qui permet de manipuler une base de données à travers des objets du langage de programmation. 

## **P** 

**PK (point kilométrique) :** Repère de distance le long d'une route, qui permet de localiser un tronçon et d'en calculer la longueur. 

iv 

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

|Figure 1.1 : Organigramme du Ministère des Travaux Publics ...................................................... 4|
|---|
|Figure 1.2 : Diagramme de cas d’utilisation général ...................................................................... 13|
|Figure 1.3 : Diagramme de classe ................................................................................................... 14|
|Figure 1.4 : Architecture globale d'ELALANA .............................................................................. 16|
|Figure 2.1 : Interface principale d'ELALANA avec la Sidebar et le Dashboard ............................ 22|
|Figure 2.2 : Modal d’import des axes depuis Excel ........................................................................ 23|
|Figure 2.3 : Onglet Détail d’un marché .......................................................................................... 24|
|Figure 2.4 : Onglet Rapport avec jauges colorées .......................................................................... 25|
|Figure 2.5 : Onglet Discussion avec messages ............................................................................... 26|
|Figure 2.6 : Modal d’import/export en masse des avancements ..................................................... 27|
|Figure 2.7 : Cartographie interactive  ............................................................................................. 28|
|Figure 2.8 : Modal quand un marché est en retard .......................................................................... 29|
|Figure 2.9 : Gestion des utilisateurs de l’application ...................................................................... 30|
|Figure 2.10 : Interface de restauration et archive ............................................................................ 31|
|Figure 2.11 : Gestion des bacs fluviaux .......................................................................................... 32|
|Figure 2.12 : Interface de l'Assistant IA conversationnel ELALANA ........................................... 33|



vi 

## **LISTE DES TABLEAUX** 

|Tableau 1.1 : Technologies utilisées et justification des choix ..................................................... 8|
|---|
|Tableau 1.2 : Acteurs de l'application et besoins principaux ........................................................ 10|
|Tableau 1.3 : Principaux modèles de données .............................................................................. 11|
|Tableau 2.1 : Situation avant et avec ELALANA ........................................................................ 34|
|Tableau 2.2 : Analyse SWOT d'ELALANA ................................................................................. 35|
|Tableau A1.1 : Matrice des exigences fonctionnelles ................................................................... xi|
|Tableau A1.2 : Matrice des exigences non-fonctionnelles et techniques ..................................... xii|
|Tableau A3.1 : Dictionnaire des données des tables maîtresses ................................................... xxiii|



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
|OS|_Ordre de service_|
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

Dans le cadre de cette étude, les informations relatives aux routes, aux tronçons, aux marchés et aux avancements étaient dispersées entre des documents papier, des fichiers Excel et des échanges informels au sein de la structure d'accueil. Cette situation compliquait le suivi de l'état d'avancement des projets, rendait la planification des interventions difficile et nuisait à la fiabilité des données. Ces lacunes entraînaient des retards dans le suivi et le contrôle des entreprises et des travaux routiers, ainsi que des erreurs de gestion et une mauvaise utilisation des données. 

Pour répondre à ces besoins, un stage de fin d'études a été effectué au Ministère des Travaux Publics, à la Direction des Systèmes d'Information, du 17 août au 27 novembre. Ce stage a abouti à la création d'ELALANA, une application web de suivi des travaux publics, développée avec Django pour le backend et React pour le frontend. 

Ce mémoire vise à répondre à la problématique de la conception et de la mise en œuvre d’une application web de suivi des travaux, basée sur les technologies Django et React, permettant de centraliser les données relatives aux axes routiers, aux marchés et à l’avancement des travaux. Il s’agit ainsi d’étudier dans quelle mesure une telle solution peut contribuer à renforcer la fiabilité des informations, à améliorer la traçabilité des opérations et à accroître l’efficacité de la gestion des infrastructures routières au sein du Ministère des Travaux Publics. 

L'objectif général est de créer une plateforme web de suivi des travaux publics qui rend la gestion des infrastructures routières plus fiable, plus traçable et plus efficace. Les objectifs spécifiques sont les suivants. Centraliser les informations sur les axes routiers. Organiser les segments par district et par localisation. Suivre les marchés, leurs responsables et leurs calendriers. Suivre les avancements et les étapes de réalisation. Mieux utiliser les données techniques pour aider à la prise de décision. Sécuriser l'accès aux fonctionnalités selon les profils des utilisateurs. 

Selon la structure IMRED de l'IS2M, ce mémoire comporte deux parties. La première, Matériels et méthodes, présente le cadre de l'étude. Elle présente aussi les bases théoriques, les technologies choisies, puis la conception et la réalisation du projet. La seconde, Résultats et 

1 

discussion, présente l'application obtenue. Elle décrit ses apports, ses limites, ses perspectives et nos recommandations. 

2 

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

3 

#### **_b. Organisation et structures :_** 

Le Ministère est dirigé par le Ministre, qui supervise plusieurs directions. Chacune de ces directions s'occupe d'un domaine spécifique lié aux infrastructures et aux travaux publics. Le **Secrétariat Général** coordonne l'ensemble des directions et des services. C'est dans ce cadre que s'inscrit la **Direction des Systèmes d'Information (DSI)** , qui a servi de structure d'accueil pour ce stage. 

Ces organismes travaillent avec les directions du Ministère. Ils s'assurent de la qualité et du bon déroulement des projets d'infrastructures publiques. La figure 1.1 montre l'organigramme. 



<!-- Start of picture text -->
DIRCAB ‘SECRETARIAT<br>GENERAL<br>[wens |<br><!-- End of picture text -->

#### **_Figure 1.1 : Organigramme du Ministère des Travaux Publics_** 

_Source : Décret n°2021-0854 du 25 août 2021 fixant les attributions du Ministre des Travaux Publics ainsi que l'organisation générale de son Ministère_ 

#### **_c. Le service d’accueil et le cadre de la mission :_** 

Mon stage s'est déroulé à la **Direction des Systèmes d'Information (DSI)** du Ministère des Travaux Publics. Cette direction est rattachée au Secrétariat Général, qui coordonne les directions, les organismes sous tutelle et les services des travaux publics. Selon l'article 17 du décret n°2021- 

4 

0854, la DSI veille à l'utilisation des technologies de l'information et de la communication dans la gestion des travaux publics. Elle apporte un appui technique aux structures du Ministère, gère les informations relatives aux travaux publics et met en place des bases de données pour informatiser ses services. Elle assure aussi le développement et la maintenance des logiciels et des équipements informatiques, et gère le Centre d'information et d'Accueil ainsi que le Centre de Documentation et d'Archivages. Elle s'organise en trois services : le Service des Systèmes d'informations, le Service des réseaux et des innovations technologiques, et le Service de la maintenance. 

C'est dans ce cadre que s'inscrit ma mission. Le suivi des travaux reposait sur des informations dispersées entre des documents papier, des fichiers Excel et des échanges informels, ce qui rendait difficiles le suivi de l'avancement et la fiabilité des données. J’ai été chargés de concevoir et de développer ELALANA, une application web de suivi des travaux qui centralise ces informations dans une base de données, en cohérence avec la mission d'informatisation de la DSI. 

#### **_I. 1. 1. 2. Déroulement du stage_** 

Mon stage de fin d'études a eu lieu à la Direction des Systèmes d'Information du Ministère des Travaux Publics. Il a duré trois mois, du 17 août au 7 novembre 2026. 

Dès mon arrivée, j'ai rejoint l'équipe de la DSI comme développeur web. Nous avons organisé le travail autour de réunions régulières avec mon encadreur professionnel. Cela m'a permis de valider les étapes importantes du projet et de modifier les fonctionnalités selon les besoins du Ministère. Le travail a avancé petit à petit, en suivant une méthode par étapes. Cela a rendu plus facile l'intégration des retours des utilisateurs finaux. 

Le déroulement de ma mission s'est structuré en plusieurs phases distinctes, correspondant aux étapes classiques d'un projet de développement logiciel : 

- **Une phase d'analyse et de conception (août à septembre)** : La première étape a consisté à m'immerger dans le service pour comprendreson fonctionnement et les difficultés liées à la gestion des travaux publics. Cette étape a inclus des entretiens avec les agents de la DSI et l'étude des documents existants, comme les fichiers Excel et les rapports papier. La rédaction du cahier des charges et la modélisation des données ont suivi. Des diagrammes UML ont été utiliséset un modèle conceptuel de données pour définir l'architecture de l'application. 

- **Une phase de développement a eu lieu de septembre à octobre :** C'est le centre de ma 

5 

mission. Le développement du backend de l'application a été réalisé avec Django et Django REST Framework. La mise en place des modèles de données, des API REST et les règles métier, comme le calcul automatique des longueurs et la validation des chevauchements de segments. En même temps, j'ai développé l'interface utilisateur avec React et TypeScript. L'objectif était de créer une expérience simple une expérience simple et claire pour les agents. 

• **Une phase de tests et de validation (Novembre) :** Une fois les fonctionnalités principales développées, Des tests fonctionnels ont été réalisés pour corriger les anomalies. Des séances de démonstration ont été organisées avec mon encadreur professionnel et les futurs utilisateurs. Cela a permis d'ajuster certains détails et de vérifier que l'application répondait bien aux attentes du Ministère. 

• **Une phase de rédaction et de finalisation a eu lieu (novembre)** Pendant que je faisais les tests, j'ai écrit ce mémoire. J'ai aussi préparé la documentation technique de l'application, comme le guide d'utilisation et le manuel d'installation. Cela doit aider les équipes de la DSI à prendre en main l'application. 

Ce stage a donc été une expérience riche. J'ai pu prendre part à toutes les étapes de la vie d'un projet informatique, de l'analyse du besoin à la mise en production. J'ai aussi travaillé avec une équipe aux profils variés. 

### **I. 1. 2. Cadre théorique** 

La compréhension du projet ELALANA nécessite de définir les notions fondamentales qui structurent le domaine des travaux publics et de la gestion de l'information. Cette section pose les bases conceptuelles de l'étude, en clarifiant le vocabulaire technique utilisé dans le suivi des infrastructures routières, en expliquant les principes de la digitalisation administrative, et en présentant l'architecture des applications web modernes. 

#### **_I. 1. 2. 1. Le suivi des travaux routiers : vocabulaire et logique de gestion_** 

Le suivi des infrastructures routières repose sur un ensemble de repères techniques et administratifs. Le premier de ces repères est l'axe routier. Il s'agit d'une voie de communication identifiée par sa désignation et sa catégorie, comme route nationale, régionale ou communale. Sur cet axe, on localise les interventions avec les points kilométriques, ou PK. Ces points servent de marqueurs de distance. Un segment PK est donc une portion de route délimitée par un PK de début et un PK de fin. Cela permet de calculer sa longueur exacte et de définir précisément la zone concernée par les travaux. 

6 

La réalisation de ces travaux fait partie d'un marché public. C'est un contrat administratif où l'État demande à une entreprise d'effectuer des travaux. L'entreprise reçoit un financement fixe et doit respecter un calendrier précis. Le suivi de l'avancement mesure, étape par étape, l'évolution réelle du chantier par rapport aux prévisions. Pour que ce suivi marche bien, il faut regrouper et rendre faciles à consulter les informations techniques comme la localisation et la longueur, ainsi que les informations administratives comme le marché, le financement et le responsable. Quand ces données sont dispersées, comme c'était le cas avant ELALANA, cela provoque des erreurs et des retards. 

#### **_I. 1. 2. 2. La digitalisation comme levier de modernisation administrative_** 

La digitalisation de l'administration ne se limite pas à scanner des documents papier. Elle demande de changer les façons de travailler. Elle remplace les échanges informels d'informations par des systèmes centralisés et qu'on peut suivre. Dans le secteur public, ce changement a plusieurs buts. Il aide à rendre les données plus fiables. Il rend aussi le partage d'informations entre les services plus simple. Il permet de prendre des décisions plus vite. 

Pour une administration comme le Ministère des Travaux Publics, la digitalisation représente un enjeu stratégique. Elle permet de passer d'une gestion réactive, où les problèmes sont traités après coup, à une gestion proactive. Les données permettent d'anticiper les besoins et de planifier les interventions. L'application ELALANA s'inscrit dans cette démarche. Elle vise à créer une source unique de vérité pour les données relatives aux axes, aux marchés et aux avancements. Cela permet de réduire les erreurs manuelles et de renforcer la transparence. 

#### **_I. 1. 2. 3. Les applications web et l'architecture client-serveur_** 

ELALANA est une application web. Cela veut dire qu'on peut y accéder avec un navigateur internet. Il n'est pas nécessaire de l'installer sur l'ordinateur de l'utilisateur. Sur le plan technique, elle fonctionne avec une architecture client et serveur. Le "client" désigne l'interface visible par l'utilisateur, appelée le frontend. Le "serveur", ou backend, s’occupe de la logique métier. Il traite les requêtes et échange avec la base de données. 

Dans les applications modernes, cette séparation est souvent renforcée par l'utilisation d'une API REST. Ce système de règles permet au frontend et au backend de communiquer de façon standard. Ils échangent des données au format JSON. Cette approche offre beaucoup de souplesse. Elle permet de faire évoluer l'interface utilisateur et la logique serveur séparément. Elle rend aussi les données accessibles à d'autres applications, comme une application mobile. Des mécanismes d'authentification, comme les jetons JWT (JSON Web Token), protègent ces échanges. Ils font en sorte que seul un utilisateur autorisé puisse accéder aux données. 

7 

### **I. 1. 3. Les technologies utilisées** 

Le développement d'ELALANA a demandé de choisir un ensemble cohérent de technologies, capable de répondre aux besoins de fiabilité, de sécurité et de montée en charge du projet. L'architecture choisie sépare clairement le backend, qui gère la logique métier et les données, du frontend, qui s'occupe de l'interface utilisateur. Cette section présente les outils choisis pour chaque partie de l'application et explique ces choix. 

#### **_I. 1. 3. 1. Le backend : Python, Django et PostgreSQL_** 

Pour la partie serveur, nous avons choisi le langage Python et le framework Django. Nous avons retenu Django pour plusieurs raisons. D'une part, il offre un bon niveau de sécurité. Cela est essentiel pour une application qui traite des données administratives sensibles. D'autre part, son ORM, ou Object-Relational Mapping, permet de gérer la base de données avec des classes Python. Cela rend le développement beaucoup plus simple et réduit les risques d'erreur. Enfin, son organisation en applications indépendantes convient bien à un projet structuré en domaines fonctionnels distincts, comme la gestion des axes, des marchés et des avancements. 

Pour exposer les données sous forme d'API REST, nous avons utilisé Django REST Framework (DRF). Cette extension de Django offre des outils utiles pour créer des sérialiseurs. Ceuxci transforment les objets Python en JSON. Elle permet aussi de créer des vues qui gèrent les requêtes HTTP. Elle gère aussi des permissions qui contrôlent l'accès aux données. Les données sont stockées dans PostgreSQL. Ce système de gestion de base de données relationnelle est connu pour sa fiabilité. Il peut gérer des données techniques structurées. 

L'authentification des utilisateurs se fait avec des jetons JWT (JSON Web Token) et des cookies sécurisés. Cela garantit que seules les personnes autorisées peuvent accéder aux fonctionnalités de l'application. 

#### **_I. 1. 3. 2. Le frontend : React, TypeScript et Vite_** 

Pour la partie visible de l'application, nous avons choisi React, une bibliothèque JavaScript créée par Meta. React permet de construire des interfaces utilisateur avec des composants réutilisables. Cela rend le code plus modulaire et plus facile à maintenir. Il offre aussi une expérience utilisateur fluide avec des mises à jour dynamiques de l'interface sans recharger la page. 

React fonctionne avec TypeScript, un sur-ensemble typé de JavaScript. TypeScript aide à trouver beaucoup d’erreurs pendant le développement, avant que le code ne s’exécute. Cette précision est très utile pour un projet qui contient beaucoup de données techniques. Une simple erreur de type peut causer des problèmes. 

8 

Pour le build et le serveur de développement, nous avons utilisé Vite. Cet outil est très rapide. Cela a beaucoup accéléré les cycles de développement et de test. Enfin, la mise en page repose sur Bootstrap et des feuilles de style personnalisées. Cela permet d'avoir une interface claire, responsive et adaptée à la gestion de données complexes. 

#### **_I. 1. 3. 3. Synthèse des choix techniques_** 

Le tableau 1.1 résume le rôle de chaque technologie dans le projet et les raisons de son choix. 

**Tableau 1.1 : Technologies utilisées et justification des choix** 

|**Technologie**|**Rôle dans le projet**|**Justification du choix**|**Alternatives**<br>**possibles**|
|---|---|---|---|
|Python / Django|Backend, modèles,<br>logique métier|Performance, sécurité, simplicité de<br>modélisation des données|Flask, FastAPI|
|Django REST<br>Framework|API REST|Sérialiseurs, vues et permissions prêtes<br>à l'emploi|Django Ninja,<br>Tastypie|
|PostgreSQL|Stockage des données|Base relationnelle adaptée à des<br>données techniques structurées|MySQL, MariaDB|
|React|Interface utilisateur|Interface moderne, interactive et simple<br>à manipuler|Vue.js, Angular|
|TypeScript|Fiabilité du code<br>frontend|Typage qui limite les erreurs et facilite<br>la maintenance|JavaScript|
|Vite|Build et développement|Serveur de développement rapide|Webpack,<br>Turbopack, Parcel|
|Bootstrap / CSS|Mise en page|Interface fluide et claire|_Tailwind / CSS_|
|Architecture Multi-<br>Agents (Python<br>NLU)|Assistant<br>conversationnel<br>intelligent|Traitement en langage naturel 100%<br>déterministe, zéro coût d'API tiers,<br>souveraineté des données|API LLM externes<br>(OpenAI, Claude)|



_Source : Auteur_ 

## **Chapitre I. 2. MÉTHODES : conception et réalisation de l'application** 

Ce chapitre décrit la démarche méthodologique suivie pour concevoir et réaliser ELALANA. Il présente d'abord l'analyse de l'existant et l'identification des besoins, puis la démarche de développement adoptée, la modélisation des données, l'architecture de l'application, et enfin les aspects liés à la réalisation et à la validation. 

### **I. 2. 1. Analyse de l'existant et des besoins** 

Avant de développer une solution, il est indispensable de comprendre le contexte dans lequel elle va s'insérer. Cette section présente l'analyse de la situation existante au sein du Ministère, puis les besoins des différents acteurs concernés. 

9 

#### **_I. 2. 1. 1. Analyse de l'existant_** 

Avant qu’ELALANA soit mis en place, la gestion des travaux publics à la DSI se faisait avec des méthodes manuelles et dispersées. Les informations sur les axes routiers, les segments PK, les marchés et les avancements étaient notées sur des documents papier, dans des fichiers Excel ou transmises par des échanges informels comme des courriels ou des appels téléphoniques. Cette organisation avait plusieurs limites. 

Premièrement, l'absence de base de données centralisée rendait difficile la recherche rapide d'une information fiable. Les agents devaient souvent chercher des données dans plusieurs fichiers. Cela créait un risque d'incohérence entre les sources. Deuxièmement, le suivi de l'avancement des travaux était pénible. Il n'existait pas d'outil pour voir l'état d'un chantier ou pour calculer automatiquement des indicateurs de progression. Troisièmement, la traçabilité des interventions et des marchés était faible. Cela compliquait les audits et la coordination entre les services. 

Ces constats ont défini les priorités du projet : bâtir une source unique de vérité, automatiser le calcul des indicateurs de délai et de retard, et offrir une restitution claire via tableaux de bord, cartographie et assistant intelligent. 

#### **_I. 2. 1. 2. Acteurs et besoins_** 

La solution s'adresse principalement aux acteurs chargés de la gestion des travaux publics. Le tableau 1.2 résume leurs besoins. 

**Tableau 1.2 : Acteurs de l'application et besoins principaux** 

|**Acteur**|**Rôle & Périmètre**<br>**d’accès**|**Besoins principaux**|**Cas d'utilisation clés**|
|---|---|---|---|
|Administrateur|Administration<br>générale du système,<br>accès intégral à tous<br>les modèles et à la<br>gestion des utilisateurs|Superviser l'ensemble des<br>marchés, des axes et des<br>utilisateurs ; auditer les actions<br>système|Gérer les comptes et les<br>groupes, importer les<br>référentiels d'axes, consulter et<br>restaurer les archives|
|Chef de projet|Responsable<br>opérationnel d’un ou<br>plusieurs marchés<br>attribués (filtrage strict<br>par son identifiant)|Suivre l'avancement physique,<br>financier et calendaire de ses<br>chantiers|Saisir les relevés<br>d'avancement, enregistrer les<br>ordres de service, téléverser<br>photos et pièces jointes,<br>échanger dans l'espace<br>discussion|



10 

|**Acteur**|**Rôle & Périmètre**<br>**d’accès**|**Besoins principaux**|**Cas d'utilisation clés**|
|---|---|---|---|
|DRTP /<br>Gestionnaire de<br>référence|Gestion des<br>référentiels techniques<br>et des infrastructures<br>régionales|Gérer les infrastructures de base<br>de sa circonscription routière|Gérer les axes, les segments<br>PK, l'état opérationnel des bacs<br>fluviaux, les conventions de<br>programme|
|Visiteur<br>/ Décideur|Consultation générale<br>et pilotage stratégique<br>(accès en lecture seule)|Consulter les synthèses<br>d'avancement et les indicateurs<br>consolidés d'aide à la décision|Visualiser le tableau de bord<br>global, interroger la<br>cartographie interactive,<br>utiliser l'assistant IA, exporter<br>les rapports|



_Source : Auteur_ 

Au-delà de ces besoins fonctionnels, l'application doit aussi répondre à des exigences non fonctionnelles. La sécurité est essentielle. L'accès aux données dépend de l'affectation de l'utilisateur à un marché, un projet ou un axe, ainsi que du groupe auquel il appartient. L'interface doit rester simple à utiliser et fluide. La navigation doit s'adapter au rôle de chaque utilisateur. La traçabilité des interventions et une organisation modulaire qui facilite la maintenance et l'extension sont aussi des exigences importantes. 

### **I. 2. 2. Démarche de développement** 

Pour conduire ce projet, nous avons adopté une démarche itérative et incrémentale inspirée de la méthodologie **Agile (Scrum / Kanban)** . Plutôt que de figer l'ensemble des spécifications dans un cycle en cascade rigide, le développement s'est découpé en sprints de deux semaines. Cette approche s'est révélée particulièrement adaptée aux réalités du Ministère : elle a permis de confronter rapidement chaque incrément fonctionnel aux retours de l'encadreur professionnel et des agents de la DSI, réduisant ainsi les risques de dérive par rapport aux attentes terrain. 

La démarche a suivi le cycle de vie suivant : 

1. **Élicitation et priorisation des exigences :** Traduction des besoins exprimés en récits utilisateurs ( _User Stories_ ) regroupés dans un carnet de produit ( _Product Backlog_ ). 

2. **Modélisation et conception architecturale :** Élaboration des diagrammes UML et formalisation des règles de calcul (avancement temporel, chevauchements PK). 

3. **Développement piloté par les tests :** Implémentation modulaire des modèles Django, des sérialiseurs et des composants React correspondants. 

11 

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
|Convention<br>Programme(CP)|Cadre de planification<br>pluriannuelle|Intitulé, programme d'investissement, enveloppe<br>budgétaire, état d'avancement global|
|Archive|Traçabilité et auditabilité<br>des suppressions|Modèle d'origine, identifiant, copie intégrale des données<br>sérialisées en JSON, auteur et motif de suppression|



12 

|**Modèles**|**Rôle métier**|**Attribution principaux & Relations**|
|---|---|---|
|AgentLog / Decision|Traçabilité des interactions<br>de l'Agent IA|Action exécutée, intention détectée, temps d'exécution,<br>horodatage|



_Source : Auteur_ 

Les relations cardinales structurent la cohérence globale : un axe comporte $n$ segments PK ; un marché est adossé à un axe et à des segments PK précis ; il totalise plusieurs ordres de service ordonnés chronologiquement et un historique de relevés d'avancements avec leurs photos justificatives. La propriété dynamique `date_fin_actualisee` du modèle Marché compile en temps réel les jours d'arrêt et les avenants de délai pour donner la date d'échéance exacte du chantier. 

13 



<!-- Start of picture text -->
2 Suivi des travaux<br>avencementsSuivre les<br> SaisirFavancement/ moctier<br>¢<br>¢ ') cordresSuivee les<br>~<br>Chef de projet de service<br>(périmetre assignéy—t<br>~ Consuiter les<br>marchés assignés<br>“4. Administration systéme<br>¢ ps (Geteretrblestescomptes<br>oO»)<br>‘Adrninistrateur Sapenviser tous<br>(systéme) ha<br>Cc 43. Référentiels<br>oO —et données métier<br>¢ —_ ~Consulter<br>Wsiteur<br>1h ae \ Yannuaire _)<br>‘Tous les cas d'utilisation supposent (lecture /plotage)<br>Une authentification préalable.<br>administrateur a un accés complet, Gérer ee aes<br>y compris utlisateurs et parametres techniques. |<br>(oeaa _<br>Chef<br>Dashboard,‘sur sonde périmétre projet:menulimtéAvancement,auniquement.Cartographie aS deGestionnaire¢“DRTP/ référence———-—————}p— + “SenorGérersttrongons_/- teslespacePK<br> detraversée<br>¢ )<br>Uslisateuroes Gérer‘de programmelescomconventions:<br>1. Aceés<br>et navigation<br>a ‘SauthentinierConsuiterDashboardle ><br>Consuiter<br>Cartographie<br>| Voir te menula<br>\ selon son die)<br><!-- End of picture text -->

**Figure 1.2 : Diagramme de cas d’utilisation général** 

_Source : Auteur_ 

14 



<!-- Start of picture text -->
iia ees<br>Geographieet réseau rower ver<br>wlan erry<br>‘rovevu oerane‘esky 9<br>apnea peter<br>sensre 5 s.r‘sated 5<br>Li p<br>\ issparseool<br>|fl soe\ sn fegoesonafas<br>| ® A\ of * 0) | ‘ ‘<br>we ongGroupeope in . .<br>isc ee cy ae| | (ieee y<br>| Spe een ks (Geld poet Cescelenga<br>eelices || [asin inesi des aris.<br>ee<br>spe ste aatiegge |<br>[ ‘\ ————_———————<br>| | ene aaa c aaa<br>|<br>| | vu \<br>) | eal — \<br>| | rere) \<br>| || “reg‘a i on:e sy rum \<br>| | ste deta \<br>\ || Su deren eee‘nora —of<br>of\ a4]|| Q aseoate —aracirsiqes—,_CorverionPragraetpaucraeieee‘cence | uuSecor sing<br>err) seme sig sop ret mee —| tw<br>‘tet kal sangreeun kta ‘rors<br>‘pki decimal -sresponsable: enum ee -slocalite det sting ‘region enum<br>seeeseg ‘ese rg trotted secon<br>‘esr roar el sae eg She tg “lpr<br>-ssecporestnng +05 come date ‘che bac sing slongueur: decimal ‘telephone! sting |<br>longa decimal [Perce —| ‘ele pseu enum ‘Yorguew rate: decimal -batsap tng<br>surface enum esttnotoun ‘bre passeu foc imager ‘nan surface: erum ‘ahatsapp: sing<br>| +a renee sg eepseatey | ayy<br>a ‘test 3 argc | ea<br>ee!laniertlre etcfin poral — rest‘ceed st dete<br>; ee siealraacit Nae dane<br>} ‘ Serene st<br>| \ Fence‘tron ete cial<br>/ p99 —<br>/ seat fancenet cm<br>/ \ ‘anne, 2vercie: eget<br>\ ‘aopenjerpece<br>/ \ \ ramet<br>// \ \ |<br>/ \ \ \ ‘sendatecreate:datetime re<br>l/ \ \<br>res k vancemens ‘oresserie \\<br>/ a aN \<br>»// cco sorts* \N<br>rau)L aad|eemremete | id[RDvan a \\<br>“wnsisted! ‘aawcerraiigaoceeeceacea| inal meee De —\___,eres Geant)<br>‘tk fire decimal ‘sdetalatone stuatorctext dea supplémentare—ae” umnertteen ac. OOiecesaareis.<br>ses sg| | etyratiotetancenert tempore dial | ‘Sistalous superarereger<br>faerear ——eoer+cean()<br>o<br>Media<br>uu‘eeegetsie Filstng ine<br><!-- End of picture text -->

**Figure 1.3 : Diagramme de classe** 

_Source : Auteur_ 

15 

#### **_I. 2. 3. 2. Architecture de l'application_** 

ELALANA repose sur une architecture client-serveur avec une séparation claire entre le frontend et le backend. Ce choix architectural, courant pour les applications web modernes, permet de faire évoluer l'interface utilisateur et la logique métier de manière indépendante, tout en garantissant la sécurité et la cohérence des données. 

#### **_a. Le frontend : une interface réactive et adaptée aux rôles_** 

Le frontend, développé avec React et TypeScript, est l'interface que les utilisateurs voient et utilisent. Il fonctionne dans le navigateur de l'utilisateur et parle avec le backend en utilisant des requêtes HTTP. Le code frontend est organisé pour être modulaire et facile à maintenir. Le dossier src est rangé par domaine fonctionnel. Le dossier api regroupe les fonctions qui appellent les points de terminaison de l'API. Pages contient les composants principaux pour chaque écran, comme AvancementView.tsx ou UserManagementPage.tsx. Components héberge les composants réutilisables, par exemple les boutons, les formulaires ou les barres de navigation. Routes gère la navigation avec React Router. Types définit les types TypeScript pour les données. Styles contient les feuilles de style. 

Un point important de l'architecture frontend est la gestion des accès selon les rôles. Le menu de navigation (Sidebar.tsx) et les routes de l'application (AppRoutes.tsx) dépendent du rôle de l'utilisateur. Par exemple, un Chef de projet ne voit que les menus "Dashboard", "Avancement" et "Cartographie". Un Administrateur a aussi un menu pour gérer les utilisateurs. Cette logique fait en sorte que chaque utilisateur a une interface adaptée à son travail. Cela réduit les risques d'erreur et améliore la sécurité. 

#### **_b. Le backend : une API REST sécurisée et métier_** 

Le backend, construit avec Django et Django REST Framework (DRF), est le centre de l'application. Il propose une API REST qui sert de point d'entrée unique pour toutes les données. Cette API gère les règles métier, contrôle les droits d'accès et stocke les données dans PostgreSQL. 

L'architecture backend repose sur plusieurs applications Django indépendantes. Cela rend le système modulaire. L'application travaux gère les modèles pour les axes, les segments PK, les marchés et les avancements. L'application users s'occupe des comptes utilisateurs et des groupes de permissions. La configuration générale du projet se trouve dans le dossier TPAPP/TPAPP. 

16 

La sécurité joue un rôle clé dans cette architecture. L'authentification utilise des jetons JWT (JSON Web Token) ou des cookies sécurisés. Chaque requête envoyée à l'API doit contenir un jeton valide. Le serveur vérifie ce jeton avant de donner accès aux données. En plus, des permissions personnalisées (présentes dans TPAPP/travaux/mixins.py ou permissions.py) filtrent les données selon le rôle de l'utilisateur. Par exemple, la règle métier axe.attache_suivi = utilisateur fait en sorte qu'un chef de projet ne peut voir que les marchés et les axes qui lui sont attribués. La configuration CORS (Cross-Origin Resource Sharing) permet aussi au frontend React, hébergé sur un autre domaine, de faire des requêtes à l'API en toute sécurité. 

#### **_c. Le stockage des médias et des fichiers_** 

Les photos et les pièces jointes liées aux avancements des travaux ne sont pas stockées dans la base de données PostgreSQL. Elles sont enregistrées dans un espace de stockage dédié, le dossier media, géré par Django. L'API renvoie ensuite les URL de ces fichiers, que le frontend peut afficher ou télécharger. Cette séparation permet de ne pas alourdir la base de données et de faciliter la gestion des fichiers. 

#### **_d. Synthèse de l'architecture_** 



<!-- Start of picture text -->
Utilisateurs Couche présentation Couche applicative<br>Réles Frontend Backend<br>React19 -TypeScrip- Vi t e HTTPS Django 5 « Django REST Framework PostgreSQL16<br>API REST ORM<br>Interface adaptée au réle Authentification ‘Axes, segments PK<br>Sidebar et routes 2 JWT<br>selon les droits (@jrest-auth-- cookies HttpOnlyallauth) 4 ateiniensMarchés, OS<br>1 Revere Bacs, notifications<br>Chef de_projet Modules §ISON PermissionsSah  par réle“i Reet.  aileat<br>Dashboard -Avancement = smnatafibvape atiachesautl +<br>DRTP CartographieBacs - Archives (Leaflet) 6 : =<br>Gestion des utilisateurs pina wncies ee valid<br>Assistant;  IA longueur: ,<br>Visiteur des segments PK, 5 Dossier media<br>wiigetccreratie! chevauchements, délai consommé ase<br>pidces jointes<br>Navigateurweb modal de marché en retard travaux - users - agents ereee<br>‘Appels & PAPI Signaux Django ananp|i Serviecexteme‘ 1|<br>(dossier api) notifications de retard, archivage | Brevo (e-mails) |<br>ae<br>Scénario : ajout d’un avancement avec photos<br>eiseise dunce- | 2 verRequéte TAPL HTTPS. | 3 Validationdes droits  et contréle 4 EcriturePostgreSQL dans OF Enregistrement.aaa phictos 6 Réponsesiihse JSON<br>Hébergement cPanel : application Python (Passenger) et frontend compilé (public_html) « secrets dans le fichier .env<br><!-- End of picture text -->

**Figure 1.4 : Architecture globale d'ELALANA** 

_Source : Auteur_ 

17 

Le schéma ci-dessus montre l’architecture globale d’ELALANA. Il met en avant les échanges entre les différentes couches : le navigateur de l’utilisateur (frontend React), l’API REST (backend Django), la base de données PostgreSQL et l’espace de stockage des médias. Ce schéma aide à comprendre comment une requête utilisateur, comme l’ajout d’un avancement, est traitée. Elle part du frontend. L’API la valide en appliquant les règles métier et les contrôles d’accès. Ensuite, la requête est enregistrée dans la base de données ou dans l’espace de stockage. 

Cette architecture, faite de modules et sûre, permet à ELALANA de répondre aux demandes du Ministère en termes de fiabilité, de traçabilité et de performance. 

### **I. 2. 4. Réalisation** 

Cette section présente l'organisation concrète du code et les règles métier qui garantissent le bon fonctionnement de l'application. Elle décrit successivement la structure du backend, celle du frontend, les règles de validation des données, et les mécanismes de sécurité mis en place. 

#### **_I. 2. 4. 1. Organisation du backend_** 

Le dépôt est organisé en deux grands ensembles : le backend Django, placé dans le dossier TPAPP, et le frontend React, placé dans le dossier frontend. Le backend comprend le dossier TPAPP/TPAPP, qui porte la configuration générale du projet (settings, URLs, WSGI), et l'application travaux, qui gère les axes, les marchés, les localisations et les avancements. 

Chaque domaine fonctionnel est organisé autour d'un ensemble cohérent de modèles et de vues. Par exemple, le modèle Axe est défini dans TPAPP/travaux/models.py, avec ses champs (désignation, type, description, longueur totale, attache_suivi) et ses relations (clé étrangère vers Localisation, relation un-à-plusieurs vers PK). Les vues API correspondantes sont définies dans TPAPP/travaux/views.py, et les sérialiseurs dans TPAPP/travaux/serializers.py. Cette organisation modulaire facilite l'extension et la maintenance du projet. 

Le dossier media stocke les fichiers et les images liés aux travaux. Les photos et pièces jointes des avancements y sont enregistrées, et l'API renvoie les URL correspondantes au frontend. 

#### **_I. 2. 4. 2. Organisation du frontend_** 

Le dossier src du frontend est organisé par rôle et par domaine fonctionnel. Le dossier api regroupe l'accès aux endpoints (par exemple, travaux.api.ts pour les appels liés aux marchés et aux avancements). Le dossier pages contient les pages de l'application, comme AvancementView.tsx pour le suivi de l'avancement ou CartographieView.tsx pour la cartographie. Le dossier components héberge les composants réutilisables, notamment le Sidebar.tsx (barre de navigation) et le Header.tsx. 

18 

Le dossier routes gère la navigation via AppRoutes.tsx. Le dossier types contient le typage TypeScript, et le dossier styles les styles applicatifs. 

Cette organisation sépare l'accès aux données, l'affichage et la navigation, ce qui facilite la maintenance. Par exemple, le composant Sidebar.tsx filtre les menus en fonction du rôle de l'utilisateur : un chef de projet ne voit que les menus "Dashboard", "Avancement" et "Cartographie", tandis qu'un administrateur a accès à un menu supplémentaire pour la gestion des utilisateurs. 

#### **_I. 2. 4. 3. Règles métier et validation des données_** 

Plusieurs règles garantissent la cohérence des données techniques. Le système calcule automatiquement la longueur de chaque segment à partir de ses PK de début et de fin. Cela évite les erreurs de saisie. Il vérifie aussi les chevauchements entre les segments d'un même axe pour qu'un tronçon ne soit pas décrit deux fois. Ces contrôles donnent une meilleure précision dans le suivi des interventions sur le terrain. 

Une autre règle métier importante concerne la visibilité des données. Le chef de projet ne voit pas tous les marchés du système. Il voit seulement les marchés qui lui sont attribués et le contexte fonctionnel associé, comme l’axe, la route ou le projet. Cette règle est mise en place côté backend, dans TPAPP/travaux/mixins.py, grâce à la logique axe.attache_suivi = user. Cela garantit que le filtrage des données s’applique de façon sécurisée, peu importe le client qui interroge l’API. 

Vous pouvez ajouter d'autres vérifications sur les marchés et les avancements. Par exemple, il est possible de vérifier que la date de fin d'un marché vient après sa date de début, ou que le pourcentage d'avancement se situe entre 0 et 100. Ces règles se trouvent dans les sérialiseurs ou les modèles Django. 

#### **_I. 2. 4. 4. Sécurité et authentification_** 

Des mécanismes de sécurité essentiels à un usage administratif ont été mis en place. Les utilisateurs sont authentifiés par jetons JWT ou par cookies, et l'accès aux fonctionnalités est géré selon les droits de chacun. Les API sont protégées, la configuration CORS limite les origines autorisées à les interroger, et les informations sensibles sont gérées par des variables d'environnement plutôt qu'écrites dans le code. 

La gestion des utilisateurs repose sur les groupes Django et non sur une simple colonne role dans la table utilisateur. Les rôles actifs du système sont limités à admin, chef_de_projet, drtp et visiteur. Cette approche permet une administration fine des droits et une meilleure traçabilité des accès. Un écran d'administration des utilisateurs (UserManagementPage.tsx) permet à 

19 

l'administrateur de gérer les comptes, d'affecter les utilisateurs à des groupes et de définir leurs périmètres d'accès. 

#### **_I. 2. 4. 5. Déploiement de l’application_** 

La mise en production d'ELALANA a eu lieu sur un hébergement mutualisé qui utilise l'interface cPanel. Cet outil de gestion de serveur web est largement utilisé pour les applications PHP et Python. Le déploiement a demandé plusieurs étapes de configuration pour assurer un fonctionnement stable et sûr. 

La première étape a été de préparer l'environnement serveur. Sur cPanel,  l'outil "Setup Python App" a été utilisé pour créer une application Python dédiée à ELALANA. Cela a permis de choisir la version de Python demandée. Un environnement virtuel a été mis en place (virtualenv) séparé. Enfin,  Le point d'entrée de l'application a été indiqué. Il s'agit du fichier passenger_wsgi.py généré par cPanel. 

Ensuite, le code source a été copié du backend sur le serveur. Le gestionnaire de fichiers a été utilisé de cPanel. Les dépendances Python été installées avec pip.  La base de données PostgreSQL a été créée via l'interface cPanel. Les paramètres de connexion ont été configurés dans le fichier settings.py du projet Django. Une attention particulière a été portée pour ne pas exposer les informations sensibles. 

Pour le frontend,  une version de production a été créée optimisée de l'application React en utilisant la commande npm run build. Les fichiers statiques générés (dossier build ou dist) ont été placé dans un dossier accessible par le serveur web, par exemple public_html. La configuration du serveur web, grâce au fichier .htaccess sur cPanel, a permis de rediriger les requêtes vers l'index de l'application React et de servir les fichiers statiques rapidement. 

Enfin, la configuration CORS a été changée pour permettre au domaine de production du frontend de communiquer avec l'API du backend. Les fichiers médias, comme les photos et les pièces jointes, ont été stockés dans un dossier réservé sur le serveur. Les URL associées ont été réglées dans Django. Ce déploiement a rendu ELALANA accessible en ligne, dans un environnement sûr et qui répond aux besoins du Ministère. 

20 

### **I. 2. 5. Tests et validation** 

#### **_I. 2. 5. 1.Démarche de test_** 

La démarche de test s'est faite en plusieurs étapes, avec une approche progressive. Nous avons d'abord fait des tests unitaires sur les modèles et les API. Ensuite, nous avons fait des tests d'intégration pour vérifier la communication entre le frontend et le backend. Enfin, nous avons effectué des tests fonctionnels avec les utilisateurs finaux. Nous avons aussi mené des tests de performance pour trouver et corriger les problèmes de lenteur, surtout lors des opérations d'ajout ou de suppression d'avancements. 

#### **_I. 2. 5. 2.Tests unitaires et tests d’intégration_** 

Les tests unitaires ont couvert les modèles Django et les sérialiseurs. Ils ont permis de vérifier que les règles métier s'appliquent bien, comme le calcul automatique de la longueur d'un segment PK ou la validation des chevauchements entre segments. Par exemple, un test a été écrit pour vérifier qu'un segment dont le PK de fin est plus petit que le PK de début provoque une erreur de validation. 

Les tests d'intégration ont servi à vérifier que le frontend React communiquait bien avec l'API REST. L'interface a envoyé des requêtes pour créer, lire, modifier et supprimer des données (opérations CRUD). Le but était de s'assurer que les données passaient bien, étaient enregistrées et renvoyées correctement, et que le système gérait bien les erreurs. D'autres tests ont permis de vérifier le filtrage des données selon le rôle de l'utilisateur. Par exemple, un test a montré qu'un utilisateur avec le rôle chef_de_projet recevait seulement les marchés liés à son périmètre, grâce à la logique axe.attache_suivi = user. 

#### **_I. 2. 5. 3.Tests fonctionnels et retours utilisateurs_** 

Les tests fonctionnels ont été réalisés en collaboration avec l'encadreur professionnel et les futurs utilisateurs de la DSI. Des séances de démonstration ont permis de présenter l'application et de recueillir des retours. Les utilisateurs ont pu tester les fonctionnalités clés, comme la saisie d'un avancement, la consultation d'un marché, ou la visualisation de la cartographie. Ces échanges ont été très précieux : ils ont permis d'identifier des ajustements ergonomiques (par exemple, la disposition des champs dans un formulaire) et de valider que l'application répondait bien aux attentes du Ministère. 

#### **_I. 2. 5. 4.Tests de performance et optimisation_** 

Des tests de performance ont été faits pour trouver les goulots d'étranglement, surtout lors des opérations sur les avancements comme l'ajout et la suppression. L'étude a montré que recharger toutes les données après chaque opération pouvait ralentir l'interface. Des optimisations ont été mises en 

21 

place. Les appels API inutiles ont été réduits. Les données de référence sont maintenant mises en cache côté frontend. Des requêtes SQL plus efficaces sont utilisées côté backend, par exemple avec prefetch_related pour éviter les problèmes N+1. Ces changements ont permis de réduire fortement le temps de réponse et de rendre l'application plus fluide. 

#### **_I. 2. 5. 5.Environnement de déploiement_** 

L'application a été développée et testée dans un environnement local, avec un serveur de développement Django pour le backend et le serveur Vite pour le frontend. La base de données PostgreSQL a été utilisée pour le stockage. Pour la mise en production, des recommandations ont été formulées : utilisation d'un serveur web comme Gunicorn ou Nginx, configuration des variables d'environnement pour les informations sensibles, et mise en place de sauvegardes régulières de la base de données. 

22 

# **Partie II. RÉSULTATS ET DISCUSSION** 

Cette seconde partie présente l'application ELALANA telle qu'elle a été réalisée, puis en évalue l'apport. Le premier chapitre décrit les résultats fonction par fonction et les bénéfices de l'application. Le second chapitre en propose une discussion critique, avec les limites rencontrées, les perspectives d'évolution et des recommandations. 

## **Chapitre II. 1. PRÉSENTATION DES RÉSULTATS : l'application ELALANA** 

Ce chapitre présente les fonctionnalités réellement développées dans ELALANA, illustrées par des captures d'écran de l'application en production. Il décrit successivement l'interface et la navigation, la gestion des axes routiers et l'import de données, le suivi des marchés et des avancements, les fonctionnalités d'import/export, la cartographie interactive, les notifications automatiques, la gestion des utilisateurs, l'archivage, et enfin une évaluation de l'apport de l'application par rapport à la situation antérieure. 

### **II. 1. 1. Interface et navigation** 

L'application ELALANA se compose de plusieurs modules accessibles via une barre latérale (Sidebar) adaptée au rôle de l'utilisateur. Les modules disponibles sont le Dashboard, l'Avancement, la Cartographie, les Bacs, la Convention Programme, l'Annuaire, les Archives (pour les administrateurs) et la Gestion des utilisateurs (pour les administrateurs). Cette navigation conditionnelle garantit que chaque acteur dispose d'une interface correspondant à ses droits et à son périmètre. 

Le Dashboard fournit une vue synthétique de l'état des travaux avec des indicateurs clés : nombre total de marchés, nombre de marchés en retard, avancement physique moyen, etc. Cette vue 

23 

permet aux décideurs d'avoir une vision globale en un coup d'œil. 



<!-- Start of picture text -->
* lalana o Tableaude bord 4 oee<br>ooo =<br>7 ch ar<br>ToTAL6toaL ° ° 2 ° ° |<br><!-- End of picture text -->

**Figure 2.1 : Interface principale d'ELALANA avec la Sidebar et le Dashboard** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 2.Gestion des axes routiers et import depuis Excel** 

La gestion des axes routiers constitue une fonctionnalité essentielle d'ELALANA. Les axes sont caractérisés par leur désignation (par exemple RNP2, RNS1), leur type (route nationale, régionale, communale, etc.), leur longueur totale et l'utilisateur responsable de leur suivi. 

Une innovation majeure est l'import des axes depuis un fichier Excel officiel du Ministère. Le fichier « Registre routier juin 10 » contient 1 374 lignes de données réparties sur l'ensemble du réseau routier national. Après traitement, l'import a permis de créer 119 axes uniques dans la base de données, correspondant aux routes effectives du registre officiel. Ce traitement a nécessité une phase de nettoyage des données (suppression des doublons, gestion des valeurs manquantes, normalisation des types) et une logique de génération d'un axe par route unique plutôt que par combinaison routerégion. 

24 



<!-- Start of picture text -->
Importeriesarestrovtes %<br>[Chak<br>un ier] Reise router jun 10, Dist Reson.<br>son eget 08a 1A<br>inetd Fc nd Pteee<br><!-- End of picture text -->

**Figure 2.2 : Modal d’import des axes depuis Excel avec fichier sélectionné** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

Pour faciliter la création de marchés, J’ai remplacé la liste déroulante d'axes par un champ de recherche. L'utilisateur peut désormais taper une partie de la désignation (par exemple « RNP ») et voir les résultats filtrés en temps réel. Ce champ s'adapte automatiquement au thème clair/sombre de l'application grâce aux variables CSS du projet. L'import d'axes est une fonctionnalité réservée aux administrateurs et superadministrateurs pour garantir l'intégrité des données de référence. 

### **II. 1. 3. Suivi des marchés et avancements** 

Le suivi des marchés constitue le cœur fonctionnel d'ELALANA. Chaque marché est caractérisé par son numéro unique, l'axe routier concerné, sa description et son résumé, sa catégorie, le responsable institutionnel, le mode de financement (Fonds Routier, Budget d'État, etc.), le montant en Ariary, le tiers et le titulaire de l'entreprise, ainsi que les dates d'ordonnancement et de délai contractuel. Les marchés peuvent être filtrés par axe, par année, par statut ou par responsable. 

#### **_II. 1.3.1 Onglet Détail_** 

L'onglet Détail affiche les informations administratives du marché dans une carte structurée. Le numéro du marché, le titulaire, le montant et les dates sont regroupés en haut pour une lecture rapide. Les ordres de service (OS) sont listés avec leur numéro, leur date et leur description. Les segments PK associés au marché sont affichés sous forme de tableau avec le PK de début, le PK de fin, le district traversé et la longueur calculée automatiquement. Cette longueur est calculée par la propriété longueur_calculée du modèle SegmentPK, qui soustrait le PK de début au PK de fin. Les avancements récents sont également résumés avec leur date et leur pourcentage de progression. 

25 



<!-- Start of picture text -->
+ latana © Gestion des marchés See<br>Teen dort cérmoenascrt rrort _oscsson retour<br>D Cartographic Rehabilitaion Be 600K<br>near<br>_<br><!-- End of picture text -->

**Figure 2.3 Onglet Détail d’un marché avec les informations administratives et les segment PK** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

#### **_II. 1.3.2 Onglet Rapport_** 

L'onglet Rapport montre le compte rendu des relevés d'avancement sous forme de cartes chronologiques, du plus récent au plus ancien. Chaque relevé affiche la date d'avancement, la situation (En cours, Suspendu, Terminé), le détail de la situation, l'observation et les indicateurs de progression sous forme de jauges visuelles. Ces indicateurs sont l'avancement physique (pourcentage de travaux effectivement réalisés), l'avancement financier (pourcentage de budget consommé) et le délai consommé (pourcentage du temps écoulé par rapport au délai contractuel). 

Une nouveauté importante est la façon dont ces jauges changent de couleur selon le respect du délai prévu. La couleur ne dépend pas de seuils fixes. Elle s'appuie sur une comparaison avec l'avancement dans le temps calculé automatiquement. La jauge est verte (#10b981) si la progression suit le temps (avancement physique supérieur ou égal à l'avancement temporel). Elle devient orange (#f59e0b) en cas de retard modéré (progression inférieure à l'avancement temporel mais l'écart reste sous 20 %). Elle passe au rouge (#ef4444) si le retard dépasse 20 % ou si le délai est dépassé de plus de 100 %. Ce système aide les responsables à repérer rapidement les marchés qui demandent une attention particulière. 

26 



<!-- Start of picture text -->
4 dtalane 2 Gestiondes marchés D (Bie<br>aac<br><!-- End of picture text -->

**Figure 2.4 Onglet Rapport avec jauges colorées selon le délai contractuel** _Source : Capture d'écran de l'application ELALANA, 2026_ 

#### **_II. 1.3.3 Onglet Discussion_** 

L'onglet Discussion permet aux acteurs d'un marché (chef de projet, administrateurs, visiteurs) d'échanger des messages et de partager des pièces jointes dans un espace collaboratif. Les messages sont organisés chronologiquement avec l'auteur, la date et l'heure, et le contenu textuel. Chaque message peut inclure une ou plusieurs pièces jointes (images, documents) uploadées via un formulaire multipart. Les fichiers sont stockés dans le dossier media du serveur Django, et l'API retourne leurs URLs au frontend. 

Un problème technique important a été rencontré en production : les images ne s'affichaient pas correctement dans l'onglet Discussion et l'onglet Rapport. Les URLs générées par le backend pointaient vers localhost, ce qui ne fonctionnait pas en production. De plus, la configuration cPanel ne permettait pas d'utiliser les directives .htaccess Alias pour servir les fichiers média. La résolution a nécessité trois modifications. D'abord, le backend a été modifié pour retourner des URLs relatives au lieu d'URLs absolues basées sur localhost. Ensuite, une fonction getMediaUrl() a été ajoutée dans le frontend pour construire les URLs absolues en combinant l'URL relative avec l'URL de base de l'API (API_BASE_URL) selon l'environnement (développement ou production). Enfin, des routes re_path ont été ajoutées dans urls.py pour que Django serve directement les fichiers média et statiques, contournant la limitation cPanel. 

27 



<!-- Start of picture text -->
+ latana © Gestiondes marchés Hoes<br>Telemed bord<br>@ Docent<br>& mx<br>cies Fa<br>Te * x<br><!-- End of picture text -->

**Figure 2.5 Onglet Discussion avec messages et pièces jointes** _Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 4. Import et export en masse des avancements** 

Pour faciliter la saisie des données d'avancement et réduire le travail manuel, ELALANA propose des fonctionnalités d'import et d'export en masse. Les chefs de projet peuvent importer un fichier Excel ou CSV contenant plusieurs avancements pour différents marchés en une seule opération. L'application utilise la bibliothèque openpyxl [2] pour lire les fichiers Excel et pandas pour traiter les données. Le processus d'import valide les données avant insertion : vérification des pourcentages (entre 0 et 100), vérification de l'existence du marché et de l'axe, et contrôle de la cohérence des dates. Si des erreurs sont détectées, l'application affiche un résumé des modifications planifiées et demande confirmation avant l'import effectif. 

L'export est disponible via le Header, qui permet de sélectionner le jeu de données (marchés, avancements, axes) et le format de sortie. L'export Excel génère un fichier structuré avec tous les détails des marchés et avancements, en utilisant la bibliothèque xlsxwriter [3]. L'export PDF produit un rapport formaté prêt à l'impression, avec jsPDF et jsPDF-autotable [4] pour générer les tableaux. Ces fonctionnalités permettent aux chefs de projet de préparer des rapports périodiques sans avoir à ressaisir les données. 

- **Import d’avancement** 

28 



- **Export de modèle** 



<!-- Start of picture text -->
52 Importer Axes c Exporter G@ Importer<br>© csv<br>ry 1<br>ke Excel<br><!-- End of picture text -->

**Figure 2.6 Modal d’import/export en masse des avancements** _Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 5. Cartographie interactive** 

La cartographie permet de visualiser géographiquement les marchés sur une carte interactive du réseau routier malgache. Les axes routiers sont représentés sous forme de lignes colorées selon leur type (nationale en rouge, régionale en orange, communale en bleu). Les marchés sont affichés sous forme de marqueurs (points) positionnés sur les axes selon leur localisation PK. Un code couleur indique l'état du marché : vert pour les marchés en cours, rouge pour ceux en retard (est_en_retard = True), et bleu pour les marchés achevés. Les filtres permettent de cibler les marchés par statut, par axe ou par région. Au clic sur un marché, une infobulle affiche les informations principales : numéro, 

29 

titre, pourcentage d'avancement et responsable. Cette visualisation spatiale aide les décideurs à identifier les zones géographiques qui nécessitent une attention particulière. 



<!-- Start of picture text -->
¢ elalna 2 Cartographie du Réseau Routier& Chantiers oe<br>=<br><<br><!-- End of picture text -->

**Figure 2.7 : Cartographie interactive des marchés et des axes routiers** _Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 6. Notifications automatiques de retard** 

Un système de notifications automatiques a été mis en place pour alerter les responsables quand un marché passe en retard. Le calcul du retard est basé sur la propriété est_en_retard du modèle Avancement, qui compare l'avancement temporel (temps consommé selon le délai contractuel) à l'avancement physique (travaux réellement effectués). La formule est la suivante : si avancement_temporel > avancement_physique, alors le marché est en retard. 

Cette logique est implémentée via un signal Django post_save sur le modèle Avancement. Lorsqu'un avancement est créé ou modifié et que est_en_retard est vrai, le signal crée automatiquement une notification de type marche_en_retard dans la base de données. Les destinataires sont les administrateurs (rôle admin et superadmin) et le chef de projet assigné au marché (déterminé par la relation axe.attache_suivi). Pour éviter de spammer les utilisateurs avec des notifications répétées pour le même marché, le système vérifie si une notification non lue existe déjà pour ce marché et ce type avant d'en créer une nouvelle. 

30 

Sur le frontend, le Header effectue un polling des notifications toutes les cinq secondes via l'endpoint /api/notifications/. Lorsqu'une nouvelle notification de type marche_en_retard est détectée, le Header dispatche un événement custom marche:retard. Le composant MarcheDetailPage écoute cet événement et affiche un modal automatiquement. Ce modal contient une icône d'avertissement rouge (WarningCircle de Phosphor Icons), le titre « Marché en retard », le titre du marché concerné, le message de la notification avec les valeurs d'avancement temporel et physique, un bouton « Fermer » pour ignorer, et un bouton « Voir le marché » qui navigue vers l'onglet Rapport du marché concerné via la fonction buildHash(). Ce système permet une réactivité immédiate face aux retards, sans que les responsables aient à vérifier manuellement chaque marché. 



<!-- Start of picture text -->
© silane ‘ [Centon denmerchis Soom nencenetpyaaeecon [ee]<br>a minions (8 ~~ .. a<br>au,<br><!-- End of picture text -->

**Figure 2.8: Modal quand un marché est en retard** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 7. Gestion des utilisateurs et sécurité** 

L'application gère les utilisateurs via l'interface d'administration Django et une page de gestion des utilisateurs dédiée (UserManagementPage.tsx). Les rôles actifs dans le système sont : admin, superadmin, chef_de_projet, drtp et visiteur. Les droits d'accès sont basés sur deux mécanismes : les groupes Django et l'attribution fonctionnelle. Par exemple, un chef de projet ne voit que les marchés dont l'axe a attache_suivi égal à son identifiant utilisateur. Cette logique est implémentée côté backend dans les mixins de permissions et les viewsets, ce qui garantit que le filtrage s'applique même si un utilisateur tente d'accéder directement aux API. 

L'authentification des utilisateurs utilise une combinaison de cookies sécurisés et d'un jeton access_v3 stocké dans les cookies de session. L'authentification est gérée par dj-rest-auth et 

31 

django-allauth [5], qui fournissent les endpoints de login, logout et d'inscription. La configuration CORS (django-cors-headers) limite les origines autorisées à interroger l'API aux domaines de production (https://elalana.mg, https://dev.elalana.mg, https://back.elalana.mg) et aux domaines de développement. Les informations sensibles (mots de passe, clés API Brevo, jetons secrets) sont gérées via des variables d'environnement dans le fichier .env, qui n'est pas versionné dans le dépôt Git. 



<!-- Start of picture text -->
+ latana © Gestion des utilisateurs Hoes<br>@ Avancement 4 4 °<br>Bec * Utilisateurs existants Touslessttuts ¥  Touslesles<br><!-- End of picture text -->

**Figure 2.9: Gestion des utilisateurs de l’application** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 8. Archives et restauration** 

Pour garantir la traçabilité et éviter la perte de données, ELALANA intègre un système d'archivage automatique. Lorsqu'un objet (Marche, Avancement, OrdreDeService, MediaAvancement) est supprimé, un signal Django pre_delete crée automatiquement une entrée dans le modèle Archive. Les données de l'objet sont sérialisées en JSON et stockées dans le champ donnees de l'Archive. L'Archive enregistre également le modèle d'origine (related_model), l'ID de l'objet (related_id), l'auteur de l'archivage (user), la raison de la suppression (raison) et la date. Les administrateurs peuvent consulter la liste des archives via le menu « Archives » de la Sidebar, qui affiche un tableau avec toutes les entrées archivées. Ils peuvent ensuite cliquer sur le bouton « Restaurer » pour recréer l'objet original à partir des données JSON, en reconstruisant les relations avec les autres objets (par exemple, restaurer un Avancement restaure également ses MediaAvancement associés). Après restauration, l'Archive est marquée comme restaurée mais reste dans la base pour des raisons d'audit. 

32 



<!-- Start of picture text -->
+ latana 2 Archives BB).<br>Cartographic: "<br>rasan<br><!-- End of picture text -->

**Figure 2.10: Interface de restauration et archive** _Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 9. Module de gestion et de surveillance des bacs fluviaux** 

Sur le réseau routier malgache, la continuité territoriale dépend étroitement des franchissements fluviaux. ELALANA intègre un module dédié au suivi du parc des bacs (`BacList.tsx`, modèle `Bac`). Chaque bac est référencé avec son axe routier de rattachement, son point kilométrique (`pk_bac`), la rivière traversée, sa région, ses coordonnées géographiques précises (GPS à 6 décimales), son mode de propulsion (moteur, treuil, perche), sa capacité d'emport (véhicules et passagers), son gestionnaire et son responsable sur site. 

Le système suit l'état opérationnel en temps réel selon une nomenclature officielle (`Operationel`, `En maintenance`, `Fonctionnel avec dégradation`, `Dégradé`, `Hors d'usage`). Cette centralisation permet à la DSI et aux DRTP d'anticiper les ruptures d'approvisionnement et les pannes mécaniques bloquantes, avec indication des besoins de financement d'entretien. 

33 



<!-- Start of picture text -->
+ dlalana o _Bacs de traversée 2 See<br>© Avancement 1 1 ° ° ° 20000000Ar<br>arcs ] Andrnamanattrs ee de Manin a oo] 200000004<br><!-- End of picture text -->

**Figure 2.11: Gestion des bacs fluviaux** _Source : Capture d'écran de l'application ELALANA, 2026_ 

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

34 

2. **Reconnaissance des 23 régions de Madagascar :** Détection automatique d'Analamanga, Atsinanana, Boeny, Diana, etc., avec croisement spatial automatique via les bornes PK des districts. 

3. **Recherche temporelle et exercice budgétaire :** Filtrage précis selon l'année d'ordonnancement (ex: "Marchés commencés en 2026", "Marchés de 2024"). 

4. **Prise en compte des Ordres de Service et Bacs :** Requêtage direct des statuts de traversée (ex: "État des bacs", "Bacs sur la RN 2"). 

Côté interface utilisateur, l'agent se matérialise sous la forme d'un avatar interactif flottant ( **FAB** ), doté d'une cinématique fluide et **entièrement déplaçable par glisser-déposer (drag & drop)** sur l'écran, avec mémorisation de sa position dans le navigateur. Il propose également une vue pleine page (#/agent) pour une lecture approfondie des données avec cartes interactives, jauges d'avancement et accès direct aux fiches marchées. 



<!-- Start of picture text -->
+ dara oo Assistant IA ELALANA bee<br>@ neu .<br>6 Tosted =<br>& Canaprni<br>4. Comntion Programme vnen<br>D Annuaive Ga<br>en, 8<br><!-- End of picture text -->

**Figure 2.12: Interface de l'Assistant IA conversationnel ELALANA** 

_Source : Capture d'écran de l'application ELALANA, 2026_ 

### **II. 1. 11. Évaluation de l’apport de l’application** 

L'implémentation d'ELALANA apporte plusieurs avantages mesurables par rapport à la situation antérieure. Le tableau 2.1 confronte la situation avant et après l'application. 

35 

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

36 

### **II. 2. 1. Apports et validation de l'hypothèse** 

Les résultats montrent qu'une application web dédiée répond aux difficultés identifiées au départ. En regroupant les localisations, les axes, les segments, les marchés et les avancements dans une base unique, ELALANA remédie à la dispersion de l'information et apporte la fiabilité et la traçabilité qui faisaient défaut. Le tableau 2.2 synthétise les forces, les faiblesses, les opportunités et les menaces du projet. 

**Tableau 2.2 : Analyse SWOT d'ELALANA** 

|**Forces**|**Faiblesses**|
|---|---|
|• Architecture modulaire et découplée (Django REST /<br>React TypeScript)<br>• Système multi-agents IA déterministe (NLU sans<br>coût d'API, < 100 ms)<br>• Calcul automatique des délais consommés, retards et<br>impacts des OS<br>• Validation spatiale des segments PK (anti-<br>chevauchement)<br>• Module complet de surveillance des bacs fluviaux<br>• Archivage automatique sécurisé avec restauration en<br>un clic|• Dépendance à la régularité des saisies d'avancement<br>par les équipes terrain<br>• Fonctionnement hors-ligne natif encore en cours de<br>transition PWA<br>• Connectivité Internet intermittente dans certaines<br>directions régionales (DRTP)||
|**Opportunités**|**Menaces**|
|• Évolution en Progressive Web App (PWA) avec<br>cache local IndexedDB<br>• Intégration de couches SIG avancées (fichiers<br>Shapefile officiels / QGIS)<br>• Passerelle SMS multicanale (Twilio / Brevo) pour<br>alertes urgentes<br>• Maintenance prédictive des dégradations via<br>l'historique d'avancement<br>• Interopérabilité avec les systèmes de finances<br>publiques (SIGFP)|• Turn-over des agents régionaux nécessitant des<br>formations régulières<br>• Coupures réseaux ou électriques prolongées en<br>milieu rural isolé|



_Source : Auteur_ 

### **II. 2. 2. Défis rencontrés et limites** 

Plusieurs défis techniques ont marqué le développement. La complexité de l'import Excel a constitué le premier défi : le fichier officiel contenait 1 374 lignes avec des formats variables, et il a fallu nettoyer les données, gérer les valeurs manquantes et créer une logique pour générer un axe par route unique (119 axes) plutôt que par combinaison route-région. La gestion des médias en production a également posé problème : sur cPanel, les directives .htaccess Alias étant bloquées, il a fallu configurer Django pour servir les fichiers média lui-même via re_path et serve, en contournant la limitation. La coloration dynamique des jauges a nécessité d'adapter la logique pour comparer chaque jauge à l'avancement temporel plutôt qu'à un seuil fixe. La détection d'images a demandé l'ajout d'une détection basée sur l'extension côté frontend pour compléter la détection backend. Enfin, pour les 

37 

notifications de retard, le système vérifie si une notification non lue existe déjà avant d'en créer une nouvelle, afin d'éviter de spammer les utilisateurs. 

Un défi majeur a été la différence de comportement entre l'environnement de développement local et l'environnement de production sur cPanel. Plusieurs ajustements ont été nécessaires pour garantir le bon fonctionnement de l'application en ligne. Premièrement, les URLs des fichiers média générées par le backend pointaient vers localhost en local, ce qui ne fonctionnait pas en production. Les sérialiseurs ont été modifiés pour retourner des URLs relatives, puis ajouté une fonction getMediaUrl() dans le frontend pour construire les URLs absolues à partir de l'URL de base de l'API (API_BASE_URL), définie selon l'environnement. Deuxièmement, la configuration des fichiers statiques et média a dû être revue : en local, Django sert ces fichiers automatiquement en mode DEBUG=True, mais en production, cette approche n'est pas valide. Des routes re_path ont été ajoutées dans urls.py pour que Django serve directement les fichiers média et statiques, contournant ainsi la limitation de cPanel sur les directives .htaccess. Troisièmement, les paramètres de connexion à la base de données PostgreSQL ont été externalisés dans des variables d'environnement (fichier .env) pour ne pas exposer les identifiants en production. Enfin, la configuration CORS a été ajustée pour autoriser uniquement les domaines de production, et le jeton d'authentification (access_v3) a été configuré pour être stocké dans des cookies sécurisés, avec les attributs Secure et HttpOnly activés en production. Ces modifications ont permis de garantir que l'application se comporte de manière identique en local et en production, tout en respectant les contraintes de sécurité et de configuration du serveur cPanel. 

### **II. 2. 3. Perspectives et recommandations** 

Plusieurs évolutions majeures sont envisagées pour consolider et étendre la portée de la plateforme ELALANA : 

1. **Extension Progressive Web App (PWA) et synchronisation hors-ligne** : afin de répondre aux contraintes des zones reculées de Madagascar où le réseau 3G/4G est défaillant, une architecture PWA avec stockage local (IndexedDB et Service Workers) permettra aux contrôleurs de saisir leurs fiches de visite et photographies hors-ligne, avec synchronisation bidirectionnelle automatique dès retour de la connexion. 

2. **Système d'Information Géographique (SIG) enrichi** : intégrer directement les fichiers Shapefile des limites administratives malgaches et les couches OpenStreetMap pour 

38 

superposer les données météo, les zones inondables cycloniques et l'état de praticabilité du réseau routier en direct. 

3. **Passerelle SMS multicanale pour alertes d'urgence** : interfacer le système de détection des retards critiques avec un serveur SMS (Brevo, Twilio ou modem GSM local) pour notifier immédiatement les ingénieurs de terrain et directeurs régionaux sans dépendre de leur boîte de messagerie électronique. 

4. **Maintenance prédictive assistée par IA** : exploiter les historiques de dégradation et les séries temporelles d'avancement pour anticiper les chantiers à risque de dérive budgétaire ou temporelle, et suggérer automatiquement des actions correctives. 

Pour le Ministère, plusieurs recommandations stratégiques peuvent être formulées : 

- **Formation continue et conduite du changement** : organiser des ateliers pratiques pour les directeurs régionaux (DRTP) et les chefs de projet afin de fluidifier l'adoption de l'outil et standardiser les saisies. 

- **Désignation d'un référent qualité des données** au sein de la DSI pour auditer mensuellement l'exhaustivité des saisies, la conformité des coordonnées PK et la validation des rapports de réception. 

- **Politique de sauvegarde et pérennité de l'infrastructure** : mettre en place des sauvegardes automatiques externalisées de la base PostgreSQL et du répertoire média, accompagnées d'un plan de reprise d'activité (PRA) formalisé. 

Cette seconde partie a montré que l'application répond aux besoins identifiés, tout en révélant des limites et des évolutions possibles. Ces éléments permettent de dresser le bilan du projet dans la conclusion. 

39 

## **CONCLUSION** 

Ce mémoire portait sur la conception et la réalisation d'ELALANA, une application web de suivi des travaux publics développée au sein du Ministère des Travaux Publics. Partant d'une situation où les informations sur les routes, les tronçons, les marchés et les avancements étaient dispersées entre des documents papier, des fichiers Excel et des échanges informels, nous nous sommes demandé comment une application web pouvait améliorer la fiabilité, la traçabilité et l'efficacité de la gestion des infrastructures routières. 

En mettant en place un système fondé sur Django et React, le projet permet de centraliser les données, d'améliorer la traçabilité des interventions et de faciliter le suivi de l'avancement des infrastructures routières. Il structure les localisations, les 119 axes nationaux et provinciaux, les segments PK sans chevauchement, l'ensemble des marchés routiers et le parc des bacs fluviaux. L'évaluation quantitative et qualitative met en évidence des résultats concrets : 

- **Centralisation intégrale** : 100 % des axes et des marchés sont désormais unifiés dans une source unique de vérité PostgreSQL, éliminant les redondances et les risques de doublons. 

- **Réactivité et précision temporelle** : le calcul dynamique des délais consommés, couplé à l'historique complet des Ordres de Service (OS de commencement, d'arrêt, de reprise et avenants de délai), permet de qualifier instantanément l'état d'un marché (conforme ou en retard) et de déclencher les notifications requises. 

- **Aide à la décision par IA** : le moteur conversationnel multi-agents offre des réponses déterministes en temps réel (temps de réponse moyen inférieur à 100 ms), permettant aux décideurs d'interroger la base en langage naturel (recherche d'axes, budgets régionaux, état du parc des bacs). 

- **Sécurisation et résilience des données** : le module d'archivage automatique protège le patrimoine informationnel public contre toute suppression accidentelle, avec une capacité de restauration instantanée en un clic. 

Cette étude a ses limites, inhérentes à tout système d'information de grande envergure : la nécessité d'une saisie régulière par les équipes décentralisées et la dépendance temporaire à la connectivité réseau en milieu rural. Elle ouvre la voie à des perspectives prometteuses, notamment l'évolution vers une Progressive Web App (PWA) complètement utilisable hors-ligne, le couplage approfondi avec des couches cartographiques SIG avancées et le déploiement d'une passerelle d'alertes SMS multicanale. 

40 

Au-delà de la création logicielle, ce projet démontre le rôle stratégique de la numérisation des processus techniques et administratifs dans l'amélioration de la gouvernance des infrastructures publiques à Madagascar. Sur le plan personnel, ce projet a constitué une expérience hautement formatrice en ingénierie logicielle, modélisation relationnelle rigoureuse et développement de systèmes intelligents au service de l'État. 

41 

## **BIBLIOGRAPHIE** 

- [1] SOMMERVILLE, Ian. _Génie logiciel_ . 10e édition. Montreuil : Pearson France, 2016. 840 p. 

- [2] MARTIN, Robert C. _Clean Architecture: A Craftsman's Guide to Software Structure and Design_ . Boston : Prentice Hall, 2017. 432 p. 

- [3] RÉPUBLIQUE DE MADAGASCAR. _Décret n° 2021-854 fixant les attributions du Ministre des Travaux Publics ainsi que l'organisation générale de son ministère_ . Journal Officiel de la République de Madagascar, Antananarivo, 2021. 

- [4] MINISTÈRE DES TRAVAUX PUBLICS DE MADAGASCAR. _Catalogue et inventaire des infrastructures routières et des ouvrages de franchissement de Madagascar_ . Direction Générale des Ponts et Chaussées, Antananarivo, 2020. 

viii 

## **WEBOGRAPHIE** 

- [1] DJANGO REST FRAMEWORK. Documentation officielle [en ligne]. Disponible sur : <u>https://www.django-rest-framework.org (consulté le 5 novembre 2026).</u> 

- [2] DJANGO SOFTWARE FOUNDATION. Django 5.x documentation [en ligne]. Disponible sur : <u>https://docs.djangoproject.com (consulté le 5 novembre 2026).</u> 

- [3] META OPEN SOURCE. React 19 documentation [en ligne]. Disponible sur : https://react.dev (consulté le 5 novembre 2026). 

- [4] MICROSOFT. TypeScript 5.x documentation [en ligne]. Disponible sur : <u>https://www.typescriptlang.org/docs/ (consulté le 5 novembre 2026).</u> 

- [5] POSTGRESQL GLOBAL DEVELOPMENT GROUP. PostgreSQL 16 documentation [en ligne]. Disponible sur : https://www.postgresql.org/docs/ (consulté le 5 novembre 2026). 

- [6] LEAFLET. Leaflet — an open-source JavaScript library for mobile-friendly interactive maps [en ligne]. Disponible sur : https://leafletjs.com (consulté le 5 novembre 2026). 

ix 

#### **ANNEXES** 

|**ANNEXE 1 :**Spécification des exigences et matrice de conformité (MoSCoW) ....................... xi|
|---|
|**ANNEXE 2 :**Diagrammes UML comportementaux (Séquence et Activité) .............................. xiv|
|**ANNEXE 3 :**Modèle de données relationnel détaillé (Dictionnaire de données) ....................... xxiii|
|**ANNEXE 4 :**Captures d'écran complémentaires de la plateforme ............................................. xxix|
|**ANNEXE 5 :**Guide d'utilisation rapide de l'application ELALANA ....................................... .xxxiii|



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

**_1. Diagramme d’Activité : Cycle de vie du suivi d’un marché et gestion des Ordres de Service (OS)_** 

Structuré en trois couloirs de responsabilités ( _Swimlanes_ : Chef de projet terrain, Plateforme ELALANA, Direction DRTP / DSI), ce diagramme modélise l'intégralité du processus de suivi d'un chantier routier, de la délivrance de l'OS de commencement initial jusqu'aux réceptions provisoire et définitive, en intégrant les suspensions par OS d'arrêt et de reprise, ainsi que les prolongations par avenants. 

xiv 



<!-- Start of picture text -->
Figure A.1 - Création du marché, OS de commencement et relevé d'avancement<br>Chef de Projet / ‘Systeme ELALANA Direction Régionale<br>Contréleur Terrain (Plateforme Web) (DRTP) / DSI<br>Création et configuration du<br>marché routier (Code marché,<br>axe, troncons PK, montant,<br>entreprise)<br>Délivrance de I'Ordre de<br>Service (OS) de Commencement<br>(Fixe la date de démarrage<br>officielle et le délai<br>contractuel)<br>Enregistre le marché et I'OS<br>initial<br>Initialise le calendrier<br>contractuel et la date<br>d'échéance prévisionnelle<br>Active la surveillance du<br>marché sur la Cartographie<br>Retour(travaux : figureen cours) A.5 et le Dashboard<br>Visite d'inspection sur le<br>chantier routier<br>Constat contradictoire des<br>travaux réalisés (Métrés,<br>couches de chaussée,<br>ouvrages d'art)<br>Connexion a ELALANA et nny<br>saisie du Relevé H Suite : figure A.2 H<br>d'Avancement (% physique, %  _ (contrdle automatique par H<br>financier, observations, H ELALANA) H<br>photos<br>du site) npn<br><!-- End of picture text -->

xv 



<!-- Start of picture text -->
Figure A.2 - Contréle automatique et détection du retard<br>Chef de Projet * Direction<br>/Contréleur Siatete a vies (Plateforme Régionale<br>Terrain (DRTP) / DSI<br>(IEE,<br>| DepuislafigureA.t |<br>' (relevé saisi) !<br>\ ,<br>Sores bornesVérifiePK laet cohérencedes pourcentagesdes<br>Calcule le Délai Consommeé (%)<br>en intégrant les OS actifs<br>Compare Avancement Physique<br>(%) vs Délai Consommeé (%)<br>Ecart entre<br>Physique et<br>Physique >= Temporel Temporel ? Physiqueretard détecté< Tempore! :<br>Affecte le statut « Affecte le statut «<br>CONFORME » RETARD »<br>Affiche la jauge en Affiche la jauge en<br>VERT sur le Dashboard ROUGE avec indicateur<br>d'alerte<br>ey pao<br>1 Suite : figure A.5 (test ! f ‘<br>liH d'avancement)f t1 weeGénére une |i Suite:figurei |t<br>Meee eee eel Notification d'Alerte 1 A.3 (traitement |<br>Retard automatique ; du retard) b<br>: /<br><!-- End of picture text -->

xvi 



<!-- Start of picture text -->
Figure A.3 - Alerte de retard et décision d'arbitrage<br>‘Systéme ELALANA re<br>(Plateforme Web) Direction Régionale (DRTP) / DSI<br>paras<br>| socanes,<br>H Depuista figure A.2(alerte |<br>4 de retard) !t<br>Consulte I'alerte de retard sur la<br>plateforme<br>Analyse les causes (intempéries cycloniques,<br>aléas géotechniques, défaillance entreprise)<br>Retard<br>Décision injustifié<br>d'arbitrage Gia venant<br>arbitrage ? accordé ?<br>Suspension légitime Prorogation<br>du chantier de délai<br>Emet un Ordre de Service Enregistre un Avenant de<br>(OS) d'Arrét des travaux Délai / Budget<br>es<br>H Suite : figure A.4 !<br>! (suspension et reprise '<br>H des travaux) i<br>rere<br>i<br>H<br>Actualise le délai global H<br>effectif et le montant ;<br>révisé |<br>| Retour de la figure A.4<br>irene| (reprise des travaux) Emet“  un ordre de rappel<br>i ou applique les<br>| pénalités contractuelles<br>i<br>i<br>i<br>i<br>i<br>i<br>(Faonennasaeeh bec,<br>H Suite : figure A.5 (test '<br>' d'avancement) '<br><!-- End of picture text -->

xvii 



<!-- Start of picture text -->
Figure A.4 - Suspension et reprise des travaux<br>ee ge HsOss Systéme ELALANA Direction Régionale<br>ontroteur (Plateforme Web) (DRTP) / DSI<br>Terrain<br>' Depuis la figure A.3 (OS H<br>' d'Arrét émis) H<br>\ i<br>Passe le statut du marché a «<br>SUSPENDU »<br>Géle le décompte des jours<br>consommés<br>Attente de la levée<br>des contraintes<br>terrain<br>Emet un Ordre de Service (OS)<br>de Reprise des travaux<br>Réactive le décompte du<br>calendrier<br>Recalcule la date de fin<br>prévisionnelle au prorata de<br>Varrét<br>formas merecnnnsccony<br>| Retour: figure A.3 (point de |<br>t fusion) H<br>i }<br><!-- End of picture text -->

xviii 



<!-- Start of picture text -->
Figure A.5 - Test d'avancement, réception provisoire et levée des réserves<br>Chef de Projet / Systeme ELALANA Direction Régionale<br>Contréleur Terrain (Plateforme Web) (DRTP) / DSI<br>H Depuis les figures A.2 H<br>}  (CONFORME) et A.3 (pointde |<br>H fusion) H<br>Travaux joe eee sseeesessssssd<br>physiqueAvancement< 100% ? pours {Hi Retour:d'inspection)cia figureaa  {H|<br>Travaux terminés (100%)<br>Organisation de la visite de<br>Réception Provisoire<br>Inspection des ouvrages réalisés<br>avec l'entreprise et la DRTP<br>Non -<br>Travaux<br>conformes<br>Présence de<br>malfacons ou<br>Oui - Réserves émises<br>Rédaction du procés-verbal<br>avec réserves<br>Supervision de la levée des<br>réserves par l'entreprise<br>Validation de Ia levée des<br>réserves<br>H Suite : figure A.6 (réception i<br>H définitive et cloture) H<br><!-- End of picture text -->

xix 



<!-- Start of picture text -->
Figure A.6 - Réception définitive et cl6ture du marché<br>Systéme ELALANA (Plateforme Direction Régionale (DRTP) /<br>Web) DsI<br>(TUTE<br>' Depuis la figure A.5wy(travaux H<br>HH conformes) '<br>Prononciation de la Réception<br>Définitive des travaux<br>Passe le marché au statut « ACHEVE »<br>Génére le rapport de cléture<br>récapitulatif (PDF / Excel)<br>Sauvegarde I'historique complet dans<br>le module des Archives<br><!-- End of picture text -->

#### **_2. Diagramme de Séquence : Saisie d'un avancement et calcul dynamique du retard_** 

Ce diagramme détaille la chronologie des interactions entre le Chef de projet, le Frontend (React 19), la couche d'authentification sécurisée, l'API REST Django, le moteur de calcul temporel prenant en compte les Ordres de Service (OS) et le module de notifications automatiques d'alerte. 

xx 



<!-- Start of picture text -->
Figure B.1 - Séquence : accés au marché et formulaire d'avancement<br>Chef de Projet Interface Web Middleware Auth API REST Django Base de Données<br>(Terrain / DRTP)<br>(React 19/ Vite) (WT & Cookies) (AvancementViewSet) (PostgreSQL 16)<br>: 1. Accés au Marché et Formulaire d'Avancement :<br>11 Accéde a la fiche du marché (ID: 42) ' ' '<br>——, ' ' '<br>' | 2 Requéte de consultation d'un marché (authentifiée) '<br>' Oo '*=8 1 '<br>; ' ! 3 Valide jeton access_v3 & droits RBAC H<br>' ' ——__—_—_——_>: '<br>: : | 4 SELECT marché, derniers avancements, OS |<br>' ' ' ——<br>' ' ' 5 Données du marché et historique des OS |<br>: : ' ---------------5,<br>' ' | 6 Données JSON sérialisées \<br>''|<br>'| 7 Réponse : données du marché ' '<br>' '—----------—---4 1 '<br>| 8 Affichage fiche marché (Onglet Détail & Jauges) H H<br>|'<br>:| Suite : figure B.2 (saisie du relevé d'avancement) | :<br><!-- End of picture text -->



<!-- Start of picture text -->
Figure B.2 - Séquence: saisie du relevé d'avancement et envoi des médias<br>Chef de Projet Interface Web Middleware Auth API REST Django<br>(Terrain / DRTP) (React 19 / Vite) (WT & Cookies) (AvancementViewSet)<br>n 2. Saisie du Relevé d'Avancement et Envoi des Médias n<br>' 9 Ouvre la modale « Nouvel Avancement » ' 1<br>| (Saisit % physique, % financier, observations, photos) ' '<br>' 40 Clique sur « Enregistrer I'avarjcement » ' '<br>H | 11. Envoi du relevé d'avancement avec piéces jointes H<br>' ' | 12 Transmet requéte authentifiée<br>' ' FER<br>: : 13 Valide les ¢hamps requis :<br>' ' (0 <= % <='100, date_releve <= aujourd'hui) |<br>| at) ' [Validation échouée] ' ' H<br>' | 14 400 Bad Request (erreurs de validation) '<br>' Qa nnn nnnpng<br>| 15. Affiche messages d’erreur sur les champs ' '<br>\@----------------------4 ' '<br>[Validation réussie] ' ' '<br>H Suite : figure B.3 (calcul dynamique du délai consommé) H<br><!-- End of picture text -->

xxi 



<!-- Start of picture text -->
Figure B.3 - Séquence: calcul dynamique du délai consommé et détection du retard<br>API REST Django Service Métier Base de Données Systéme Notifications<br>(AvancementViewSet) (Calculateur Situation) (PostgreSQL 16) (Alertes Retard)<br>+ 3. Calcul Dynamique du Délai Consommeé et Détection du Retard 1<br>| 16 calculer_situation(marche, date_releve, pct_physique) H H<br>' | 17 Récupére I'0S de commencerhent et les OS d'arrét /reprise |<br>' | 18 Historique des Ordres de Service H<br>1 #---------------------5 fl<br>' H 19 Calcule le délai contractuel effectif : \<br>! 1 (Délai initial + Avenants - Jours de suspension validés) '<br>' ' 20 Calcule le délai consomme (%) : 1<br>' \ ((Date relevé - Date début réelle) / Délai effectif) * 100 |<br>H H 21 Compare Avancement Physique vs DélaiConsommé<br>| at) ' [Physique < Délai Consommé (Ecart > Seuil Tolérance)] : '<br>1 1 22. Définit Statut = « RETARD » '<br>H H Couleur Jauge = ROUGE H<br>! 23. Statut RETARD + Détails métriques ' 1<br>\¢-------------------——4 ' '<br>| 24 declencher_alerte_retard(marche, ecart) H '<br>' ! 25. Vérifie existence notification non lue pour ce marché |<br>' ' <i<br>' ' | 26 Aucune notification active |<br>; ; ng!<br>: : 27 INSERT NotificationRetard(marche, destinataires, date) |<br>: ! | 28 Enregistré 1<br>: ; a-——---------—!<br>[Physique > Délai Consommé] ' ' 1<br>' ' 29. Définit Statut = « CONFORME » '<br>: | Couleur Jauge = VERT! '<br>! 30. Statut CONFORME + Détails métriques ' 1<br>\@------------------=--5 ' '<br>' Suite : figure B.4 (persistance des données et des médias) '<br><!-- End of picture text -->

xxii 



<!-- Start of picture text -->
Figure B.4 - Séquence : persistance des données et des médias<br>Chef de Projet Interface Web Middleware Auth API REST Django Base de Données<br>(Terrain / DRTP) (React 19 / Vite) UWT & Cookies) (AvancementViewSet) (PostgreSQL 16)<br>4. Persistance des Données et Médias<br>i H 31. INSERT INTO Avancement (% physique, % financier, date, statut) |<br>''i<br>'' ' ' 32. 1D nouvel avancement (id: 128)<br>H H H oo<br>| opt) | [Photos jointes présentes) : : :<br>H |33_ INSERT INTO MediaAvancement (avancement_id, fichier, geolocalisation) |<br>'''<br>:: : | 34 Médias enregistrés |<br>' ' ' \q----------------4<br>H H | 35 Confirmation : avancement enregistré |<br>''|<br>H| 36 201 Created ‘ H ‘<br>i ey i '<br>' ' 37 Met a jour dynamiquement les jauges, ' '<br>H ' le graphe d'évolution et I'étiquette de situation '<br>| 38 Affiche confirmation\avec badge d'état actualisé H H<br>enna nanan anna ' ' '<br><!-- End of picture text -->

**ANNEXE 3 : Modèle de données relationnel détaillé (Dictionnaire de données)** 

Le dictionnaire ci-dessous récapitule les principales tables PostgreSQL mises en œuvre dans le système ELALANA avec leurs types de données, leurs contraintes et leur rôle métier. 

xxiii 



<!-- Start of picture text -->
Figure A3.1: Modéle Conceptuel de Données (MCD) du systéme ELALANA<br>UTILISATEUR<br>nom.bac<br>id_utiisateurnom on vane us Franchir id.bacpkbac<br>prenom oa | nom | riviere<br>nom_utlisateur classification etat_bec<br>role ongueur totale propusion<br>rt<br>i lon portance.tonnes<br>u<br>code marche ios<br>id_pk objet 0 numero_os<br>Pkdebut montantte Enews Ta | treo<br>pk Sin bailleur date notification<br>longueur entreprise date_offet<br>date debut_prevue impact jours<br>W date_fin_prevue<br>on.<br>Faire<br>Tobjet de<br>1<br>utr id.avancement MEDIA_AVANCEMENT<br>id_district date_rdeve 0,1 id_media<br>id.distictvom atct pourcentage_physique Inustrer ha | tietier<br>region pourcentage financier latitude<br>statut situation longitude<br>observation<br><!-- End of picture text -->

## **ANNEXE 4 : Captures d'écran complémentaires de la plateforme** 

Afin d'éviter toute redondance avec les figures déjà intégrées et commentées dans le corps du mémoire (Dashboard à la Figure 2.1, Import Excel à la Figure 2.2, Fiche marché et ses trois onglets aux Figures 2.3, 2.4 et 2.5, Import/Export en masse à la Figure 2.6, Cartographie interactive à la Figure 2.7, Notification de retard à la Figure 2.8, Gestion des utilisateurs à la Figure 2.9, Restauration des archives à la Figure 2.10 et Assistant IA conversationnel à la Figure 2.11), cette annexe documente les interfaces complémentaires essentielles au fonctionnement global de la plateforme. 

**_1. Écran C.1 — Page d'authentification et de connexion sécurisée (Login.tsx)_** 

xxiv 

Présente la mire de connexion sécurisée aux couleurs institutionnelles du Ministère des Travaux Publics. Cette interface assure la collecte des identifiants, le contrôle de validité des champs, la gestion du cookie d'authentification sécurisé HttpOnly (access_v3) avec attributs SameSite stricts, ainsi que la redirection automatique vers le tableau de bord selon les privilèges du rôle RBAC 

attribué. 



**_2. Écran C.2 — Page de récupération de mot de passe (ForgotPassword.tsx)_** 

Interface épurée permettant à un agent du Ministère d'initier une procédure de réinitialisation sécurisée de ses accès en cas d'oubli, avec contrôle de conformité du courriel institutionnel et journalisation de la requête auprès de la DSI. 

xxv 



<!-- Start of picture text -->
Seon<br>Motde passe oublié<br>Entrezvotre adresse email enregistrée. Un codea6 chiffres,<br>(e )<br>eVwee“rtJ<br>oo<br><!-- End of picture text -->



<!-- Start of picture text -->
#oe<br>Verification du code<br>OCT a<br>Codecs<br>|<br>“Annuler et retournerala connexion<br><!-- End of picture text -->



<!-- Start of picture text -->
= rt (& ill ee<br>Nowra message f 8.6 8) 88 id uo<br>a ae Code de rinitiaisationde mot de passe -e-Lalana seksi a |e<br>fe© EnenenteMemoe eye. breed om too:<br>tena noe z<br>Dosen<br>0 fete :<br>ates + sero Ty.<br>Boeouo<br>ee4 omeee — 4<br><!-- End of picture text -->

**_3. Écran C.3 — Page de profil utilisateur et paramètres du compte (ProfilePage.tsx)_** 

Espace dédié à l'agent connecté affichant sa fiche d'identité (nom, prénom, nom d'utilisateur, adresse courriel professionnelle), son badge de rôle applicatif (Administrateur, DRTP, Chef de 

xxvi 

projet, Visiteur), le périmètre territorial de ses responsabilités (axes routiers et marchés sous suivi direct), ainsi que le formulaire sécurisé de modification de son mot de passe avec validation de complexité. 



<!-- Start of picture text -->
Tsiky Ifaliana ¢ @<br>ae Adresse e-mail<br>D vijtaiane<br><!-- End of picture text -->

**_5. Écran C.4 — Modale de saisie d'un nouveau relevé d'avancement (AvancementModal.tsx)_** 

Interface de saisie contradictoire de chantier permettant au chef de projet d'enregistrer la date exacte de l'inspection de terrain, les taux d'avancement physique et financier constatés (de 0 à 100 %), les observations techniques qualitatives, et de téléverser des photographies justificatives avec coordonnées GPS géoréférencées. 



<!-- Start of picture text -->
* elalana « Gestion des marchés oe e<br>@ Tablesu<br>de bord —— Permee amare “onesie<br><!-- End of picture text -->

xxvii 

#### **_6. Écran A.5 — Module de gestion des Conventions Programmes_** 

#### **_(ConventionProgrammeList.tsx)_** 

Tableau de bord de suivi financier et stratégique consignant les enveloppes budgétaires allouées par les partenaires techniques et financiers (Fonds d'Entretien Routier - FER, Banque Mondiale, Union Européenne, Budget Général de l'État), avec suivi de l'engagement pluriannuel et répartition par catégorie de réseau routier. 



<!-- Start of picture text -->
+ alatana © Conventions programme BB) (e<br>© mracement 30000000 Ar 30000000 Ar 15.00km 0.00 km 15.00km 1<br><!-- End of picture text -->

**_7. Écran A.6 — Annuaire professionnel du secteur des Travaux Publics (AnnuaireList.tsx)_** 

Répertoire centralisé recensant l'ensemble des acteurs intervenant sur les infrastructures nationales : entreprises adjudicataires de BTP, bureaux d'études techniques, missions de contrôle et référents des directions régionales (DRTP), avec filtrage rapide par nom, région, spécialité et coordonnées de contact direct (téléphone, WhatsApp). 

## **ANNEXE 5 : Guide d'utilisation rapide de l'application ELALANA** 

#### **1. Se connecter à l'application** 

L'accès à ELALANA est sécurisé. Chaque utilisateur dispose d'un identifiant et d'un mot de passe fournis par l'administrateur de la DSI. 

1. Ouvrez votre navigateur web et accédez à l'adresse de l'application. 

xxviii 

2. Saisissez votre **identifiant** (ou adresse e-mail) et votre **mot de passe** . 

3. Cliquez sur le bouton **« Se connecter »** . 

4. Vous êtes automatiquement redirigé vers votre tableau de bord personnalisé, selon votre rôle (Administrateur, Chef de projet, DRTP ou Visiteur). 

#### **2. Consulter le tableau de bord** 

Le tableau de bord offre une vue synthétique de l'état des travaux. Il affiche les indicateurs clés en temps réel. 

- **Budget engagé** : montant total des marchés en cours. 

- **Avancement physique moyen** : pourcentage global d'avancement des chantiers. 

- **Marchés en retard** : nombre de marchés dont l'avancement physique est inférieur à l'avancement temporel. 

- **Répartition par source de financement** : tableau récapitulatif des marchés par bailleur (FR, RPI, etc.). 

#### **3. Créer un marché (pour les Administrateurs et DRTP)** 

La création d'un marché se fait en quelques étapes. 

1. Dans le menu latéral, cliquez sur **« Avancement »** ou **« Gestion des marchés »** . 

2. Cliquez sur le bouton **« Nouveau marché »** . 

3. Remplissez les champs obligatoires : numéro du marché, axe concerné, titulaire, montant, dates d'ordonnancement et délai contractuel. 

4. Cliquez sur **« Enregistrer »** . Le marché apparaît immédiatement dans la liste. 

#### **4. Saisir un avancement (pour les Chefs de projet)** 

C'est l'action la plus courante. Elle permet de mettre à jour l'état d'un chantier. 

1. Accédez à la fiche du marché concerné en cliquant sur son numéro. 

2. Cliquez sur l'onglet **« Rapport »** . 

3. Cliquez sur **« Nouveau relevé d'avancement »** . 

xxix 

4. Saisissez : 

   - La **date** de l'inspection. 

   - Le **pourcentage d'avancement physique** (0 à 100%). 

   - Le **pourcentage d'avancement financier** . 

   - Une **observation** (facultatif). 

   - Ajoutez des **photos de chantier** (facultatif, avec coordonnées GPS). 

5. Cliquez sur **« Valider »** . Les jauges se mettent à jour automatiquement et les couleurs changent si le marché est en retard. 

#### **5. Consulter une alerte de retard** 

Lorsqu'un marché passe en retard (avancement physique inférieur à l'avancement temporel), une notification est automatiquement créée. 

1. Une fenêtre modale apparaît automatiquement avec un **avertissement rouge** . 

2. Elle indique le **titre du marché** , les valeurs d' **avancement temporel** et **physique** . 

3. Cliquez sur **« Voir le marché »** pour accéder directement à l'onglet Rapport du marché concerné et analyser la situation. 

#### **6. Utiliser l'assistant IA** 

L'assistant conversationnel permet d'interroger la base de données en langage naturel. 

1. Cliquez sur l'avatar flottant en bas à droite de l'écran. 

2. Posez votre question en français (par exemple : _« Quels sont les marchés en retard sur la RN7 ? »_ ou _« Quel est l'état des bacs sur la RN2 ? »_ ). 

3. L'assistant répond instantanément avec les données extraites de la base. 

#### **7. Consulter la cartographie** 

La cartographie permet de visualiser géographiquement les marchés sur le réseau routier. 

1. Dans le menu latéral, cliquez sur **« Cartographie »** . 

xxx 

2. Utilisez les filtres pour cibler les marchés par **statut** , **axe** ou **région** . 

3. Cliquez sur un marqueur pour afficher les informations principales du marché (numéro, titre, avancement, responsable). 

#### **8. Gérer les bacs fluviaux** 

Le module des bacs permet de suivre l'état du parc de traversées fluviales. 

1. Dans le menu latéral, cliquez sur **« Bac »** . 

2. Consultez la liste des bacs avec leur localisation (axe, PK, rivière), leur état (opérationnel, en maintenance, hors d'usage) et leur portance. 

3. Cliquez sur un bac pour accéder à sa fiche détaillée. 

xxxi 

## **TABLE DES MATIÈRES** 

|REMERCIEMENTS ............................................................................................................................. i|
|---|
|SOMMAIRE ........................................................................................................................................ ii|
|GLOSSAIRE ....................................................................................................................................... iii|
|**A**.................................................................................................................................................. iii|
|**B**.................................................................................................................................................. iii|
|**C**.................................................................................................................................................. iii|
|**D**.................................................................................................................................................. iii|
|**F**.................................................................................................................................................. iv|
|**J**................................................................................................................................................... iv|
|**M**................................................................................................................................................. iv|
|**N**.................................................................................................................................................. iv|
|**O**.................................................................................................................................................. iv|
|**P**.................................................................................................................................................. iv|
|**R**................................................................................................................................................... v|
|**S**................................................................................................................................................... v|
|**T**................................................................................................................................................... v|
|**V**................................................................................................................................................... v|
|LISTE DES FIGURES........................................................................................................................ vi|
|LISTE DES TABLEAUX .................................................................................................................. vii|
|LISTE DES ACRONYMES ............................................................................................................. viii|
|INTRODUCTION ............................................................................................................................... 1|
|Partie I. MATÉRIELS ET MÉTHODES ............................................................................................. 3|
|Chapitre I. 1. MATÉRIELS : cadre de l'étude, fondements théoriques et technologies .................. 3|
|I. 1. 1. Cadre de l'étude : présentation de la structure d'accueil ................................................... 3|
|I. 1. 1. 1.     Le Ministère des Travaux Publics ........................................................................ 3|



xxxii 

|a. Historique et missions du Ministère : ................................................................................... 3|
|---|
|b. Organisation et structures : .................................................................................................. 4|
|c. Le service d’accueil et le cadre de la mission : .................................................................... 4|
|I. 1. 1. 2. Déroulement du stage ............................................................................................... 5|
|I. 1. 2. Cadre théorique ................................................................................................................. 6|
|I. 1. 2. 1. Le suivi des travaux routiers : vocabulaire et logique de gestion ............................. 6|
|I. 1. 2. 2. La digitalisation comme levier de modernisation administrative ............................. 7|
|I. 1. 2. 3. Les applications web et l'architecture client-serveur ................................................ 7|
|I. 1. 3. Les technologies utilisées ................................................................................................. 8|
|I. 1. 3. 1. Le backend : Python, Django et PostgreSQL ........................................................... 8|
|I. 1. 3. 2. Le frontend : React, TypeScript et Vite .................................................................... 8|
|I. 1. 3. 3. Synthèse des choix techniques .................................................................................. 9|
|Chapitre I. 2. MÉTHODES : conception et réalisation de l'application .......................................... 9|
|I. 2. 1. Analyse de l'existant et des besoins .................................................................................. 9|
|I. 2. 1. 1. Analyse de l'existant ............................................................................................... 10|
|I. 2. 1. 2. Acteurs et besoins ................................................................................................... 10|
|I. 2. 2. Démarche de développement .......................................................................................... 11|
|I. 2. 3. Conception ...................................................................................................................... 12|
|I. 2. 3. 1. Modélisation des données ....................................................................................... 12|
|I. 2. 3. 2. Architecture de l'application ................................................................................... 16|
|a. Le frontend : une interface réactive et adaptée aux rôles ................................................... 16|
|b. Le backend : une API REST sécurisée et métier ............................................................... 16|
|c. Le stockage des médias et des fichiers ............................................................................... 17|
|d. Synthèse de l'architecture ................................................................................................... 17|
|I. 2. 4. Réalisation ...................................................................................................................... 18|
|I. 2. 4. 1. Organisation du backend ........................................................................................ 18|
|I. 2. 4. 2. Organisation du frontend ........................................................................................ 18|



xxxiii 

|I. 2. 4. 3. Règles métier et validation des données ................................................................. 19|
|---|
|I. 2. 4. 4. Sécurité et authentification ..................................................................................... 19|
|I. 2. 4. 5. Déploiement de l’application .................................................................................. 20|
|I. 2. 5. Tests et validation ........................................................................................................... 21|
|I. 2. 5. 1.Démarche de test...................................................................................................... 21|
|I. 2. 5. 2.Tests unitaires et tests d’intégration ........................................................................ 21|
|I. 2. 5. 3.Tests fonctionnels et retours utilisateurs .................................................................. 21|
|I. 2. 5. 4.Tests de performance et optimisation ...................................................................... 21|
|I. 2. 5. 5.Environnement de déploiement ............................................................................... 22|
|Partie II. RÉSULTATS ET DISCUSSION........................................................................................ 23|
|Chapitre II. 1. PRÉSENTATION DES RÉSULTATS : l'application ELALANA ........................ 23|
|II. 1. 1. Interface et navigation ................................................................................................... 23|
|II. 1. 2.Gestion des axes routiers et import depuis Excel ........................................................... 24|
|II. 1. 3. Suivi des marchés et avancements ................................................................................ 25|
|II. 1.3.1 Onglet Détail ............................................................................................................ 25|
|II. 1.3.2 Onglet Rapport ......................................................................................................... 26|
|II. 1.3.3 Onglet Discussion..................................................................................................... 27|
|II. 1. 4. Import et export en masse des avancements ................................................................. 28|
|II. 1. 5. Cartographie interactive ................................................................................................ 29|
|II. 1. 6. Notifications automatiques de retard ............................................................................. 30|
|II. 1. 7. Gestion des utilisateurs et sécurité ................................................................................ 31|
|II. 1. 8. Archives et restauration ................................................................................................. 32|
|II. 1. 9. Module de gestion et de surveillance des bacs fluviaux ............................................... 33|
|II. 1. 10. Assistant IA et système multi-agents conversationnel ................................................ 34|
|II. 1. 11. Évaluation de l’apport de l’application ....................................................................... 35|
|Chapitre II. 2. DISCUSSION : apports, limites et perspectives .................................................... 36|
|II. 2. 1. Apports et validation de l'hypothèse ............................................................................. 37|



xxxiv 

|II. 2. 2. Défis rencontrés et limites ............................................................................................. 37|
|---|
|II. 2. 3. Perspectives et recommandations .................................................................................. 38|
|CONCLUSION .................................................................................................................................. 40|
|BIBLIOGRAPHIE ............................................................................................................................ viii|
|WEBOGRAPHIE................................................................................................................................ ix|
|ANNEXE 1 : Spécification des exigences et matrice de conformité (MoSCoW) ...................... xi|
|ANNEXE 2 : Diagrammes UML comportementaux (Séquence et Activité) ........................... xiv|
|1. Diagramme d’Activité : Cycle de vie du suivi d’un marché et gestion des Ordres de|
|Service (OS) .......................................................................................................................... xiv|
|2. Diagramme de Séquence : Saisie d'un avancement et calcul dynamique du retard ........... xx|
|ANNEXE 3 : Modèle de données relationnel détaillé (Dictionnaire de données).................. xxiii|
|ANNEXE 4 : Captures d'écran complémentaires de la plateforme ........................................ xxiv|
|1. Écran C.1 — Page d'authentification et de connexion sécurisée (Login.tsx) ................. xxiv|
|2. Écran C.2 — Page de récupération de mot de passe (ForgotPassword.tsx) .................... xxv|
|3. Écran C.3 — Page de profil utilisateur et paramètres du compte (ProfilePage.tsx) ....... xxvi|
|5. Écran C.4 — Modale de saisie d'un nouveau relevé d'avancement|
|(AvancementModal.tsx) ..................................................................................................... xxvii|
|6. Écran A.5 — Module de gestion des Conventions Programmes|
|(ConventionProgrammeList.tsx) ....................................................................................... xxviii|
|7. Écran A.6 — Annuaire professionnel du secteur des Travaux Publics (AnnuaireList.tsx)<br>........................................................................................................................................... xxviii|
|ANNEXE 5 : Guide d'utilisation rapide de l'application ELALANA .................................. xxviii|
|TABLE DES MATIÈRES ............................................................................................................. xxxii|



xxxv 



#### **ANDRIATAHIANA Nomeny Avo Tsiky Ifaliana** 

Lot III D 41 Antaniavo Antohomadinika 

**Thème :** CONCEPTION ET RÉALISATION D'UNE APPLICATION WEB DE SUIVI DES TRAVAUX PUBLICS AU MINISTÈRE DES TRAVAUX PUBLICS 

## **RÉSUMÉ** 

Ce mémoire présente la conception et la réalisation d'ELALANA, une application web de suivi des travaux publics routiers et des ouvrages de franchissement, développée dans le cadre d'un stage de fin d'études au Ministère des Travaux Publics de Madagascar. Avant ce projet, les données relatives aux axes routiers, aux tronçons, aux marchés et aux avancements étaient dispersées entre des documents papier, des fichiers Excel et des échanges informels, ce qui nuisait à la fiabilité et à la traçabilité des informations. La problématique centrale porte sur la manière dont une plateforme centralisée peut améliorer le pilotage des chantiers à l'échelle nationale. Conformément à la démarche IMRED, ce travail présente le cadre institutionnel, les technologies retenues (Django, React, PostgreSQL) et la démarche de développement agile. L'application intègre un modèle métier robuste avec validation spatiale des PK, la gestion des Ordres de Service (OS), ainsi qu'un module de surveillance des bacs fluviaux. Elle se distingue également par un système multi-agents conversationnel capable de répondre en langage naturel en moins de 100 ms, et par un archivage automatique sécurisant les données. Les résultats mettent en évidence les apports opérationnels d'ELALANA et ouvrent des perspectives telles que le passage à une Progressive Web App (PWA) et l'intégration de couches SIG avancées. 

**Mots clés :** ELALANA, Suivi des travaux publics, Infrastructures routières, Bacs fluviaux, Système Multi-Agents, Django, React, PostgreSQL. 

