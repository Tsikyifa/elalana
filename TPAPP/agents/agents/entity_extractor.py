"""
Extracteur d'entités métier pour le QueryAgent ELALANA
Déterministe, sans dépendance LLM externe.
"""
import re
import unicodedata
from typing import Dict, Any, Optional, List


def strip_accents(s: str) -> str:
    """Supprime les accents pour faciliter la comparaison"""
    if not s:
        return ""
    nfkd = unicodedata.normalize('NFKD', s)
    return "".join([c for c in nfkd if not unicodedata.combining(c)]).lower()


class EntityExtractor:
    """
    Extrait les entités routières et contextuelles à partir d'une requête en langage naturel.
    """

    AXE_PATTERNS = [
        r'\b(?:rnp|route\s+nationale\s+primaire)\s*([0-9]{1,3}[a-z]?)\b',
        r'\b(?:rns|route\s+nationale\s+secondaire)\s*([0-9]{1,3}[a-z]?)\b',
        r'\b(?:rnt|route\s+nationale\s+tertiaire)\s*([0-9]{1,3}[a-z]?)\b',
        r'\b(?:rip|route\s+d\'interet\s+provincial)\s*([0-9]{1,3}[a-z]?)\b',
        r'\b(?:rn|route\s+nationale)\s*([0-9]{1,3}[a-z]?)\b',
    ]

    ORDINAL_PATTERNS = {
        0: [r'\bpremier\b', r'\bpremiere\b', r'\b1er\b', r'\b1ere\b', r'\bn[°o]\s*1\b'],
        1: [r'\bdeuxieme\b', r'\bsecond\b', r'\bseconde\b', r'\b2e\b', r'\b2eme\b', r'\bn[°o]\s*2\b'],
        2: [r'\btroisieme\b', r'\b3e\b', r'\b3eme\b', r'\bn[°o]\s*3\b'],
        3: [r'\bquatrieme\b', r'\b4e\b', r'\b4eme\b', r'\bn[°o]\s*4\b'],
        4: [r'\bcinquieme\b', r'\b5e\b', r'\b5eme\b', r'\bn[°o]\s*5\b'],
        -1: [r'\bdernier\b', r'\bderniere\b']
    }

    ANAPHORA_PATTERNS = [
        r'\bce\s+marche\b',
        r'\bce\s+projet\b',
        r'\bce\s+chantier\b',
        r'\ble\s+marche\s+precedent\b',
        r'\bson\s+budget\b',
        r'\bson\s+avancement\b',
        r'\bson\s+titulaire\b',
        r'\bses\s+delais\b',
        r'\bson\s+os\b',
        r'\bcelui[- ]ci\b',
        r'\bcette\s+route\b',
        r'\bcet\s+axe\b'
    ]

    @classmethod
    def extract_axe(cls, text: str) -> Optional[str]:
        """Extrait et normalise un axe routier (ex: 'RNP 4', 'RNS 5', 'RNT 3', 'RIP 2', 'RN 7')"""
        clean = strip_accents(text)
        
        # 1. Cas RNP (Route Nationale Primaire) - prioritaire sur RN
        m_rnp = re.search(r'\b(?:rnp|route\s+nationale\s+primaire)\s*([0-9]{1,3}[a-z]?)\b', clean)
        if m_rnp:
            return f"RNP {m_rnp.group(1).upper()}"

        # 2. Cas RNS (Route Nationale Secondaire)
        m_rns = re.search(r'\b(?:rns|route\s+nationale\s+secondaire)\s*([0-9]{1,3}[a-z]?)\b', clean)
        if m_rns:
            return f"RNS {m_rns.group(1).upper()}"

        # 3. Cas RNT (Route Nationale Tertiaire)
        m_rnt = re.search(r'\b(?:rnt|route\s+nationale\s+tertiaire)\s*([0-9]{1,3}[a-z]?)\b', clean)
        if m_rnt:
            return f"RNT {m_rnt.group(1).upper()}"

        # 4. Cas RIP (Route d'Intérêt Provincial)
        m_rip = re.search(r'\b(?:rip|route\s+d\'interet\s+provincial)\s*([0-9]{1,3}[a-z]?)\b', clean)
        if m_rip:
            return f"RIP {m_rip.group(1).upper()}"

        # 5. Cas RN standard (Route Nationale générale)
        m_rn = re.search(r'\b(?:rn|route\s+nationale)\s*([0-9]{1,3}[a-z]?)\b', clean)
        if m_rn:
            return f"RN {m_rn.group(1).upper()}"
                
        return None

    @classmethod
    def get_axe_search_variations(cls, axe_str: str) -> List[str]:
        """
        Génère toutes les variantes textuelles sous lesquelles un axe peut être stocké en base :
        ex pour 'RNP 4': ['RNP4', 'RNP 4', 'RNP.4', 'RN4', 'RN 4', ...]
        ex pour 'RN 4': ['RN4', 'RN 4', 'RNP4', 'RNP 4', ...]
        """
        if not axe_str:
            return []

        clean = strip_accents(axe_str).strip()
        m = re.search(r'(rnp|rns|rnt|rip|rn)\s*([0-9]{1,3}[a-z]?)', clean)
        if not m:
            return [axe_str, axe_str.replace(" ", "")]

        prefix_type = m.group(1).upper()
        num = m.group(2).upper()

        variations = set()

        # Variantes exactes pour ce préfixe
        variations.add(f"{prefix_type}{num}")
        variations.add(f"{prefix_type} {num}")
        variations.add(f"{prefix_type}.{num}")
        variations.add(f"{prefix_type}. {num}")
        variations.add(f"{prefix_type}-{num}")

        # Équivalences entre RNP et RN (les RNP sont souvent enregistrées sous RN ou inversement)
        if prefix_type == 'RNP':
            variations.add(f"RN{num}")
            variations.add(f"RN {num}")
            variations.add(f"RN.{num}")
            variations.add(f"RN. {num}")
            variations.add(f"Route Nationale Primaire {num}")
            variations.add(f"Route Nationale {num}")
        elif prefix_type == 'RN':
            variations.add(f"RNP{num}")
            variations.add(f"RNP {num}")
            variations.add(f"RNS{num}")
            variations.add(f"RNS {num}")
            variations.add(f"RNT{num}")
            variations.add(f"RNT {num}")
            variations.add(f"Route Nationale {num}")
        elif prefix_type == 'RNS':
            variations.add(f"RN{num}")
            variations.add(f"RN {num}")
            variations.add(f"Route Nationale Secondaire {num}")
        elif prefix_type == 'RNT':
            variations.add(f"RN{num}")
            variations.add(f"RN {num}")
            variations.add(f"Route Nationale Tertiaire {num}")

        return list(variations)

    @classmethod
    def extract_ordinal_index(cls, text: str) -> Optional[int]:
        """Extrait l'index ordinal mentionné (premier -> 0, deuxième -> 1, dernier -> -1)"""
        clean = strip_accents(text)
        for idx, patterns in cls.ORDINAL_PATTERNS.items():
            for p in patterns:
                if re.search(p, clean):
                    return idx
        return None

    @classmethod
    def has_anaphora(cls, text: str) -> bool:
        """Détecte si la question fait référence au contexte précédent"""
        clean = strip_accents(text)
        for p in cls.ANAPHORA_PATTERNS:
            if re.search(p, clean):
                return True
        return False

    @classmethod
    def extract_pk_range(cls, text: str) -> Optional[Dict[str, float]]:
        """Extrait une borne ou plage de PK (ex: 'PK 50 à 100', 'entre PK 20 et PK 80', 'au PK 45')"""
        clean = strip_accents(text)
        
        # Plage PK debut à PK fin (ex: PK 20 à PK 80, entre PK 20 et 80, PK 20-80)
        m_range = re.search(r'(?:entre\s+)?pk\s*([0-9]+(?:\.[0-9]+)?)\s*(?:[àa\-]|au|et)\s*(?:pk\s*)?([0-9]+(?:\.[0-9]+)?)\b', clean)
        if m_range:
            return {
                'pk_debut': float(m_range.group(1)),
                'pk_fin': float(m_range.group(2))
            }
            
        # PK ponctuel (ex: au PK 45)
        m_single = re.search(r'\bpk\s*([0-9]+(?:\.[0-9]+)?)\b', clean)
        if m_single:
            val = float(m_single.group(1))
            return {'pk_debut': val, 'pk_fin': val}
            
        return None

    @classmethod
    def extract_entreprise(cls, text: str) -> Optional[str]:
        """Extrait le nom de l'entreprise recherchée"""
        clean = strip_accents(text)
        patterns = [
            r'(?:attribue[es]?\s+[àa]|confie[es]?\s+[àa]|titulaire|entreprise|societe|prestataire)\s+([A-Za-z0-9\.\-_ ]{3,30})',
            r'par\s+l\'entreprise\s+([A-Za-z0-9\.\-_ ]{3,30})'
        ]
        for p in patterns:
            m = re.search(p, clean)
            if m:
                extracted = m.group(1).strip()
                extracted = re.sub(r'\s+(?:qui|sur|dans|pour|avec|et|en|du|de|la|le)\b.*$', '', extracted).strip()
                if len(extracted) >= 2:
                    return extracted
        return None

    @classmethod
    def extract_os_type(cls, text: str) -> Optional[str]:
        """Détecte les mentions d'Ordre de Service (commencement, arrêt, reprise, etc.)"""
        clean = strip_accents(text)
        if 'commencement' in clean or 'os de debut' in clean or 'os_com' in clean:
            return 'commencement'
        if 'arret' in clean or 'suspension' in clean:
            return 'arret'
        if 'reprise' in clean:
            return 'reprise'
        if ('ordre' in clean and 'service' in clean) or re.search(r'\bos\b', clean):
            return 'general'
        return None

    REGIONS_MAPPING = {
        'analamanga': {'code': 'ANALAMANGA', 'nom': 'Analamanga'},
        'vakinankaratra': {'code': 'VAKINANKARATRA', 'nom': 'Vakinankaratra'},
        'itasy': {'code': 'ITASY', 'nom': 'Itasy'},
        'bongolava': {'code': 'BONGOLAVA', 'nom': 'Bongolava'},
        'sava': {'code': 'SAVA', 'nom': 'Sava'},
        'diana': {'code': 'DIANA', 'nom': 'Diana'},
        'matsiatra ambony': {'code': 'MATSIATRA_AMBONY', 'nom': 'Matsiatra Ambony'},
        'haute matsiatra': {'code': 'MATSIATRA_AMBONY', 'nom': 'Matsiatra Ambony'},
        'matsiatra': {'code': 'MATSIATRA_AMBONY', 'nom': 'Matsiatra Ambony'},
        'amoron i mania': {'code': 'AMORON_I_MANIA', 'nom': "Amoron'i Mania"},
        'amoron\'i mania': {'code': 'AMORON_I_MANIA', 'nom': "Amoron'i Mania"},
        'vatovavy': {'code': 'VATOVAVY', 'nom': 'Vatovavy'},
        'fitovinany': {'code': 'FITOVINANY', 'nom': 'Fitovinany'},
        'vatovavy fitovinany': {'code': 'VATOVAVY', 'nom': 'Vatovavy'},
        'ihorombe': {'code': 'IHOROMBE', 'nom': 'Ihorombe'},
        'atsimo atsinanana': {'code': 'ATSIMO_ATSINANANA', 'nom': 'Atsimo-Atsinanana'},
        'atsimo-atsinanana': {'code': 'ATSIMO_ATSINANANA', 'nom': 'Atsimo-Atsinanana'},
        'boeny': {'code': 'BOENY', 'nom': 'Boeny'},
        'sofia': {'code': 'SOFIA', 'nom': 'Sofia'},
        'betsiboka': {'code': 'BETSIBOKA', 'nom': 'Betsiboka'},
        'melaky': {'code': 'MELAKY', 'nom': 'Melaky'},
        'atsinanana': {'code': 'ATSINANANA', 'nom': 'Atsinanana'},
        'alaotra mangoro': {'code': 'ALAOTRA_MANGORO', 'nom': 'Alaotra-Mangoro'},
        'alaotra-mangoro': {'code': 'ALAOTRA_MANGORO', 'nom': 'Alaotra-Mangoro'},
        'analanjirofo': {'code': 'ANALANJIROFO', 'nom': 'Analanjirofo'},
        'atsimo andrefana': {'code': 'ATSIMO_ANDREFANA', 'nom': 'Atsimo-Andrefana'},
        'atsimo-andrefana': {'code': 'ATSIMO_ANDREFANA', 'nom': 'Atsimo-Andrefana'},
        'androy': {'code': 'ANDROY', 'nom': 'Androy'},
        'anosy': {'code': 'ANOSY', 'nom': 'Anosy'},
        'menabe': {'code': 'MENABE', 'nom': 'Menabe'},
        # Chef-lieux / Provinces courantes
        'tamatave': {'code': 'ATSINANANA', 'nom': 'Atsinanana'},
        'toamasina': {'code': 'ATSINANANA', 'nom': 'Atsinanana'},
        'toliara': {'code': 'ATSIMO_ANDREFANA', 'nom': 'Atsimo-Andrefana'},
        'tulear': {'code': 'ATSIMO_ANDREFANA', 'nom': 'Atsimo-Andrefana'},
        'mahajanga': {'code': 'BOENY', 'nom': 'Boeny'},
        'majunga': {'code': 'BOENY', 'nom': 'Boeny'},
        'fianarantsoa': {'code': 'MATSIATRA_AMBONY', 'nom': 'Matsiatra Ambony'},
        'fianar': {'code': 'MATSIATRA_AMBONY', 'nom': 'Matsiatra Ambony'},
        'diego': {'code': 'DIANA', 'nom': 'Diana'},
        'antsiranana': {'code': 'DIANA', 'nom': 'Diana'},
        'antananarivo': {'code': 'ANALAMANGA', 'nom': 'Analamanga'},
        'tana': {'code': 'ANALAMANGA', 'nom': 'Analamanga'},
    }

    @classmethod
    def extract_region(cls, text: str) -> Optional[Dict[str, str]]:
        """
        Extrait une région de Madagascar mentionnée dans le texte.
        Trie par longueur décroissante pour matcher 'Atsimo-Atsinanana' avant 'Atsinanana'.
        """
        clean = strip_accents(text)
        sorted_keys = sorted(cls.REGIONS_MAPPING.keys(), key=len, reverse=True)
        for key in sorted_keys:
            pattern = r'\b' + re.escape(key) + r'\b'
            if re.search(pattern, clean):
                return cls.REGIONS_MAPPING[key]
        return None

    @classmethod
    def extract_year_or_date(cls, text: str) -> Optional[Dict[str, Any]]:
        """
        Extrait une année (ex: 2023, 2026) et qualifie son intention (commencement, fin, générale).
        """
        clean = strip_accents(text)
        m = re.search(r'\b(20[1-3][0-9])\b', clean)
        if not m:
            return None

        annee = int(m.group(1))

        # Détection du type d'événement temporel
        if any(w in clean for w in ['commence', 'debut', 'lance', 'demarre', 'os_com', 'os de debut']):
            type_date = 'commencement'
        elif any(w in clean for w in ['termine', 'fini', 'fin', 'acheve', 'livre', 'cloture']):
            type_date = 'fin'
        else:
            type_date = 'annee'

        return {
            'annee': annee,
            'type_date': type_date
        }
