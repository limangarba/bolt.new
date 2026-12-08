# Configuration « Recherche juridique et fiscale Niger » pour OpenJarvis

Cette configuration transforme OpenJarvis en **assistant de recherche documentaire** sur vos textes de référence nigériens. Elle fonctionne **entièrement hors ligne** : ni les textes ni les questions des clients ne quittent le poste.

## Contenu du dossier

| Fichier                   | Rôle                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| `config.toml`             | Configuration OpenJarvis : agent `deep_research`, modèle local, recherche web désactivée          |
| `consignes-niger.md`      | Consignes données au modèle : citer les sources, ne rien inventer, signaler les points à vérifier |
| `Indexer-TextesNiger.ps1` | Crée la bibliothèque, convertit les fichiers Word en PDF, indexe les textes                       |
| `Interroger-Jarvis.ps1`   | Pose une question avec les consignes et enregistre la réponse si besoin                           |

## Mise en place (20 minutes)

### 1. Prérequis

- OpenJarvis installé (voir `../01-guide-installation-windows.md`).
- Module de lecture PDF installé, depuis le dossier d'OpenJarvis :

```powershell
uv sync --extra memory-pdf
```

### 2. Installer la configuration

```powershell
# sauvegarde de la configuration actuelle
Copy-Item "$env:USERPROFILE\.openjarvis\config.toml" "$env:USERPROFILE\.openjarvis\config.toml.bak"

# installation de la configuration Niger
Copy-Item ".\config.toml" "$env:USERPROFILE\.openjarvis\config.toml" -Force

# modèle utilisé par la configuration (ou qwen3.5:4b sur un PC à 8 Go de RAM)
jarvis model pull qwen3.5:9b
```

Si vous utilisez `qwen3.5:4b`, modifiez la ligne `default_model` dans `config.toml`.

### 3. Constituer la bibliothèque

Lancez une première fois le script : il crée l'arborescence `C:\TextesNiger`.

```powershell
.\Indexer-TextesNiger.ps1
```

Déposez ensuite vos textes dans les dossiers :

| Dossier               | Textes à y placer                                                                         |
| --------------------- | ----------------------------------------------------------------------------------------- |
| `01-Fiscalite`        | Code général des impôts, lois de finances (une par année), circulaires et notes de la DGI |
| `02-Droit-du-travail` | Code du travail, Convention collective interprofessionnelle (2022), décrets d'application |
| `03-CNSS`             | Textes CNSS, taux et plafonds de cotisation, formulaires                                  |
| `04-OHADA-SYSCOHADA`  | Actes uniformes OHADA, SYSCOHADA révisé (plan de comptes, états financiers)               |
| `05-BCEAO`            | Instructions et règlements BCEAO                                                          |
| `06-ONG-Associations` | Ordonnances et décrets relatifs aux ONG et associations, conventions types                |
| `07-Notes-internes`   | Notes, procédures et modèles du cabinet                                                   |

**Bonnes pratiques de nommage :** indiquez le texte et l'année dans le nom du fichier, par exemple `LF-2026-Niger.pdf` ou `CCI-2022.pdf`. Le modèle cite le nom du fichier : un nom clair rend les citations directement exploitables.

**Formats :** OpenJarvis lit le texte brut, le Markdown et le PDF. Le script convertit automatiquement les `.docx` en PDF si Microsoft Word est installé. Les **PDF scannés** (images, sans texte sélectionnable) doivent d'abord passer par une reconnaissance de caractères (OCR).

### 4. Indexer

```powershell
.\Indexer-TextesNiger.ps1
```

Relancez le script à chaque ajout de textes (nouvelle loi de finances, nouvelle circulaire).

### 5. Interroger

```powershell
.\Interroger-Jarvis.ps1 "Quelles sont les obligations déclaratives mensuelles d'une SARL au régime du réel ?"

# avec enregistrement de la réponse dans Documents\Recherches-Jarvis
.\Interroger-Jarvis.ps1 "Durée de la période d'essai d'un cadre selon la CCI 2022 ?" -Enregistrer

# recherche brute des extraits, sans génération de réponse
jarvis memory search -k 10 "indemnité de licenciement"
```

## Questions de validation

Avant d'utiliser l'outil en mission, posez des questions **dont vous connaissez déjà la réponse** et comparez :

1. Le taux normal de TVA et ses exceptions.
2. Les échéances de déclaration et de paiement de l'impôt sur les traitements et salaires.
3. Les taux de cotisation CNSS (part patronale, part salariale) et le plafond.
4. La durée du préavis selon la catégorie professionnelle (CCI 2022).
5. Les états financiers exigés par le SYSCOHADA révisé selon la taille de l'entité.

Notez pour chaque question : réponse juste, source citée correcte, temps de réponse. Si moins de 4 réponses sur 5 sont justes, passez à un modèle plus gros ou améliorez la qualité des PDF.

## Limites à connaître

- **Le modèle peut se tromper.** Les consignes réduisent le risque d'invention sans le supprimer. Toute réponse destinée à un client doit être vérifiée dans le texte officiel.
- **Actualité :** l'outil ne connaît que les textes indexés. Ajoutez chaque nouvelle loi de finances dès sa publication.
- **Recherche plein texte :** le moteur SQLite trouve les mots exacts. Si une question ne donne rien, reformulez-la avec les termes du texte (par exemple « impôt sur les traitements et salaires » plutôt que « impôt sur le salaire »).
