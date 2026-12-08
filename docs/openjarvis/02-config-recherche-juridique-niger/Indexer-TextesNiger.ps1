<#
.SYNOPSIS
    Prépare et indexe la bibliothèque de textes juridiques et fiscaux du Niger dans OpenJarvis.

.DESCRIPTION
    1. Crée l'arborescence de classement (si elle n'existe pas).
    2. Convertit en PDF les fichiers Word (.doc/.docx), que l'indexeur OpenJarvis ne lit pas
       (formats lus : texte, Markdown, code et PDF). Nécessite Microsoft Word.
    3. Indexe chaque dossier dans la mémoire documentaire (jarvis memory index).
    4. Affiche les statistiques de la mémoire.

.PARAMETER Racine
    Dossier racine de la bibliothèque. Par défaut : C:\TextesNiger

.PARAMETER SansConversion
    Ne pas convertir les fichiers Word en PDF.

.EXAMPLE
    .\Indexer-TextesNiger.ps1
    .\Indexer-TextesNiger.ps1 -Racine "D:\Documentation\Niger"
#>
[CmdletBinding()]
param(
    [string]$Racine = "C:\TextesNiger",
    [switch]$SansConversion
)

$ErrorActionPreference = "Stop"

$Rubriques = @(
    "01-Fiscalite",            # CGI, lois de finances, circulaires DGI
    "02-Droit-du-travail",     # Code du travail, CCI 2022, décrets d'application
    "03-CNSS",                 # textes CNSS, barèmes de cotisations
    "04-OHADA-SYSCOHADA",      # Actes uniformes, plan comptable SYSCOHADA révisé
    "05-BCEAO",                # instructions et réglementation BCEAO
    "06-ONG-Associations",     # textes applicables aux ONG et associations
    "07-Notes-internes"        # notes, procédures et modèles du cabinet
)

# --- 0. Vérifications -------------------------------------------------------
if (-not (Get-Command jarvis -ErrorAction SilentlyContinue)) {
    Write-Error "La commande 'jarvis' est introuvable. Installez OpenJarvis puis rouvrez PowerShell."
}

# --- 1. Arborescence --------------------------------------------------------
foreach ($r in $Rubriques) {
    $chemin = Join-Path $Racine $r
    if (-not (Test-Path $chemin)) {
        New-Item -ItemType Directory -Path $chemin -Force | Out-Null
        Write-Host "Dossier créé : $chemin" -ForegroundColor DarkGray
    }
}

$total = (Get-ChildItem $Racine -Recurse -File -Include *.pdf, *.txt, *.md, *.doc, *.docx -ErrorAction SilentlyContinue).Count
if ($total -eq 0) {
    Write-Host ""
    Write-Host "Aucun document trouvé dans $Racine." -ForegroundColor Yellow
    Write-Host "Déposez vos textes dans les sous-dossiers puis relancez ce script."
    exit 0
}

# --- 2. Conversion Word -> PDF ---------------------------------------------
if (-not $SansConversion) {
    $docsWord = Get-ChildItem $Racine -Recurse -File -Include *.doc, *.docx |
        Where-Object { -not (Test-Path ([IO.Path]::ChangeExtension($_.FullName, ".pdf"))) -and $_.Name -notlike '~$*' }

    if ($docsWord.Count -gt 0) {
        try {
            $word = New-Object -ComObject Word.Application
            $word.Visible = $false
            foreach ($d in $docsWord) {
                $pdf = [IO.Path]::ChangeExtension($d.FullName, ".pdf")
                Write-Host "Conversion : $($d.Name) -> PDF"
                $doc = $word.Documents.Open($d.FullName, $false, $true)   # lecture seule
                $doc.SaveAs2($pdf, 17)                                     # 17 = wdFormatPDF
                $doc.Close($false)
            }
            $word.Quit()
            [void][Runtime.InteropServices.Marshal]::ReleaseComObject($word)
        }
        catch {
            Write-Warning "Conversion impossible (Microsoft Word absent ?). Enregistrez vos .docx en PDF manuellement. Détail : $_"
        }
    }
}

# --- 3. Indexation ----------------------------------------------------------
# Morceaux de 384 jetons avec chevauchement de 64 : un article de loi reste
# généralement entier, ce qui améliore la précision des citations.
foreach ($r in $Rubriques) {
    $chemin = Join-Path $Racine $r
    $nb = (Get-ChildItem $chemin -Recurse -File -Include *.pdf, *.txt, *.md -ErrorAction SilentlyContinue).Count
    if ($nb -eq 0) { continue }

    Write-Host ""
    Write-Host "Indexation de $r ($nb fichier(s))..." -ForegroundColor Cyan
    jarvis memory index $chemin --chunk-size 384 --chunk-overlap 64
    if ($LASTEXITCODE -ne 0) {
        Write-Warning "Échec de l'indexation de $r. Pour les PDF, vérifiez : uv sync --extra memory-pdf"
    }
}

# --- 4. Bilan ---------------------------------------------------------------
Write-Host ""
Write-Host "Bilan de la mémoire documentaire :" -ForegroundColor Green
jarvis memory stats

Write-Host ""
Write-Host "Test rapide de recherche :" -ForegroundColor Green
jarvis memory search -k 3 "taxe sur la valeur ajoutée"
