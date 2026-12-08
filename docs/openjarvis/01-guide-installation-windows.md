# Guide d'installation d'OpenJarvis sous Windows

**Public :** consultants, comptables, responsables administratifs (niveau intermédiaire)
**Durée :** 15 à 30 minutes, plus le téléchargement des modèles
**Version de référence :** dépôt `open-jarvis/OpenJarvis`, branche `main` (décembre 2026)

---

## 1. Avant de commencer

### 1.1 Configuration matérielle conseillée

Le projet ne publie pas de minimum officiel. Les valeurs ci-dessous sont des recommandations pratiques, fondées sur les modèles proposés par la documentation (`qwen3.5:4b` sur processeur, `qwen3.5:9b` ou plus avec carte graphique).

| Élément             | Minimum utilisable          | Recommandé                                       |
| ------------------- | --------------------------- | ------------------------------------------------ |
| Système             | Windows 10 (64 bits) à jour | Windows 11                                       |
| Mémoire vive (RAM)  | 8 Go                        | 16 Go ou plus                                    |
| Espace disque libre | 15 Go                       | 40 Go (plusieurs modèles)                        |
| Carte graphique     | Facultative                 | NVIDIA avec 8 Go de VRAM ou plus                 |
| Modèle conseillé    | `qwen3.5:4b`                | `qwen3.5:9b` (ou `qwen3:14b` avec 16 Go de VRAM) |

> **Astuce :** avec 8 Go de RAM, fermez le navigateur et les autres logiciels lourds pendant l'utilisation : le modèle occupe à lui seul 3 à 5 Go.

### 1.2 Ce qui sera installé

L'installateur officiel installe automatiquement :

- **uv** : le gestionnaire d'environnements Python ;
- **Python 3.11 ou plus** dans un environnement isolé ;
- **Ollama** : le moteur qui fait tourner les modèles sur votre PC ;
- un **premier modèle** de langage ;
- la commande **`jarvis`**.

L'extension Rust et les modèles plus gros continuent de se télécharger en arrière-plan après l'installation.

---

## 2. Choisir sa méthode d'installation

| Méthode                               | Pour qui                    | Avantages                                           | Limites                                |
| ------------------------------------- | --------------------------- | --------------------------------------------------- | -------------------------------------- |
| **A. Application de bureau** (.exe)   | Utilisateurs non techniques | Aucune commande à taper                             | Moins de contrôle sur la configuration |
| **B. Script PowerShell** (recommandé) | Niveau intermédiaire        | Installation complète, commande `jarvis` disponible | Nécessite PowerShell                   |
| **C. WSL2 (Linux sous Windows)**      | Utilisateurs avancés        | Compatibilité maximale, outils Linux                | Installation plus longue               |

---

## 3. Méthode A : application de bureau

1. Ouvrez <https://github.com/open-jarvis/OpenJarvis/releases/latest>.
2. Dans la section **Assets**, téléchargez le fichier `.exe`.
3. Lancez-le. Si Windows SmartScreen affiche « Windows a protégé votre ordinateur », cliquez sur **Informations complémentaires**, puis **Exécuter quand même**, uniquement si le fichier provient bien de la page GitHub officielle.
4. Suivez l'assistant, puis ouvrez **OpenJarvis** depuis le menu Démarrer.

---

## 4. Méthode B : script PowerShell (recommandée)

### Étape 1 : lire le script avant de l'exécuter (bonne pratique de sécurité)

La commande d'installation exécute un script téléchargé sur Internet. Lisez-le d'abord :

```powershell
irm https://open-jarvis.github.io/OpenJarvis/install.ps1 | Out-File "$env:USERPROFILE\Desktop\install-openjarvis.ps1"
notepad "$env:USERPROFILE\Desktop\install-openjarvis.ps1"
```

Vérifiez que le script ne télécharge rien depuis des domaines inconnus (seuls `github.com`, `astral.sh` (uv) et `ollama.com` sont attendus).

### Étape 2 : lancer l'installation

1. Ouvrez le menu Démarrer, tapez **PowerShell**, cliquez sur **Windows PowerShell** (pas besoin du mode administrateur).
2. Collez :

```powershell
irm https://open-jarvis.github.io/OpenJarvis/install.ps1 | iex
```

3. Si PowerShell refuse d'exécuter des scripts (« l'exécution de scripts est désactivée »), autorisez-les pour votre seul compte puis relancez :

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

4. Patientez (environ 3 minutes avec une bonne connexion, davantage selon le débit). **Fermez puis rouvrez PowerShell** à la fin, pour que la commande `jarvis` soit reconnue.

### Étape 3 : vérifier l'installation

```powershell
jarvis doctor
```

Cette commande affiche l'état de chaque composant (moteur, modèles, extension Rust). Tout doit être vert ou « OK ». Un composant « en cours de téléchargement » est normal juste après l'installation.

### Étape 4 : détecter le matériel et générer la configuration

