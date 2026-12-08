<#
.SYNOPSIS
    Pose une question à l'agent de recherche juridique et fiscale (Niger), avec les consignes du cabinet.

.DESCRIPTION
    Ajoute automatiquement les consignes de consignes-niger.md (citer les sources, ne rien inventer,
    rubrique « Points à vérifier ») devant la question, puis interroge l'agent deep_research.
    La réponse peut être enregistrée dans un fichier Markdown horodaté.

.EXAMPLE
    .\Interroger-Jarvis.ps1 "Quelles sont les obligations déclaratives mensuelles d'une SARL soumise au régime du réel ?"
    .\Interroger-Jarvis.ps1 "Durée de la période d'essai d'un cadre selon la CCI 2022 ?" -Enregistrer
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true, Position = 0)]
    [string]$Question,

    [switch]$Enregistrer,

    [string]$DossierReponses = "$env:USERPROFILE\Documents\Recherches-Jarvis"
)

$ErrorActionPreference = "Stop"
$consignesFichier = Join-Path $PSScriptRoot "consignes-niger.md"

if (-not (Test-Path $consignesFichier)) {
    Write-Error "Fichier de consignes introuvable : $consignesFichier"
}

$consignes = Get-Content $consignesFichier -Raw -Encoding UTF8
$prompt = @"
$consignes

---
QUESTION DU CONSULTANT :
$Question
"@

# Windows PowerShell 5.1 transmet mal les guillemets doubles aux programmes externes
$prompt = $prompt.Replace('"', "'")

Write-Host "Recherche en cours (agent deep_research)..." -ForegroundColor Cyan
$reponse = jarvis ask --agent deep_research --max-tokens 2048 $prompt | Out-String

Write-Host ""
Write-Host $reponse

if ($Enregistrer) {
    New-Item -ItemType Directory -Path $DossierReponses -Force | Out-Null
    $horodatage = Get-Date -Format "yyyy-MM-dd_HHmm"
    $fichier = Join-Path $DossierReponses "recherche_$horodatage.md"
    @"
# Recherche du $(Get-Date -Format "dd/MM/yyyy à HH:mm")

**Question :** $Question

---

$reponse

---
*Réponse générée par un modèle local (OpenJarvis). À vérifier dans les textes officiels avant tout usage auprès d'un client.*
"@ | Out-File -FilePath $fichier -Encoding UTF8
    Write-Host "Réponse enregistrée : $fichier" -ForegroundColor Green
}
