# Fiche d'évaluation : OpenJarvis (assistant IA local)

**Établie par :** Smart Consulting / Smart Expertise
**Date :** décembre 2026
**Objet :** évaluer l'adoption d'OpenJarvis par le cabinet et ses clients (entreprises, ONG, institutions)

---

## 1. Identification de l'outil

| Rubrique   | Information                                                                                          |
| ---------- | ---------------------------------------------------------------------------------------------------- |
| Nom        | OpenJarvis                                                                                           |
| Éditeur    | Université de Stanford (Hazy Research, Scaling Intelligence Lab), projet de recherche open source    |
| Licence    | Apache 2.0 : usage, modification et usage commercial gratuits                                        |
| Dépôt      | <https://github.com/open-jarvis/OpenJarvis>                                                          |
| Popularité | Environ 20 800 étoiles et 5 100 forks sur GitHub (décembre 2026)                                     |
| Principe   | Assistant IA qui fonctionne sur le poste de l'utilisateur et ne recourt au cloud qu'en cas de besoin |
| Systèmes   | Windows, macOS, Linux                                                                                |

## 2. Synthèse

> OpenJarvis est une solution **crédible et gratuite** pour disposer d'un assistant IA **confidentiel**, qui fonctionne sans Internet. Elle convient bien à la **recherche documentaire sur les textes de référence** et au traitement de dossiers sensibles. Sa qualité reste **inférieure aux grands modèles du cloud** et demande une **vérification humaine systématique**. **Avis : favorable pour une phase pilote de 3 mois**, limitée à un usage interne.

## 3. Analyse des forces et des faiblesses (SWOT)