```powershell
jarvis init
```

OpenJarvis détecte votre processeur, votre RAM et votre carte graphique, puis écrit le fichier `C:\Users\<vous>\.openjarvis\config.toml` avec des réglages adaptés.

### Étape 5 : télécharger le modèle adapté à votre PC

```powershell
# PC avec 8 Go de RAM, sans carte graphique
jarvis model pull qwen3.5:4b

# PC avec 16 Go de RAM et/ou carte graphique NVIDIA
jarvis model pull qwen3.5:9b

# Liste des modèles installés
jarvis model list
```

### Étape 6 : premier essai

```powershell
jarvis ask "Explique en trois points ce qu'est la TVA."
jarvis            # conversation interactive (Ctrl+C pour quitter)
jarvis gui        # interface dans le navigateur
```

---

## 5. Méthode C : WSL2 (utilisateurs avancés)

1. Dans PowerShell **en administrateur** : `wsl --install`, puis redémarrez le PC.
2. Ouvrez **Ubuntu** depuis le menu Démarrer et créez votre utilisateur Linux.
3. Dans Ubuntu :

```bash
curl -fsSL https://open-jarvis.github.io/OpenJarvis/install.sh | bash
jarvis doctor
```

Vos fichiers Windows sont accessibles sous `/mnt/c/Users/<vous>/`.

---

## 6. Réglage indispensable : la taille du contexte

Par défaut, Ollama limite la quantité de texte que le modèle peut lire en une fois. Pour l'analyse de documents juridiques ou l'intégration avec bolt.new, augmentez-la :

```powershell
setx OLLAMA_CONTEXT_LENGTH 16384
```

Puis quittez Ollama (icône près de l'horloge, clic droit, **Quit Ollama**) et relancez-le. Sur un PC à 8 Go de RAM, utilisez plutôt `8192`.

---

## 7. Lancer le serveur API (pour bolt.new ou d'autres logiciels)

OpenJarvis fournit une API compatible OpenAI :

```powershell
# installation des dépendances du serveur (une seule fois, depuis le dossier source)
uv sync --extra server

# démarrage, accessible uniquement depuis votre PC
jarvis serve --host 127.0.0.1 --port 8000 --engine ollama --model qwen3.5:9b
```

Points d'accès utiles :

| Adresse                                     | Rôle                                    |
| ------------------------------------------- | --------------------------------------- |
| `http://127.0.0.1:8000/health`              | Vérifie que le moteur répond            |
| `http://127.0.0.1:8000/v1/models`           | Liste les modèles disponibles           |
| `http://127.0.0.1:8000/v1/chat/completions` | Conversation (format OpenAI)            |
| `http://127.0.0.1:8000/dashboard`           | Tableau de bord des économies réalisées |

> **Sécurité :** n'utilisez `--host 0.0.0.0` (accès depuis le réseau local) qu'avec une clé d'API : `jarvis auth generate-key`. Le serveur refuse d'ailleurs de démarrer sur le réseau sans clé.

---

## 8. Dépannage

| Symptôme                                               | Cause probable                   | Solution                                                     |
| ------------------------------------------------------ | -------------------------------- | ------------------------------------------------------------ |
| `jarvis` n'est pas reconnu                             | PowerShell n'a pas été rouvert   | Fermer et rouvrir PowerShell                                 |
| « L'exécution de scripts est désactivée »              | Stratégie d'exécution Windows    | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`        |
| Réponses très lentes                                   | Modèle trop gros pour la machine | Passer à `qwen3.5:4b`                                        |
| Le PC se fige                                          | RAM saturée                      | Fermer les autres logiciels, réduire `OLLAMA_CONTEXT_LENGTH` |
| `jarvis doctor` signale Ollama absent                  | Ollama arrêté                    | Lancer Ollama depuis le menu Démarrer                        |
| Réponses tronquées ou incohérentes sur de longs textes | Contexte trop court              | Voir la section 6                                            |
| `jarvis serve` refuse de démarrer                      | Extra `server` non installé      | `uv sync --extra server`                                     |
| Les PDF ne sont pas indexés                            | Module PDF absent                | `uv sync --extra memory-pdf`                                 |

---

## 9. Désinstallation

1. Supprimez le dossier `C:\Users\<vous>\.openjarvis` (configuration et mémoire documentaire).
2. Désinstallez **Ollama** depuis _Paramètres > Applications_. Les modèles se trouvent dans `C:\Users\<vous>\.ollama`, à supprimer pour libérer l'espace disque.
3. Supprimez l'environnement d'OpenJarvis (dossier indiqué à la fin de l'installation).

---

_Sources : README et documentation du dépôt `open-jarvis/OpenJarvis` (`docs/getting-started/quickstart.md`, `docs/user-guide/cli.md`, `docs/deployment/api-server.md`). Les seuils matériels du §1.1 sont des recommandations de Smart Consulting, pas des valeurs officielles du projet._
