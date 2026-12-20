# Modèle Markdown → PDF (Smart Consulting)

Ce modèle transforme un texte rédigé en Markdown en PDF prêt à remettre au client :
page de garde, sommaire, en-têtes et pieds de page, numérotation « Page x / y », tableaux mis en forme.

Aperçu : [`exemple.pdf`](exemple.pdf), produit à partir de [`exemple.md`](exemple.md) (données fictives).

## Fichiers

| Fichier         | Rôle                                                    |
|-----------------|---------------------------------------------------------|
| `md2pdf.sh`     | Script de conversion                                    |
| `template.html` | Structure : page de garde, sommaire, en-têtes           |
| `style.css`     | Mise en forme : couleurs, polices, tableaux, encadrés   |
| `exemple.md`    | Exemple de rapport à copier                             |

## Installation (une fois)

1. **Pandoc** : <https://pandoc.org/installing.html> (version 3 ou plus).
2. **Google Chrome**, Chromium ou Microsoft Edge (version 131 ou plus récente).

Sous Windows, lancer le script depuis **Git Bash** ou **WSL**.

## Utilisation

```bash
./md2pdf.sh mon-rapport.md            # crée mon-rapport.pdf
./md2pdf.sh mon-rapport.md final.pdf  # nom de sortie au choix
```

Si Chrome n'est pas trouvé : `CHROME="/chemin/vers/chrome" ./md2pdf.sh mon-rapport.md`.

## En-tête du document (métadonnées)

Placer ce bloc tout en haut du fichier `.md`. Seul `title` est obligatoire ; les champs absents disparaissent de la
page de garde.

```yaml
---
title: "Titre du document"
subtitle: "Sous-titre"
type: "Rapport de mission"        # ou Note fiscale, Manuel de procédures, Offre technique…
client: "Nom du client"
reference: "SC-2026-001"
author: "Nom du consultant"
date: "Décembre 2026"
version: "1.0"
confidentiel: true                # bandeau rouge + mention en pied de page
toc: true                         # sommaire automatique
logo: "logo.png"                  # facultatif, chemin relatif au fichier .md
cabinet: "Smart Consulting"       # facultatif, valeur par défaut
slogan: "Fiscalité · Comptabilité · Ressources humaines · Management"
---
```

## Syntaxe utile

| Besoin                      | Écrire                                                          |
|-----------------------------|-----------------------------------------------------------------|
| Nouveau chapitre (nouvelle page) | `# Titre`                                                  |
| Section, sous-section       | `## Titre`, `### Titre`                                         |
| Encadré (conclusion, alerte) | Ligne commençant par `>`                                       |
| Tableau                     | Lignes `\| col \| col \|` ; `---:` aligne à droite (montants)   |
| Légende de tableau          | Ligne `: Tableau 1 — …` juste sous le tableau                   |
| Note de bas de document     | `texte[^1]` puis `[^1]: la note`                                |
| Bloc de signature           | `::: signature` … `:::`                                         |
| Saut de page forcé          | `::: page-break` puis `:::`                                     |

## Personnaliser les couleurs

Modifier uniquement le bloc `:root` en haut de `style.css` :

```css
--brand: #0b3c5d;   /* bleu marine : titres, bandeau */
--accent: #c8963e;  /* or : filets, type de document */
```

## Limites connues

- Les caractères `&`, `<` et `"` dans le **titre** s'affichent mal dans l'en-tête des pages : les éviter dans `title`.
- Le rendu des polices dépend de la machine : Inter, puis Segoe UI ou Calibri, puis Arial.
- Ne jamais placer de données réelles de clients dans les fichiers versionnés de ce dépôt.
