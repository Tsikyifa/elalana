import pandas as pd
from django.core.management.base import BaseCommand
from travaux.models import Axe, PKDistrict, Localisation
import uuid


class Command(BaseCommand):
    help = 'Importer les routes depuis le fichier Excel du registre routier'

    def add_arguments(self, parser):
        parser.add_argument('--file', type=str, help='Chemin du fichier Excel')

    def handle(self, *args, **options):
        file_path = options.get('file', 'Registre_routier_juin_10_District_Region.xlsx')

        try:
            df = pd.read_excel(file_path, sheet_name='Sheet1')
            df = df.dropna(subset=['Route', 'Section', 'Debut', 'Fin'])
            
            # Nettoyer les données
            df = df[df['Route'].notna()]
            df = df[df['Section'].notna()]
            
            self.stdout.write(f'Traitement de {len(df)} lignes...')
            
            created_axes = 0
            created_pk = 0
            skipped = 0
            
            for _, row in df.iterrows():
                route = row['Route']
                section = row['Section']
                debut = row['Debut']
                fin = row['Fin']
                pk_debut = row['PK Debut']
                pk_fin = row['PK Fin']
                longueur = row['Longueur (km)']
                surface = row['Surface']
                province = row['Province']
                district = row['District']
                region = row['Région']
                
                # Créer ou récupérer la localisation
                try:
                    localisation, _ = Localisation.objects.get_or_create(
                        district=district,
                        region=region,
                        defaults={'province': province}
                    )
                except:
                    localisation = None
                
                # Vérifier si l'axe existe déjà
                axe = Axe.objects.filter(designation__icontains=route).first()
                if not axe:
                    axe = Axe.objects.create(
                        designation=f"{route} - {region}",
                        type_axe='RN' if 'RNP' in str(route) else 'RR',
                        longueur_total=0,
                        pk_debut_district=localisation,
                        pk_fin_district=localisation
                    )
                    created_axes += 1
                
                # Créer le PKDistrict
                try:
                    PKDistrict.objects.create(
                        axe=axe,
                        district=localisation,
                        pk_debut=pk_debut,
                        deb=debut,
                        pk_fin=pk_fin,
                        fin=fin,
                        section=section,
                        surface=surface
                    )
                    created_pk += 1
                except Exception as e:
                    self.stdout.write(f'Erreur lors de la création du PK: {e}')
                    skipped += 1
            
            self.stdout.write(self.style.SUCCESS(f'Import terminé!'))
            self.stdout.write(f'Axes créés: {created_axes}')
            self.stdout.write(f'PK créés: {created_pk}')
            self.stdout.write(f'Skippés: {skipped}')
            
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'Erreur: {e}'))
