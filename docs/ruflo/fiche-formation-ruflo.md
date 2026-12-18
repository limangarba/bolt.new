# Fiche de formation — Ruflo : orchestrer des agents IA avec Claude Code

**Smart Consulting — Support de formation**
Public : consultants, comptables, responsables RH et administratifs qui utilisent Claude Code
Durée conseillée : 3 heures (1 h 30 de théorie, 1 h 30 de pratique)
Prérequis : savoir ouvrir un terminal et avoir déjà utilisé Claude Code

---

## 1. Objectifs pédagogiques

À l'issue de la séance, le participant sait :
1. expliquer ce qu'est un orchestrateur d'agents et ce que Ruflo ajoute à Claude Code ;
2. installer Ruflo **de façon sécurisée** dans un projet ;
3. lancer une tâche confiée à plusieurs agents et en contrôler le résultat ;
4. repérer les risques (confidentialité, exécution de code, coûts) et appliquer les bonnes pratiques.

---

## 2. Notions clés

| Terme | Définition simple | Analogie au cabinet |
|---|---|---|
| **Agent** | Une instance d'IA chargée d'un rôle précis (planificateur, testeur, relecteur…) | Un collaborateur affecté à une mission |
| **Swarm** (essaim) | Plusieurs agents qui travaillent ensemble sur une tâche | Une équipe d'audit : chef de mission, auditeurs, réviseur |
| **Topologie** | La façon dont les agents s'organisent (hiérarchique, maillée…) | L'organigramme de la mission |
| **Hook** | Un script lancé automatiquement à chaque action de Claude | Une procédure de contrôle interne systématique |
| **Serveur MCP** | Un service qui fournit des outils supplémentaires à Claude | Un logiciel métier connecté (comme un ERP) |
| **Mémoire** | Une base locale où les agents conservent ce qu'ils ont appris | Les dossiers permanents d'un client |

**Ruflo** (anciennement *Claude Flow*) est un logiciel libre (licence MIT) qui ajoute à Claude Code des équipes d'agents, une mémoire partagée et des contrôles automatiques.

---

## 3. Installation sécurisée (pas à pas)

> ⚠️ N'utilisez **pas** la commande d'installation par défaut sans options. Elle active des modules tiers non vérifiés et modifie des fichiers hors du projet. Voir le rapport `audit-securite-ruflo.md`.

**Étape 1 — Vérifier Node.js** (version 20 ou plus) :
```bash
node -v
```

**Étape 2 — Installer le CLI avec une version figée** :
```bash
npm install -g ruflo@3.88.0
```

**Étape 3 — Initialiser le projet** (depuis le dossier du projet) :
```bash
npx ruflo@3.88.0 init --no-mods --no-global --no-signup --no-telemetry-prompt \
  --no-skills-sh --no-plugin-install --no-codex-detect
```

**Étape 4 — Durcir la configuration** : dans `.claude/settings.json`, ajouter `"RUFLO_FUNNEL": "0"` et `"RUFLO_NO_AUTO_ENABLE": "1"` dans `env`. Ajouter `.swarm/` à `.gitignore`.

**Étape 5 — Vérifier** :
```bash
npx ruflo@3.88.0 init check
npx ruflo@3.88.0 doctor
```

**Étape 6 — Redémarrer Claude Code** pour charger les hooks.

---

## 4. Utilisation courante

| Besoin | Commande ou prompt |
|---|---|
| Voir l'aide | `/claude-flow-help` dans Claude Code |
| Lancer une équipe d'agents | Prompt : *« Utilise un swarm Ruflo pour relire ce module, écrire les tests manquants et résumer les changements. »* |
| Méthode structurée SPARC (Spécification → Pseudocode → Architecture → Raffinement → Complétion) | `/sparc:sparc` puis décrire le besoin |
| Consulter la mémoire | `/claude-flow-memory` |
| État des agents | `/swarm:swarm-status` ou `npx ruflo@3.88.0 doctor` |
| Console visuelle (terminal) | `npx ruflo@3.88.0 tui` |

