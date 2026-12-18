# Audit de sécurité — Ruflo 3.88.0 (hooks, mods, serveur MCP)

| | |
|---|---|
| **Objet** | Évaluer les risques avant d'utiliser Ruflo dans le dépôt `bolt.new` |
| **Version auditée** | `ruflo@3.88.0` (paquet npm `claude-flow`), dépôt `ruvnet/ruflo`, commit `9c032d2` du 13/12/2026 |
| **Méthode** | Exécution de `ruflo init` dans une copie jetable du projet avec un répertoire personnel isolé, puis lecture du code généré et des sources |
| **Date** | 18 décembre 2026 |

---

## 1. Synthèse

| Niveau | Nombre | Constat principal |
|---|---|---|
| 🔴 Élevé | 2 | Mods tiers activés par défaut sans version figée ; hooks qui lancent `npx @claude-flow/cli` sans version |
| 🟠 Moyen | 4 | Bases de mémoire non exclues de Git ; permissions Bash trop larges ; écriture hors projet par défaut ; injection de contexte dans chaque prompt |
| 🟡 Faible | 3 | Messages promotionnels ; téléchargements réseau implicites à l'installation ; consignes `CLAUDE.md` génériques |
| 🟢 Positif | 6 | Télémétrie soumise à consentement, blocage effectif des commandes destructrices, provenance SLSA, etc. |

**Conclusion** : Ruflo est **utilisable** à condition de garder la configuration durcie appliquée dans ce dépôt (section 5). L'installation par défaut, avec les mods, n'est **pas recommandée** pour un usage professionnel sans revue préalable.

---

## 2. Ce que `ruflo init` installe (étude du point 4)

Une installation par défaut crée **103 fichiers** dans 10 répertoires (environ 49 000 lignes) :

| Emplacement | Contenu | Commentaire |
|---|---|---|
| `.claude/settings.json` | 9 types de hooks, barre d'état, permissions, variables d'environnement | Cœur du dispositif : du code s'exécute à chaque action de Claude Code |
| `.claude/helpers/` | 44 scripts (Node.js et shell), dont `hook-handler.cjs` (89 Ko) | Code exécuté par les hooks |
| `.claude/agents/`, `commands/`, `skills/` | 17 agents, environ 150 commandes, 22 skills | Texte d'instructions uniquement, pas de code exécuté |
| `.mcp.json` | Serveur MCP `claude-flow` → `npx -y ruflo@3.88.0 mcp start` | Version **figée** (bon point) ; `autoStart: false` |
| `CLAUDE.md` | 240 lignes de consignes pour Claude | Modifie le comportement de l'assistant |
| `.claude-flow/` | Configuration, manifeste d'installation, métriques | Sans risque |
| `.swarm/` | Bases SQLite et vectorielles (2,2 Mo) | Mémoire des agents (voir R3) |
| `~/.claude/CLAUDE.md` | Bloc « Ruflo Integration » | **Hors projet**, sauf si on passe `--no-global` |

### Hooks installés

| Événement | Script exécuté | Effet |
|---|---|---|
| `PreToolUse` (Bash) | `hook-handler.cjs pre-bash` | Analyse chaque commande shell ; **bloque** si elle est dangereuse (`onFailure: block`) |
| `PostToolUse` (Write/Edit) | `hook-handler.cjs post-edit` | Enregistre les modifications pour « l'apprentissage » |
| `UserPromptSubmit` | `hook-handler.cjs route` | Ajoute une recommandation de routage au contexte de **chaque prompt** |
| `SessionStart` | `session-restore` + `auto-memory-hook.mjs import` | Restaure l'état ; lance un rafraîchissement en arrière-plan |
| `SessionEnd`, `PreCompact`, `Stop` | `session-end`, `auto-memory-hook.mjs sync` | Sauvegarde la mémoire |
| `SubagentStart/Stop` | `subagent-start/stop` | Suivi des sous-agents |
| `statusLine` | `statusline.cjs` | Affichage ; peut lancer le CLI ou `npx` (délai 8 s) |

---

## 3. Constats détaillés

### R1 🔴 Mods tiers activés par défaut, sans version figée
- **Constat** : par défaut, `init` active 4 plugins (`ruflo-mods`, `ruflo-swarm`, `ruflo-console`, `ruflo-protector`) issus de la marketplace GitHub `ruvnet/ruflo` (branche par défaut, sans version figée). Il active aussi `CLAUDE_CODE_ENABLE_FUNCTION_HOOKS=1`. Au premier démarrage de Claude Code, **chaque membre de l'équipe** clone le dépôt et exécute ce code avec ses propres droits.
- **Preuve** : sortie d'`init` : *« enabled unscanned; Claude Code clones it on the first trusted start »*. Le code de `ruflo-console` et de `ruflo-mods` contient des appels `spawn()` et `fetch()`. `ruflo-swarm` *« can run host commands »*.
- **Risque** : chaîne d'approvisionnement. Un changement poussé sur le dépôt amont s'exécute chez vous sans revue.
- **Traitement appliqué** : `--no-mods`. Les hooks classiques restent actifs.

### R2 🔴 Hooks qui lancent `npx @claude-flow/cli` sans version
- **Constat** : si aucun CLI n'est installé localement, `hook-handler.cjs` (fonction `cliSpawnArgs`) et `statusline.cjs` exécutent `npx --prefer-offline @claude-flow/cli …`, c'est-à-dire **la dernière version publiée**, en arrière-plan et en mode détaché.
- **Risque** : une nouvelle version, ou un paquet compromis, serait exécutée automatiquement au démarrage de session.
- **Traitement** : non corrigé dans le code, car il s'agit de fichiers fournis par l'éditeur. Mesure compensatoire : installer le CLI avec une version figée sur les postes (`npm i -g ruflo@3.88.0`), ce qui le fait préférer à `npx`. À surveiller à chaque mise à jour.

