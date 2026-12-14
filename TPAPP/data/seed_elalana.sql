-- ============================================================================
-- Script SQL d'insertion de données métier de démonstration — ELALANA
-- SGBD cible : PostgreSQL (encodage UTF-8)
--
-- Ce script NE TOUCHE PAS aux utilisateurs, groupes, localisations, axes,
-- notifications, discussions, archives, agents IA ni au module APITP.
-- Il insère uniquement :
--   1. Marchés (travaux_marche) + PK (travaux_pkmarche) + Avancements + OS
--   2. Bacs de traversée (travaux_bac)
--   3. Conventions Programmes (travaux_conventionprogramme)
--   4. Annuaire (travaux_annuaire)
--
-- Prérequis : au moins un axe doit déjà exister dans `travaux_axe`.
-- Exécution : psql -U <user> -d <db_name> -f TPAPP/data/seed_elalana.sql
-- ============================================================================

BEGIN;

-- ----------------------------------------------------------------------------
-- 1. Marchés de travaux (travaux_marche)
--    Les axes sont résolus dynamiquement sur ceux déjà présents en base
--    (en priorité l'axe suivi par 'naval' pour deux marchés, puis RN 1/2/4/7/44).
-- ----------------------------------------------------------------------------
INSERT INTO travaux_marche (
    id, num_marche, axe_id, description, resume, categorie, responsable,
    financement, detail_financement, tiers, montant, titulaire, os_com,
    delai_unit, delai_nombre, delai_jours, est_anticipe, etape_actuelle
)
VALUES
    (
        '22222222-2222-4222-8222-000000000001',
        'M-2026-RN2-001',
        COALESCE(
            (SELECT a.id FROM travaux_axe a JOIN auth_user u ON a.attache_suivi_id = u.id WHERE LOWER(u.username) = 'naval' ORDER BY a.designation LIMIT 1),
            (SELECT id FROM travaux_axe WHERE UPPER(REPLACE(designation, ' ', '')) = 'RN2' LIMIT 1),
            (SELECT id FROM travaux_axe ORDER BY designation LIMIT 1)
        ),
        'Travaux de réhabilitation lourde et renforcement de la chaussée entre Moramanga et Brickaville.',
        'Réhabilitation chaussée Moramanga - Brickaville',
        'VR_DI', 'AR', 'RPI', 'Budget Général 2026 - Chapitre Travaux Publics', 'MTP / AR',
        5000000000.00, 'COLAS Madagascar', DATE '2026-01-15',
        'MOIS', 12, 0, FALSE, 'EXE'
    ),
    (
        '22222222-2222-4222-8222-000000000002',
        'M-2026-RN44-002',
        COALESCE(
            (SELECT id FROM travaux_axe WHERE UPPER(REPLACE(designation, ' ', '')) = 'RN44' LIMIT 1),
            (SELECT a.id FROM travaux_axe a JOIN auth_user u ON a.attache_suivi_id = u.id WHERE LOWER(u.username) = 'naval' ORDER BY a.designation LIMIT 1),
            (SELECT id FROM travaux_axe ORDER BY designation LIMIT 1)
        ),
        'Bitumage et assainissement du tronçon Vohidiala - Ambatondrazaka.',
        'Bitumage tronçon Vohidiala - Ambatondrazaka',
        'VR_DI', 'DINFRA', 'FIN_EX', 'Co-financement Banque Mondiale / État', 'Banque Mondiale',
        12500000000.00, 'SOGEA SATOM', DATE '2025-09-01',
        'MOIS', 14, 15, FALSE, 'EXE'
    ),
    (
        '22222222-2222-4222-8222-000000000003',
        'M-2026-RN4-003',
        COALESCE(
            (SELECT id FROM travaux_axe WHERE UPPER(REPLACE(designation, ' ', '')) = 'RN4' LIMIT 1),
            (SELECT id FROM travaux_axe ORDER BY designation LIMIT 1)
        ),
        'Reconstruction du tablier et protection des culées du pont sur la Betsiboka.',
        'Réhabilitation Pont Betsiboka',
        'PONT', 'AR', 'FR', 'Fonds Routier - Entretien Ouvrages d''Art', 'Fonds Routier',
        3450000000.00, 'SMATP', DATE '2025-05-10',
        'MOIS', 10, 0, FALSE, 'EXE'
    ),
    (
        '22222222-2222-4222-8222-000000000004',
        'M-2026-RN7-004',
        COALESCE(
            (SELECT id FROM travaux_axe WHERE UPPER(REPLACE(designation, ' ', '')) = 'RN7' LIMIT 1),
            (SELECT id FROM travaux_axe ORDER BY designation LIMIT 1)
        ),
        'Traitement des points critiques et couche de roulement en enrobé dense.',
        'Entretien périodique Antsirabe - Ambositra',
        'VR_DI', 'DER', 'RPI', 'Programme d''urgence Sud', 'MTP',
        2100000000.00, 'ENTREPRISE GENERALE MALGACHE', DATE '2026-03-01',
        'MOIS', 6, 0, TRUE, 'PASSATION'
    ),
    (
        '22222222-2222-4222-8222-000000000005',
        'M-2026-RN1-005',
        COALESCE(
            (SELECT id FROM travaux_axe WHERE UPPER(REPLACE(designation, ' ', '')) = 'RN1' LIMIT 1),
            (SELECT id FROM travaux_axe ORDER BY designation LIMIT 1)
        ),
        'Élargissement des accotements, curage des fossés et pose de signalisation verticale.',
        'Sécurisation et drainage Arivonimamo - Analavory',
        'VR_DI', 'CCP', 'FR', 'Fonds Routier - Sécurité Routière', 'Fonds Routier',
        1650000000.00, 'TOZZI GREEN / BTP', DATE '2026-02-10',
        'MOIS', 8, 0, FALSE, 'EXE'
    ),
    (
        '22222222-2222-4222-8222-000000000006',
        'M-2026-BAC-006',
        COALESCE(
            (SELECT a.id FROM travaux_axe a JOIN auth_user u ON a.attache_suivi_id = u.id WHERE LOWER(u.username) = 'naval' ORDER BY a.designation LIMIT 1),
            (SELECT id FROM travaux_axe WHERE UPPER(REPLACE(designation, ' ', '')) = 'RN5' LIMIT 1),
            (SELECT id FROM travaux_axe ORDER BY designation LIMIT 1)
        ),
        'Fourniture et installation de deux moteurs de propulsion neufs et réfection des rampes d''embarquement.',
        'Remise en état bac motorisé et rampes d''accostage',
        'BACS', 'AR', 'RPI', 'Dotation équipements fluviaux 2026', 'AR',
        780000000.00, 'SECREN Antsiranana', NULL,
        'MOIS', 4, 0, FALSE, 'ATTRIBUE'
    )
ON CONFLICT (id) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 2. Segments PK des Marchés (travaux_pkmarche)
-- ----------------------------------------------------------------------------
INSERT INTO travaux_pkmarche (marche_id, pk_debut, pk_fin, description)
SELECT m.id, v.pk_debut, v.pk_fin, v.description
FROM (
    VALUES
        ('22222222-2222-4222-8222-000000000001'::uuid, 114.000, 185.000, 'Lot 1 : Moramanga - Beforona'),
        ('22222222-2222-4222-8222-000000000001'::uuid, 185.000, 260.000, 'Lot 2 : Beforona - Brickaville'),
        ('22222222-2222-4222-8222-000000000002'::uuid, 99.000,  180.000, 'Tronçon Vohidiala - Ambatondrazaka'),
        ('22222222-2222-4222-8222-000000000003'::uuid, 315.000, 316.200, 'Ouvrage d''art Pont Betsiboka'),
        ('22222222-2222-4222-8222-000000000004'::uuid, 170.000, 240.000, 'Section Antsirabe - Ambositra'),
        ('22222222-2222-4222-8222-000000000005'::uuid, 45.000,  115.000, 'Section Arivonimamo - Analavory'),
        ('22222222-2222-4222-8222-000000000006'::uuid, 78.000,  78.500,  'Traversée et rampes d''accostage')
) AS v(marche_uuid, pk_debut, pk_fin, description)
JOIN travaux_marche m ON m.id = v.marche_uuid
WHERE NOT EXISTS (
    SELECT 1 FROM travaux_pkmarche p
    WHERE p.marche_id = m.id AND p.pk_debut = v.pk_debut AND p.pk_fin = v.pk_fin
);

-- ----------------------------------------------------------------------------
-- 3. Avancements des Marchés (travaux_avancement)
-- ----------------------------------------------------------------------------
INSERT INTO travaux_avancement (
    marche_id, date_avancement, avancement_physique, avancement_financier,
    situation_w, detail_situation, observation
)
SELECT v.marche_uuid, v.date_av, v.phys, v.fin, v.sit, v.det, v.obs
FROM (
    VALUES
        ('22222222-2222-4222-8222-000000000001'::uuid, DATE '2026-03-31', 24.50, 20.00, 'En_cours', 'Terrassements et purge des zones instables en cours.', 'Rythme conforme au planning.'),
        ('22222222-2222-4222-8222-000000000001'::uuid, DATE '2026-06-30', 52.00, 45.50, 'En_cours', 'Pose de couche de base GNT terminée sur 55 km.', 'Décompte n°2 validé.'),
        ('22222222-2222-4222-8222-000000000002'::uuid, DATE '2026-02-15', 30.00, 28.00, 'Arrete',   'Suspension temporaire suite aux fortes intempéries cycloniques.', 'OS d''arrêt notifié.'),
        ('22222222-2222-4222-8222-000000000002'::uuid, DATE '2026-05-20', 48.00, 44.00, 'En_cours', 'Reprise effective des travaux de revêtement bitumineux.', 'Légère avance à rattraper.'),
        ('22222222-2222-4222-8222-000000000003'::uuid, DATE '2026-03-10', 100.00, 96.00, 'Acheve',  'Réception technique provisoire prononcée sans réserve majeure.', 'Solde de décompte final en cours.'),
        ('22222222-2222-4222-8222-000000000005'::uuid, DATE '2026-05-15', 38.00, 32.00, 'En_cours', 'Curage et recalibrage des fossés réalisés sur 42 km.', 'Pose des panneaux démarrée.')
) AS v(marche_uuid, date_av, phys, fin, sit, det, obs)
WHERE NOT EXISTS (
    SELECT 1 FROM travaux_avancement a
    WHERE a.marche_id = v.marche_uuid AND a.date_avancement = v.date_av
);

-- ----------------------------------------------------------------------------
-- 4. Ordres de Service - OS (travaux_os)
-- ----------------------------------------------------------------------------
INSERT INTO travaux_os (
    marche_id, type_os, date_os, delai_supplementaire, delai_unit,
    delai_jours_supplementaire, os_arret_concerne_id, commentaire
)
SELECT v.marche_uuid, v.type_os, v.date_os, v.delai_supp, v.delai_unit,
       v.delai_jours_supp, NULL, v.commentaire
FROM (
    VALUES
        ('22222222-2222-4222-8222-000000000001'::uuid, 'COMMENCEMENT',  DATE '2026-01-15', 0, 'MOIS', 0,  'OS de démarrage des travaux RN 2.'),
        ('22222222-2222-4222-8222-000000000002'::uuid, 'COMMENCEMENT',  DATE '2025-09-01', 0, 'MOIS', 0,  'OS de démarrage des travaux RN 44.'),
        ('22222222-2222-4222-8222-000000000002'::uuid, 'ARRET',         DATE '2026-02-10', 0, 'MOIS', 0,  'Arrêt pour intempéries saison des pluies.'),
        ('22222222-2222-4222-8222-000000000002'::uuid, 'AVENANT_DELAI', DATE '2026-04-05', 2, 'MOIS', 10, 'Prolongation de délai de 2 mois et 10 jours suite aux travaux d''assainissement additionnels.'),
        ('22222222-2222-4222-8222-000000000003'::uuid, 'COMMENCEMENT',  DATE '2025-05-10', 0, 'MOIS', 0,  'OS de démarrage Pont Betsiboka.'),
        ('22222222-2222-4222-8222-000000000005'::uuid, 'COMMENCEMENT',  DATE '2026-02-10', 0, 'MOIS', 0,  'OS de démarrage sécurisation RN 1.')
) AS v(marche_uuid, type_os, date_os, delai_supp, delai_unit, delai_jours_supp, commentaire)
WHERE NOT EXISTS (
    SELECT 1 FROM travaux_os o
    WHERE o.marche_id = v.marche_uuid AND o.type_os = v.type_os AND o.date_os = v.date_os
);

-- OS de Reprise lié à l'OS d'Arrêt (OneToOneField os_arret_concerne_id)
INSERT INTO travaux_os (
    marche_id, type_os, date_os, delai_supplementaire, delai_unit,
    delai_jours_supplementaire, os_arret_concerne_id, commentaire
)
SELECT
    '22222222-2222-4222-8222-000000000002',
    'REPRISE',
    DATE '2026-03-25',
    0,
    'MOIS',
    0,
    arret.id,
    'OS de reprise après amélioration des conditions météorologiques.'
FROM travaux_os arret
WHERE arret.marche_id = '22222222-2222-4222-8222-000000000002'
  AND arret.type_os = 'ARRET'
  AND arret.date_os = DATE '2026-02-10'
  AND NOT EXISTS (
      SELECT 1 FROM travaux_os r WHERE r.os_arret_concerne_id = arret.id
  );

-- ----------------------------------------------------------------------------
-- 5. Bacs de traversée (travaux_bac)
-- ----------------------------------------------------------------------------
INSERT INTO travaux_bac (
    axe_id, pk_bac, region, localite, longitude, latitude, riviere,
    longueur_travers, constructeur, propulsion, portance, nbr_capacite,
    gestionnaire, chef_bac, employeur_passeur,
    nbre_passeur_fonc, nbre_passeur_ecd, nbre_passeur_ar,
    etat_bac, detail_etat_bac, observation, annee_entretien, annee_acquisition,
    besoin_entretien_bac, etat_financement_bac, annee_exercice,
    projet_en_cours, projet_en_perspective, image, date_create, date_update
)
SELECT
    (SELECT id FROM travaux_axe WHERE UPPER(REPLACE(designation, ' ', '')) = v.axe_code LIMIT 1),
    v.pk_bac, v.region, v.localite, v.lon, v.lat, v.riviere,
    v.longueur_travers, v.constructeur, v.propulsion, v.portance, v.nbr_capacite,
    v.gestionnaire, v.chef_bac, v.employeur_passeur,
    v.fonc, v.ecd, v.ar,
    v.etat_bac, v.detail_etat, v.obs, v.annee_ent, v.annee_acq,
    v.besoin, v.etat_fin, v.annee_ex,
    v.proj_cours, v.proj_persp, NULL, NOW(), NOW()
FROM (
    VALUES
        (
            'RN5', 78.400, 'ANALANJIROFO', 'Mahambo - Bac Onibe',
            49.452100, -17.482300, 'Rivière Onibe', 140, 'SECREN Antsiranana', 'Moteur', 35, 6,
            'DRTP Analanjirofo', 'Rakotonirina Jean', 'DRTP/AR', 2, 3, 1,
            'Operationel', 'Moteurs hors-bord révisés en début d''année.', 'Trafic fluide sur la côte Est.', 2025, 2019,
            45000000.00, 'ACQUIS', 2026,
            'Maintenance préventive de la rampe d''accostage.', 'Construction d''un pont définitif à l''étude.'
        ),
        (
            'RN5', 134.250, 'ANALANJIROFO', 'Maningory',
            49.418900, -17.205400, 'Fleuve Maningory', 210, 'Chantier Naval Toamasina', 'Treuil_a_moteur', 25, 4,
            'Autorité Routière (AR)', 'Randria Paul', 'AR', 1, 2, 2,
            'En maintenance', 'Remplacement des câbles de guidage en cours.', 'Traversée assurée par barge de secours.', 2026, 2016,
            120000000.00, 'A RECHERCHER', 2026,
            'Réparation urgente du treuil principal.', 'Acquisition d''un second bac motorisé.'
        ),
        (
            'RN11A', 42.100, 'ATSINANANA', 'Mahanoro - Mangoro',
            48.804500, -19.900200, 'Fleuve Mangoro', 320, 'SECREN Antsiranana', 'Moteur', 40, 8,
            'DRTP Atsinanana', 'Rasoamanana Solo', 'DRTP', 3, 4, 0,
            'Fonctionnel_degrade', 'Usure des plaques de platelage métallique.', 'Passage limité aux poids lourds < 20T.', 2024, 2015,
            85000000.00, 'A RECHERCHER', 2026,
            'Renforcement du platelage et soudure coque.', 'Remplacement complet des moteurs prévu.'
        ),
        (
            'RN9', 195.600, 'MENABE', 'Belo sur Tsiribihina',
            44.545800, -19.698100, 'Fleuve Tsiribihina', 450, 'Ateliers Maritimes Mahajanga', 'Moteur', 30, 5,
            'DRTP Menabe', 'Tovondrainy Elysé', 'DRTP/AR', 2, 2, 2,
            'degrade', 'Fuites légères sur le caisson tribord et hélice endommagée.', 'Fonctionnement intermittent selon le niveau d''étiage.', 2023, 2012,
            150000000.00, 'A RECHERCHER', 2026,
            'Mise en cale sèche programmée.', 'Dotation d''un bac neuf à double propulsion.'
        ),
        (
            'RN6', 288.000, 'SOFIA', 'Port-Bergé - Sofia',
            47.621400, -15.567800, 'Fleuve Sofia', 180, 'Chantier Naval Boeny', 'Treuil', 20, 3,
            'Autorité Routière (AR)', 'Boto Michel', 'AR', 0, 3, 1,
            'Hors_usage', 'Rupture du câble porteur et avarie moteur treuil.', 'Bac à l''arrêt ; déviation par le pont provisoire.', 2022, 2010,
            210000000.00, 'A RECHERCHER', 2026,
            'Aucune intervention active.', 'Remplacement intégral du bac.'
        )
) AS v(
    axe_code, pk_bac, region, localite, lon, lat, riviere,
    longueur_travers, constructeur, propulsion, portance, nbr_capacite,
    gestionnaire, chef_bac, employeur_passeur,
    fonc, ecd, ar,
    etat_bac, detail_etat, obs, annee_ent, annee_acq,
    besoin, etat_fin, annee_ex,
    proj_cours, proj_persp
)
WHERE NOT EXISTS (
    SELECT 1 FROM travaux_bac b WHERE b.localite = v.localite AND b.region = v.region
);

-- ----------------------------------------------------------------------------
-- 6. Conventions Programmes (travaux_conventionprogramme)
-- ----------------------------------------------------------------------------
INSERT INTO travaux_conventionprogramme (
    axe_id, section, region, annee, pk_debut, localite_deb, pk_fin, localite_fin,
    longueur, longueur_traite, nature_surface, montant_minima, montant_souhaite,
    created_at, updated_at
)
SELECT
    COALESCE(
        (SELECT id FROM travaux_axe WHERE UPPER(REPLACE(designation, ' ', '')) = v.axe_code LIMIT 1),
        (SELECT id FROM travaux_axe ORDER BY designation LIMIT 1)
    ),
    v.section, v.region, v.annee, v.pk_deb, v.loc_deb, v.pk_fin, v.loc_fin,
    ABS(v.pk_fin - v.pk_deb), v.long_traite, v.surface, v.m_min, v.m_souh, NOW(), NOW()
FROM (
    VALUES
        ('RN2',  'Moramanga - Beforona',     'ALAOTRA_MANGORO', 2026, 114.000, 'Moramanga',    185.000, 'Beforona',     55.000, 'RB', 3200000000.00, 5000000000.00),
        ('RN44', 'Moramanga - Vohidiala',    'ALAOTRA_MANGORO', 2026, 0.000,   'Moramanga',    99.783,  'Vohidiala',    42.500, 'RT', 1800000000.00, 2900000000.00),
        ('RN7',  'Antsirabe - Ambositra',    'VAKINANKARATRA',  2026, 170.000, 'Antsirabe',    258.000, 'Ambositra',    70.000, 'RB', 2000000000.00, 3100000000.00),
        ('RN1',  'Arivonimamo - Analavory',  'ITASY',           2026, 45.000,  'Arivonimamo',  115.000, 'Analavory',    48.000, 'RB', 1450000000.00, 2200000000.00),
        ('RN4',  'Ankazobe - Maevatanana',   'BETSIBOKA',       2025, 94.000,  'Ankazobe',     315.000, 'Maevatanana',  95.000, 'RB', 4100000000.00, 6400000000.00)
) AS v(axe_code, section, region, annee, pk_deb, loc_deb, pk_fin, loc_fin, long_traite, surface, m_min, m_souh)
WHERE NOT EXISTS (
    SELECT 1 FROM travaux_conventionprogramme cp
    WHERE cp.section = v.section AND cp.annee = v.annee AND cp.pk_debut = v.pk_deb
);

-- ----------------------------------------------------------------------------
-- 7. Annuaire (travaux_annuaire)
-- ----------------------------------------------------------------------------
INSERT INTO travaux_annuaire (id, nom, region, fonction, telephone, telephone1, whatsapp, whatsapp1, email)
VALUES
    ('33333333-3333-4333-8333-000000000001', 'RANDRIANASOLO FANJA',  'ANALAMANGA',       'DIRECTEUR REGIONAL TRAVAUX PUBLICS',  '+261 34 02 200 02', NULL,                '+261 34 02 200 02', NULL,                'drtp.analamanga@mtp.gov.mg'),
    ('33333333-3333-4333-8333-000000000002', 'RAZAFINDRAKOTO JEAN',   'ATSINANANA',       'CHEF DE SERVICE ENTRETIEN ROUTIER',   '+261 34 11 450 12', '+261 32 11 450 12', '+261 34 11 450 12', NULL,                'ser.atsinanana@mtp.gov.mg'),
    ('33333333-3333-4333-8333-000000000003', 'RABEARISOA LALAO',      'ALAOTRA_MANGORO',  'POINT FOCAL SUIVI MARCHES',           '+261 34 55 890 34', NULL,                '+261 34 55 890 34', NULL,                'suivi.alaotra@mtp.gov.mg'),
    ('33333333-3333-4333-8333-000000000004', 'RAKOTOMALALA SOLOF',    'BOENY',            'RESPONSABLE OUVRAGES ET BACS',        '+261 33 77 210 90', NULL,                '+261 33 77 210 90', NULL,                'bacs.boeny@mtp.gov.mg'),
    ('33333333-3333-4333-8333-000000000005', 'ANDRIANJAFY NIRINA',    'VAKINANKARATRA',   'INGENIEUR CONTROLE TRAVAUX',          '+261 34 22 615 40', '+261 33 22 615 40', '+261 34 22 615 40', NULL,                'controle.vakinankaratra@mtp.gov.mg'),
    ('33333333-3333-4333-8333-000000000006', 'TSIMBAZAFY HERITIANA',  'ATSIMO_ANDREFANA', 'DIRECTEUR REGIONAL TRAVAUX PUBLICS',  '+261 34 88 304 71', NULL,                '+261 34 88 304 71', '+261 32 88 304 71', 'drtp.atsimoandrefana@mtp.gov.mg')
ON CONFLICT (id) DO NOTHING;

-- ----------------------------------------------------------------------------
-- 8. Réalignement des séquences PostgreSQL sur les tables modifiées
-- ----------------------------------------------------------------------------
SELECT setval(pg_get_serial_sequence('travaux_pkmarche', 'id'),            COALESCE((SELECT MAX(id) FROM travaux_pkmarche), 1), TRUE);
SELECT setval(pg_get_serial_sequence('travaux_avancement', 'id'),          COALESCE((SELECT MAX(id) FROM travaux_avancement), 1), TRUE);
SELECT setval(pg_get_serial_sequence('travaux_os', 'id'),                  COALESCE((SELECT MAX(id) FROM travaux_os), 1), TRUE);
SELECT setval(pg_get_serial_sequence('travaux_bac', 'id'),                 COALESCE((SELECT MAX(id) FROM travaux_bac), 1), TRUE);
SELECT setval(pg_get_serial_sequence('travaux_conventionprogramme', 'id'), COALESCE((SELECT MAX(id) FROM travaux_conventionprogramme), 1), TRUE);

COMMIT;