### Exemple de cas d'usage au cabinet
**Mission** : automatiser un outil interne de calcul de paie (application web).
1. *Planificateur* : découpe le besoin (barème ITS (impôt sur les traitements et salaires), cotisations CNSS, éléments variables).
2. *Codeur* : écrit les fonctions de calcul.
3. *Testeur* : écrit des cas de test avec les taux en vigueur.
4. *Relecteur* : contrôle la cohérence et la sécurité.
5. **Le consultant valide** : vérifie les taux et les règles légales par rapport aux textes officiels (Code général des impôts, textes CNSS). L'IA ne remplace pas cette vérification.

---

## 5. Risques et bonnes pratiques

| Risque | Bonne pratique |
|---|---|
| **Confidentialité** : la mémoire `.swarm/` conserve des extraits de travail | Ne jamais y traiter de données nominatives (salariés, clients, déclarations fiscales). Exclure `.swarm/` de Git |
| **Exécution de code** : les hooks s'exécutent avec vos droits | Garder `--no-mods` ; relire chaque mise à jour avant de l'appliquer |
| **Version non figée** : `npx` peut télécharger la dernière version | Installer le CLI avec une version précise (étape 2) |
| **Coûts** : plusieurs agents consomment plus de jetons | Réserver les swarms aux tâches complexes ; une tâche simple se fait avec un seul agent |
| **Fiabilité** : un résultat produit par plusieurs agents n'est pas forcément juste | Contrôle humain systématique, comme une revue de dossier |
| **Conformité** : protection des données personnelles (loi n° 2017-28 du 3 mai 2017 relative à la protection des données à caractère personnel au Niger) | Pas de données personnelles dans les prompts ; anonymiser les jeux de test |

---

## 6. Exercice pratique (45 min)

1. Créer un dossier d'essai, puis y lancer `git init`.
2. Installer Ruflo selon la section 3.
3. Ouvrir `.claude/settings.json` et identifier : (a) les hooks, (b) les permissions autorisées, (c) les permissions refusées.
4. Demander à Claude : *« Crée une fonction qui calcule la retenue CNSS salariale et écris trois tests. »*
5. Vérifier vous-même le taux utilisé par rapport au texte en vigueur.
6. Rédiger en 5 lignes : ce que les agents ont bien fait, ce qui a dû être corrigé.

### Questions d'évaluation
1. Pourquoi utilise-t-on l'option `--no-mods` ?
2. Que contient le dossier `.swarm/` et pourquoi l'exclut-on de Git ?
3. Citez deux variables d'environnement qui réduisent les fonctions intrusives de Ruflo.
4. Dans quel cas un swarm est-il inutile ?

<details><summary>Corrigé</summary>

1. Les mods sont des plugins tiers téléchargés sans version figée et exécutés avec nos droits, sans revue préalable.
2. Des bases de mémoire des agents, qui peuvent contenir des extraits de travail confidentiels.
3. `RUFLO_FUNNEL=0` (messages promotionnels) et `RUFLO_NO_AUTO_ENABLE=1` (activation automatique au premier lancement).
4. Pour une tâche simple et courte : un seul agent suffit et coûte moins cher.
</details>

---

## 7. Désinstallation

Supprimer : `.claude/helpers/`, `.claude/agents/`, `.claude/commands/`, les skills Ruflo de `.claude/skills/`, `.claude/settings.json` (ou ses sections Ruflo), `.mcp.json`, `CLAUDE.md`, `.claude-flow/`, `.swarm/`. Puis désinstaller le CLI : `npm uninstall -g ruflo`.

*Références : dépôt officiel github.com/ruvnet/ruflo (README, USERGUIDE) ; rapport d'audit interne `audit-securite-ruflo.md` (18/12/2026).*