| **Forces**                                                                                   | **Faiblesses**                                                                          |
| -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Confidentialité : les données clients restent sur le poste                                   | Qualité inférieure aux modèles cloud (Claude, GPT), surtout en français juridique       |
| Gratuit (pas d'abonnement ni de coût par requête)                                            | Matériel exigeant (16 Go de RAM conseillés)                                             |
| Fonctionne sans Internet (utile en cas de coupures)                                          | Projet en partie expérimental : évolutions fréquentes                                   |
| Recherche documentaire avec citation des sources                                             | Ne lit pas directement les fichiers Word ni les PDF scannés                             |
| API compatible OpenAI : s'intègre à d'autres logiciels (bolt.new, scripts)                   | Installation et maintenance demandent un minimum de compétence technique                |
| **Opportunités**                                                                             | **Menaces**                                                                             |
| Nouvelle offre Smart Expertise : installation et formation « IA confidentielle »             | Erreurs du modèle (articles ou taux inventés), risque de responsabilité professionnelle |
| Base documentaire interne interrogeable (CGI, Code du travail, CCI, OHADA)                   | Textes non mis à jour, donc réponses obsolètes                                          |
| Argument de conformité pour les ONG et les bailleurs exigeants sur la protection des données | Dépendance à un projet universitaire dont la pérennité n'est pas garantie               |
| Réduction du coût des abonnements IA                                                         | Faille de sécurité en cas d'ouverture du serveur au réseau sans clé                     |

## 4. Grille de notation

Note de 1 (insuffisant) à 5 (excellent), pondérée selon les priorités d'un cabinet de conseil.

| Critère                                    | Poids     | Note | Note pondérée | Commentaire                                                                              |
| ------------------------------------------ | --------- | ---- | ------------- | ---------------------------------------------------------------------------------------- |
| Confidentialité des données                | 25 %      | 5    | 1,25          | Traitement 100 % local possible                                                          |
| Qualité des réponses (français, juridique) | 25 %      | 3    | 0,75          | Correcte avec un modèle de 9B ou plus et des textes indexés ; vérification indispensable |
| Coût total                                 | 15 %      | 5    | 0,75          | Logiciel gratuit ; seul le matériel compte                                               |
| Facilité d'installation et d'usage         | 15 %      | 3    | 0,45          | Installateur simple, mais l'usage avancé passe par la ligne de commande                  |
| Exigences matérielles                      | 10 %      | 2    | 0,20          | 16 Go de RAM conseillés ; les postes d'entrée de gamme sont limités                      |
| Pérennité et support                       | 10 %      | 3    | 0,30          | Communauté active, sponsors solides ; pas de support commercial                          |
| **Total**                                  | **100 %** |      | **3,70 / 5**  | **Favorable sous conditions**                                                            |

## 5. Estimation des coûts

| Poste                                                | Option économique                                | Option confort                                      |
| ---------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------- |
| Logiciel (OpenJarvis, Ollama, modèles)               | 0 FCFA                                           | 0 FCFA                                              |
| Poste de travail                                     | Mise à niveau de la RAM d'un PC existant à 16 Go | PC avec carte graphique NVIDIA de 8 à 12 Go de VRAM |
| Installation et configuration                        | ½ journée de consultant                          | 1 journée (avec bibliothèque documentaire)          |
| Formation des utilisateurs                           | ½ journée                                        | 1 journée                                           |
| Maintenance (mises à jour des textes et du logiciel) | 1 h par mois                                     | 2 h par mois                                        |

_Le matériel est à chiffrer selon les prix locaux au moment de l'achat. À comparer avec le coût annuel des abonnements IA cloud par utilisateur._

## 6. Comparaison avec les solutions cloud

| Critère                       | OpenJarvis (local)                                         | Assistant IA cloud (Claude, ChatGPT…)                    |
| ----------------------------- | ---------------------------------------------------------- | -------------------------------------------------------- |
| Confidentialité               | Excellente                                                 | Dépend des conditions contractuelles                     |
| Qualité d'analyse             | Moyenne à bonne                                            | Très bonne                                               |
| Coût récurrent                | Nul                                                        | Abonnement mensuel ou paiement à l'usage                 |
| Internet requis               | Non                                                        | Oui                                                      |
| Mise à jour des connaissances | Manuelle (indexation des textes)                           | Automatique, mais sans garantie sur les textes nigériens |
| Usage recommandé              | Dossiers confidentiels, recherche dans les textes internes | Rédaction, analyse complexe, données non sensibles       |

**Recommandation :** utiliser les deux outils de façon **complémentaire**. OpenJarvis traite les données sensibles, le cloud les tâches de rédaction et d'analyse sur des données anonymisées.

## 7. Risques et mesures de maîtrise

| Risque                                | Probabilité      | Impact | Mesure de maîtrise                                                                                             |
| ------------------------------------- | ---------------- | ------ | -------------------------------------------------------------------------------------------------------------- |
| Réponse erronée transmise à un client | Moyenne          | Élevé  | Vérification obligatoire dans le texte officiel ; mention « à vérifier » sur toute production de l'IA          |
| Textes obsolètes                      | Élevée           | Moyen  | Mise à jour de la bibliothèque à chaque loi de finances ; responsable désigné                                  |
| Accès non autorisé au serveur         | Faible           | Élevé  | Serveur limité au poste (`127.0.0.1`) ; clé d'API obligatoire en réseau                                        |
| Installation de scripts malveillants  | Faible           | Élevé  | Lecture du script avant exécution ; téléchargement depuis le dépôt officiel uniquement                         |
| Arrêt du projet                       | Faible à moyenne | Moyen  | Les modèles et Ollama restent utilisables indépendamment ; les textes indexés restent en possession du cabinet |
| Perte de la base documentaire         | Faible           | Moyen  | Sauvegarde mensuelle de `C:\TextesNiger` et de `~\.openjarvis`                                                 |

## 8. Plan pilote proposé (3 mois)

| Phase            | Durée           | Actions                                                                                                           | Livrable                                           |
| ---------------- | --------------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| 1. Installation  | Semaine 1       | Installer sur 1 ou 2 postes ; configuration « Recherche juridique Niger »                                         | Poste opérationnel                                 |
| 2. Bibliothèque  | Semaines 2 et 3 | Collecter et indexer le CGI, la LF en vigueur, le Code du travail, la CCI 2022, les textes CNSS, OHADA, SYSCOHADA | Base documentaire indexée                          |
| 3. Validation    | Semaine 4       | Batterie de 20 questions à réponse connue ; mesure du taux de réponses justes                                     | Rapport de validation                              |
| 4. Usage encadré | Mois 2 et 3     | Usage interne sur des recherches réelles, avec journal des erreurs                                                | Journal d'usage                                    |
| 5. Décision      | Fin du mois 3   | Bilan : qualité, gain de temps, incidents                                                                         | Décision : généralisation, offre client ou abandon |

**Indicateurs de réussite :**

- au moins 80 % de réponses justes avec une source correcte sur la batterie de validation ;
- au moins 30 minutes gagnées par recherche documentaire complexe ;
- aucune réponse non vérifiée transmise à un client.

## 9. Conclusion et avis

| Usage                                                        | Avis                                          |
| ------------------------------------------------------------ | --------------------------------------------- |
| Recherche interne dans les textes de référence               | **Favorable** (pilote)                        |
| Traitement de données confidentielles de clients             | **Favorable** avec un serveur limité au poste |
| Production de livrables envoyés aux clients sans relecture   | **Défavorable**                               |
| Offre de service Smart Expertise (installation et formation) | **À étudier** après le pilote                 |

---

_Fiche établie à partir de la documentation publique du projet (README, guides `quickstart`, `cli`, `api-server`, `memory`). Les notes et les estimations sont des appréciations professionnelles de Smart Consulting, à actualiser après la phase pilote._