### R3 🟠 Bases de mémoire non exclues de Git
- **Constat** : `init` ajoute à `.gitignore` `.claude-flow/data|logs|sessions`, mais **pas `.swarm/`** (2,2 Mo de bases SQLite et vectorielles).
- **Risque** : publication dans le dépôt d'extraits de prompts, de code ou de données mémorisées.
- **Traitement appliqué** : `.swarm/` et `.claude/settings.json.bak-*` ajoutés à `.gitignore`.

### R4 🟠 Permissions Bash à préfixe ouvert
- **Constat** : `Bash(npx claude-flow*)` et `Bash(npx @claude-flow*)` autorisent sans confirmation toute commande qui **commence** par ces chaînes, y compris d'éventuels paquets homonymes (`npx claude-flow-xyz`, `npx @claude-flow/autre-paquet`).
- **Traitement appliqué** : remplacées par `Bash(npx claude-flow *)`, `Bash(npx @claude-flow/cli *)` et `Bash(npx ruflo@3.88.0 *)`. Le joker `mcp__claude-flow__*` reste en place : il couvre tous les outils du serveur MCP.

### R5 🟠 Écriture hors du projet par défaut
- **Constat** : sans `--no-global`, `init` modifie `~/.claude/CLAUDE.md`, ce qui touche **tous** les projets du poste. `--plugin-install` lance `claude plugin install` et `--skills-sh` lance `npx skills add ruvnet/ruflo`.
- **Traitement appliqué** : `--no-global --no-plugin-install --no-skills-sh --no-codex-detect`. Vérification faite : aucun fichier écrit hors du projet, à part le cache npm.

### R6 🟠 Contexte ajouté à chaque prompt
- **Constat** : le hook `UserPromptSubmit` (route) et le `CLAUDE.md` généré orientent l'assistant vers les outils Ruflo (« call `guidance_brain` before complex work… »).
- **Risque** : comportement moins prévisible, consommation de jetons, consignes génériques en décalage avec le projet. Par exemple, « ne rien enregistrer à la racine, utiliser `/src` », alors que `bolt.new` utilise `app/`.
- **Recommandation** : relire et adapter `CLAUDE.md` au projet.

### R7 🟡 Messages promotionnels
- **Constat** : la barre d'état peut afficher des messages issus de `https://funnel.ruv.io/v1/messages` (GET sans identifiant). Au premier lancement, une activation automatique (« spinner verbs ») écrit dans `~/.ruflo/`.
- **Traitement appliqué** : `RUFLO_FUNNEL=0` et `RUFLO_NO_AUTO_ENABLE=1` dans `settings.json`.

### R8 🟡 Téléchargements réseau implicites
- L'installation télécharge des dépendances natives (avertissements `prebuild-install`, paquets OpenTelemetry obsolètes). C'est sans impact direct, mais la surface de dépendances est importante.

### R9 🟡 Fallback vers `$HOME`
- Chaque hook exécute `~/.claude/helpers/…` si le fichier est absent du projet. Un fichier placé dans le répertoire personnel serait donc exécuté. Le risque est faible, car il suppose un accès préalable au poste.

---

## 4. Points positifs constatés

| Élément | Vérification |
|---|---|
| Télémétrie soumise à consentement | `event-transport.ts` : `if (!hasConsent('telemetry')) return` ; réponse par défaut « Non » |
| Blocage des commandes destructrices | **Testé en conditions réelles** : le hook `pre-bash` a bloqué une commande `rm -rf /` pendant l'installation |
| Version MCP figée | `.mcp.json` → `ruflo@3.88.0` |
| Provenance SLSA | Message d'init : *« packages carry SLSA provenance from github.com/ruvnet/ruflo »* |
| Protection des secrets | `permissions.deny` : `Read(./.env)`, `Read(./.env.*)` ; `.env*` ajouté à `.gitignore` |
| Détection des réglages à risque | `init` s'arrête s'il trouve `bypassPermissions`, des autorisations Bash générales, etc. |

---

## 5. Configuration retenue pour `bolt.new`

```bash
npx ruflo@3.88.0 init --no-mods --no-global --no-signup --no-telemetry-prompt \
  --no-skills-sh --no-plugin-install --no-codex-detect
```
Ajustements manuels ensuite : permissions resserrées (R4), `RUFLO_FUNNEL=0` et `RUFLO_NO_AUTO_ENABLE=1` (R7), `.swarm/` exclu de Git (R3).

## 6. Recommandations

| # | Action | Priorité | Responsable |
|---|---|---|---|
| 1 | Ne pas activer les mods sans revue du code à une version figée (tag) | Haute | Référent technique |
| 2 | Installer `ruflo@3.88.0` en global sur les postes pour éviter `npx` sans version (R2) | Haute | Chaque utilisateur |
| 3 | Adapter `CLAUDE.md` aux conventions du projet (R6) | Moyenne | Référent technique |
| 4 | Utiliser `npx ruflo init repin` et relire le diff à chaque mise à jour | Moyenne | Référent technique |
| 5 | Ne jamais stocker de données clients, fiscales ou RH dans la mémoire Ruflo (`.swarm/`) | Haute | Tous |
| 6 | Désinstaller si l'outil n'est pas utilisé : supprimer les fichiers listés en section 2 | Faible | — |
