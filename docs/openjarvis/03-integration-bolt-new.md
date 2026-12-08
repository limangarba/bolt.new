# Intégration d'OpenJarvis et d'Ollama dans bolt.new

## 1. Objectif

Par défaut, bolt.new utilise Claude via l'API Anthropic : chaque requête est payante et le code produit transite par un service cloud. Cette intégration permet d'utiliser **un modèle installé sur votre PC**, servi par OpenJarvis ou directement par Ollama.

| Critère                | Claude (par défaut)          | Modèle local (OpenJarvis / Ollama)         |
| ---------------------- | ---------------------------- | ------------------------------------------ |
| Coût par requête       | Payant (clé API)             | Gratuit après installation                 |
| Confidentialité        | Données envoyées à Anthropic | Données restent sur le PC                  |
| Connexion Internet     | Indispensable                | Inutile une fois le modèle téléchargé      |
| Qualité du code généré | Très élevée                  | Correcte à bonne selon la taille du modèle |
| Matériel               | Aucun                        | 16 Go de RAM conseillés, GPU recommandé    |

## 2. Ce qui a été modifié dans le code

| Fichier                              | Modification                                                                                       |
| ------------------------------------ | -------------------------------------------------------------------------------------------------- |
| `app/lib/.server/llm/model.ts`       | Choix du fournisseur via `LLM_PROVIDER` (`anthropic`, `ollama`, `openjarvis`, `openai-compatible`) |
| `app/lib/.server/llm/stream-text.ts` | Utilise le fournisseur choisi. L'en-tête propre à Anthropic n'est envoyé qu'à Anthropic.           |
| `app/lib/.server/llm/api-key.ts`     | Supprimé (logique intégrée à `model.ts`)                                                           |
| `worker-configuration.d.ts`          | Déclaration des nouvelles variables d'environnement                                                |
| `app/lib/.server/llm/model.spec.ts`  | 6 tests unitaires                                                                                  |
| `package.json`                       | Ajout de `@ai-sdk/openai` (version 0.0.44, compatible avec `ai` 3.3)                               |
| `CONTRIBUTING.md`                    | Documentation des variables (en anglais)                                                           |

Le comportement par défaut ne change pas : sans `LLM_PROVIDER`, bolt.new continue d'utiliser Claude.

## 3. Variables d'environnement

À placer dans le fichier `.env.local`, à la racine du projet :

| Variable             | Valeurs                                                            | Défaut                                                                         |
| -------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `LLM_PROVIDER`       | `anthropic`, `ollama`, `openjarvis`, `openai-compatible`           | `anthropic`                                                                    |
| `LOCAL_LLM_BASE_URL` | Adresse du serveur local                                           | Ollama : `http://localhost:11434/v1` ; OpenJarvis : `http://localhost:8000/v1` |
| `LOCAL_LLM_MODEL`    | Nom du modèle                                                      | `qwen3:8b`                                                                     |
| `LOCAL_LLM_API_KEY`  | Clé, uniquement si OpenJarvis est protégé par `OPENJARVIS_API_KEY` | aucune                                                                         |
| `ANTHROPIC_MODEL`    | Autre modèle Claude                                                | `claude-3-5-sonnet-20240620`                                                   |

## 4. Mise en œuvre pas à pas

### Option A : via OpenJarvis

```powershell
# 1. Contexte suffisant pour le long prompt système de bolt.new
setx OLLAMA_CONTEXT_LENGTH 16384     # puis redémarrer Ollama

# 2. Démarrer OpenJarvis en mode « moteur direct » (sans agent, plus rapide pour le code)
jarvis serve --host 127.0.0.1 --port 8000 --engine ollama --model qwen3:14b --agent ""
```

`.env.local` :

```
LLM_PROVIDER=openjarvis
LOCAL_LLM_MODEL=qwen3:14b
```

### Option B : directement via Ollama (plus simple)

```powershell
ollama pull qwen3:14b
```

`.env.local` :

```
LLM_PROVIDER=ollama
LOCAL_LLM_MODEL=qwen3:14b
```

### Lancer bolt.new

```powershell
pnpm install
pnpm run dev
```

Ouvrez l'adresse affichée (en général `http://localhost:5173`).

### Vérifications rapides

```powershell
# le serveur OpenJarvis répond-il ?
curl http://127.0.0.1:8000/health
curl http://127.0.0.1:8000/v1/models

# Ollama répond-il ?
curl http://localhost:11434/v1/models
```

## 5. Quelle option choisir ?

| Besoin                                                                                     | Option conseillée                                                                                         |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Générer du code dans bolt.new uniquement                                                   | **B (Ollama)** : moins de composants, latence plus faible                                                 |
| Suivre les économies réalisées (`/dashboard`), mutualiser un serveur pour plusieurs outils | **A (OpenJarvis)**                                                                                        |
| Partager un modèle sur le réseau du cabinet                                                | **A**, avec `--host 0.0.0.0` et une clé (`jarvis auth generate-key`), renseignée dans `LOCAL_LLM_API_KEY` |

## 6. Limites

1. **Qualité :** bolt.new demande au modèle de respecter un format précis (« artifacts », actions shell et fichiers). Les modèles de moins de 14 milliards de paramètres le respectent mal. Visez `qwen3:14b` ou plus.
2. **Contexte :** sans `OLLAMA_CONTEXT_LENGTH` d'au moins 16 384, le prompt système est tronqué sans message d'erreur et les résultats se dégradent fortement.
3. **Déploiement :** `localhost` n'est accessible que si bolt.new tourne sur votre PC (`pnpm run dev`). Une version déployée sur Cloudflare ne peut pas joindre un modèle installé sur votre ordinateur.
4. **Tests réalisés :** tests unitaires, vérification des types et test de bout en bout du streaming contre un serveur OpenAI simulé. L'intégration n'a pas encore été testée avec un vrai modèle sur Windows : faites un essai sur votre machine.
