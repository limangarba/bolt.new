# Bibliothèque de 30 prompts métier
## Fiscalité, paie, CNSS, SYSCOHADA, ONG et gestion de cabinet — contexte Niger

*Smart Expertise — Version 1.0 — Décembre 2026*

---

## Mode d'emploi

1. **Remplacez tout ce qui est entre crochets** `[ ]` par vos informations.
2. **Anonymisez avant de coller** : pas de nom de client, de NIF, de numéro CNSS, de RIB ni de salaire nominatif. Remplacez par « Société A », « Salarié 1 », etc.
3. **Fournissez le texte de loi** quand le prompt le demande. Les assistants ne connaissent pas de façon fiable le CGI du Niger, la loi de finances de l'année ni les textes CNSS à jour.
4. **Vérifiez tout** : chiffres, articles, comptes. Le professionnel reste responsable du document signé.
5. Les prompts fonctionnent avec ChatGPT, Claude, Gemini ou Copilot, en version gratuite.

### Bloc de sécurité à ajouter à la fin de chaque prompt

> *Règles : n'invente aucun chiffre, taux, seuil ni article de loi. Si une information manque, pose-moi la question. Si tu n'es pas certain d'un point juridique ou fiscal, écris « À VÉRIFIER » et explique pourquoi. Termine par la liste des points que je dois contrôler avant d'utiliser ce document.*

---

## Sommaire

| Famille | Prompts |
|---|---|
| A. Fiscalité | 1 à 5 |
| B. Paie et ITS | 6 à 10 |
| C. CNSS et obligations sociales | 11 à 15 |
| D. Comptabilité SYSCOHADA et audit | 16 à 20 |
| E. ONG et associations | 21 à 25 |
| F. Conseil, RH et gestion du cabinet | 26 à 30 |

---

## A. FISCALITÉ

### Prompt 1 — Note fiscale structurée
```
Tu es un conseiller fiscal expérimenté, spécialiste de la fiscalité nigérienne.
Contexte : mon client est [forme juridique, secteur d'activité, régime d'imposition].
Il me pose la question suivante : [question].
Voici les extraits des textes applicables que je te fournis : [coller les articles du CGI / de la loi de finances].
Consigne : rédige une note fiscale en 5 parties : 1) Faits, 2) Question posée, 3) Textes applicables (uniquement ceux fournis), 4) Analyse, 5) Conclusion et recommandations.
Format : 2 pages maximum, ton professionnel, vouvoiement, références des articles entre parenthèses.
[Bloc de sécurité]
```

### Prompt 2 — Analyse d'une loi de finances pour un client
```
Tu es fiscaliste. Voici les dispositions de la loi de finances [année] que je te fournis : [coller le texte ou les extraits].
Mon client : [secteur, chiffre d'affaires approximatif, régime, nombre de salariés, activités particulières : importation, BTP, mines, etc.].
Consigne : identifie uniquement les mesures qui le concernent. Pour chacune : la mesure, l'article, l'impact probable (hausse ou baisse de charge, nouvelle obligation), la date d'entrée en vigueur, l'action à mener.
Format : tableau à 6 colonnes, puis un résumé de 5 lignes pour le dirigeant.
[Bloc de sécurité]
```

### Prompt 3 — Projet de réponse à une notification de redressement
```
Tu es un conseiller fiscal chargé de défendre un contribuable devant l'administration fiscale nigérienne.
Voici la notification reçue (anonymisée) : [coller les chefs de redressement, bases, montants].
Voici les éléments de faits et pièces dont nous disposons : [liste].
Voici les textes que j'estime applicables : [articles du CGI, du Livre des procédures fiscales].
Consigne :
1) Classe les chefs de redressement en trois groupes : contestables sur la forme, contestables sur le fond, à accepter.
2) Pour chaque chef contestable, propose un argumentaire fondé uniquement sur les textes fournis et les pièces listées.
3) Rédige le projet de lettre de réponse, avec un ton ferme et courtois.
4) Liste les délais et vices de procédure que je dois vérifier.
[Bloc de sécurité]
```

### Prompt 4 — Calendrier fiscal personnalisé
```
Tu es assistant d'un cabinet fiscal au Niger.
Voici la liste des obligations fiscales de mon client et leurs échéances, que je te fournis : [liste des impôts et dates : TVA, ITS, acomptes IS, retenues à la source, patente, DSF, etc.].
Consigne : construis un calendrier mensuel sur 12 mois (janvier à décembre [année]), avec pour chaque mois : obligation, date limite, pièces à préparer, responsable [nom du poste].
Format : tableau, puis un modèle de rappel WhatsApp de 3 lignes à envoyer au client 5 jours avant chaque échéance.
N'ajoute aucune obligation que je n'ai pas listée ; si tu penses qu'il en manque une, signale-la séparément comme « À VÉRIFIER ».
```

### Prompt 5 — Expliquer un impôt à un dirigeant non spécialiste
```
Tu es formateur en fiscalité. Explique à un dirigeant de PME nigérienne, sans formation comptable, le fonctionnement de [la TVA / l'ITS / les retenues à la source / la DSF].
Appuie-toi sur ces éléments que je te fournis : [règles, taux, échéances].
Format : 1) une comparaison avec la vie quotidienne, 2) le mécanisme en 5 étapes, 3) un exemple chiffré simple avec des montants fictifs, 4) les 3 erreurs les plus coûteuses, 5) ce que le dirigeant doit transmettre à son comptable chaque mois.
Maximum une page, langage simple.
[Bloc de sécurité]
```

---

## B. PAIE ET ITS

### Prompt 6 — Concevoir un tableau de contrôle de paie Excel
```
Tu es un expert Excel spécialisé en paie.
Je veux construire un tableau de contrôle de paie pour une entreprise au Niger.
Colonnes disponibles : [matricule, salaire de base, ancienneté, primes imposables, primes non imposables, avantages en nature, heures supplémentaires, situation de famille, nombre d'enfants].
Paramètres que je saisirai moi-même dans un onglet « Paramètres » : taux et plafond CNSS part salariale et patronale, barème ITS, abattements, taux de la taxe d'apprentissage.
Consigne : propose la structure des onglets, les formules Excel de chaque colonne calculée (brut, base CNSS plafonnée, cotisations, base imposable, ITS selon barème par tranches, net à payer, charges patronales) et 5 contrôles automatiques (mise en forme conditionnelle) pour détecter les anomalies.
Utilise RECHERCHEX ou des références aux cellules de l'onglet Paramètres, jamais de taux écrit en dur.
```

### Prompt 7 — Détection d'anomalies dans un journal de paie
```
Tu es auditeur de paie.
Voici un extrait anonymisé du journal de paie de [mois] : [coller le tableau : Salarié 1, Salarié 2…].
Voici celui du mois précédent : [coller].
Consigne : compare les deux mois et liste toutes les variations supérieures à [10] %, les salariés apparus ou disparus, les primes inhabituelles, les nets supérieurs aux bruts, les doublons de matricule et toute incohérence.
Format : tableau « Salarié / Rubrique / Mois N-1 / Mois N / Écart / Explication possible / Question à poser ».
Ne conclus pas à une fraude : formule des hypothèses à vérifier.
```

### Prompt 8 — Note explicative du bulletin de paie
```
Tu es responsable RH. Rédige une note destinée à l'ensemble du personnel de [entreprise fictive / secteur] pour expliquer comment lire le bulletin de paie.
Rubriques présentes sur notre bulletin : [liste].
Consigne : explique chaque rubrique en une phrase simple, distingue ce qui est retenu au salarié et ce que paie l'employeur, explique pourquoi le net peut varier d'un mois à l'autre.
Format : note de service d'une page, ton bienveillant, avec un encadré « À qui s'adresser en cas de question ».
```

### Prompt 9 — Simulation du coût d'un recrutement
```
Tu es contrôleur de gestion.
Je veux estimer le coût annuel d'un recrutement au poste de [poste], catégorie [catégorie de la Convention collective], salaire de base mensuel envisagé [montant] F CFA, primes [liste et montants].
Paramètres que je te fournis : taux CNSS patronal [x %], plafond [montant], taxe d'apprentissage [x %], autres charges [liste].
Consigne : construis un tableau du coût mensuel et annuel (salaire brut, charges patronales, avantages, coût total employeur), puis compare 3 scénarios de salaire ([montant 1], [montant 2], [montant 3]).
Montre tous tes calculs ligne par ligne pour que je puisse les vérifier.
[Bloc de sécurité]
```

### Prompt 10 — Calcul des droits de fin de contrat (vérification)
```
Tu es juriste en droit du travail nigérien.
Situation (anonymisée) : salarié en [CDI/CDD], ancienneté [x ans et y mois], salaire moyen des 12 derniers mois [montant], motif de rupture [licenciement économique / faute / démission / fin de CDD], congés non pris [x jours].
Voici les articles du Code du travail et de la Convention collective que je te fournis : [coller les articles sur le préavis, l'indemnité de licenciement, les congés].
Consigne : liste les sommes dues, la formule appliquée pour chacune avec l'article de référence, puis le calcul détaillé.
Indique clairement les points où les textes fournis ne suffisent pas.
[Bloc de sécurité]
```

---

## C. CNSS ET OBLIGATIONS SOCIALES

### Prompt 11 — Courrier de demande de remise de majorations
```
Tu es conseiller social.
Rédige une lettre adressée au Directeur général de la CNSS du Niger pour demander une remise gracieuse des majorations de retard.
Faits : [période concernée, montant du principal, montant des majorations, raison du retard : difficultés de trésorerie, sinistre, changement de gestionnaire…], principal déjà réglé le [date] / plan de règlement proposé : [détails].
Format : lettre administrative avec références, objet, pièces jointes, formule de politesse ; une page ; ton respectueux et argumenté.
```

### Prompt 12 — Diagnostic de conformité sociale
```
Tu es auditeur social. Agis comme un « GPS inversé » : pose-moi des questions, une à la fois, pour réaliser le diagnostic de conformité sociale d'une entreprise au Niger (immatriculation employeur et salariés, déclarations, paiements, contrats, registre de l'employeur, visites médicales, délégués du personnel, règlement intérieur, affichages obligatoires).
Attends ma réponse avant de poser la question suivante. Après 15 questions maximum, produis un tableau « Point contrôlé / Situation / Niveau de risque (faible, moyen, élevé) / Action corrective / Délai ».
```

### Prompt 13 — Note d'alerte au dirigeant sur les risques sociaux
```
Tu es conseiller du dirigeant.
Constat de l'audit : [liste des manquements : salariés non déclarés, cotisations impayées depuis x mois, absence de contrats écrits…].
Consigne : rédige une note d'alerte confidentielle d'une page qui explique, sans dramatiser, les risques encourus (financiers, pénaux, sociaux, réputation), puis propose un plan de régularisation en 3 étapes avec un calendrier.
Pour les sanctions, appuie-toi uniquement sur ces textes : [coller]. Sinon, écris « sanction à vérifier dans les textes en vigueur ».
```

### Prompt 14 — Procédure interne de déclaration CNSS
```
Tu es rédacteur de procédures administratives.
Rédige la procédure interne « Déclaration et paiement des cotisations sociales » de [entreprise fictive].
Acteurs : [gestionnaire de paie, comptable, DAF, DG].
Étapes connues : [liste].
Format : 1) objet et champ d'application, 2) références réglementaires (laisser des emplacements « [texte à préciser] »), 3) logigramme décrit en texte, 4) tableau RACI, 5) contrôles clés, 6) pièces justificatives à archiver, 7) indicateurs de suivi.
```

### Prompt 15 — Préparer un contrôle de la CNSS
```
Tu es conseiller social. Mon client va recevoir un contrôle de la CNSS le [date] sur la période [période].
Consigne : prépare 1) la liste des documents à rassembler, 2) un rapprochement à faire entre la masse salariale comptable, les DSF/états de paie et les déclarations CNSS (avec la méthode et un modèle de tableau), 3) les 10 questions que le contrôleur posera probablement et la manière d'y répondre, 4) les droits du cotisant pendant le contrôle (à vérifier dans les textes que je fournirai : [coller si disponible]).
```

---

## D. COMPTABILITÉ SYSCOHADA ET AUDIT

### Prompt 16 — Proposer et justifier une écriture comptable
```
Tu es expert-comptable spécialiste du SYSCOHADA révisé.
Opération : [description détaillée, montants fictifs, TVA, date].
Consigne : propose l'écriture au journal (comptes SYSCOHADA à 6 chiffres, libellés, débit, crédit), justifie le choix de chaque compte, signale les retraitements de fin d'exercice éventuels (amortissement, charges à payer, produits constatés d'avance) et le traitement fiscal à vérifier.
Format : tableau d'écriture puis justification en 5 lignes maximum.
Si plusieurs traitements sont possibles, présente-les et indique celui que tu recommandes.
```

### Prompt 17 — Rédaction des notes annexes
```
Tu es expert-comptable.
Voici la balance générale anonymisée au [date] : [coller], et les informations complémentaires : [méthodes d'amortissement, engagements hors bilan, événements postérieurs].
Consigne : rédige les projets des notes annexes [préciser les numéros des notes du SYSCOHADA révisé] avec les tableaux chiffrés et les commentaires.
Vérifie que les totaux des tableaux concordent avec la balance et signale tout écart.
[Bloc de sécurité]
```

### Prompt 18 — Programme de travail d'audit
```
Tu es auditeur financier (normes ISA).
Mission : audit des comptes de [secteur / type d'entité], exercice [année]. Risques identifiés : [liste].
Consigne : rédige le programme de travail du cycle [achats-fournisseurs / ventes-clients / trésorerie / immobilisations / paie], avec pour chaque procédure : objectif d'audit (assertion), travail à réaliser, échantillonnage, pièces à obtenir, référence de la feuille de travail.
Format : tableau, puis un questionnaire de contrôle interne de 15 questions fermées (oui / non / N/A) pour ce cycle.
```

### Prompt 19 — Commentaire de gestion sur des écarts budgétaires
```
Tu es contrôleur de gestion.
Voici le tableau budget / réalisé de [période] : [coller].
Explications dont je dispose : [liste].
Consigne : calcule les écarts en valeur et en %, classe-les par importance, rédige un commentaire de gestion d'une page pour le conseil d'administration (faits marquants, causes connues, causes à investiguer, mesures correctives proposées).
Ne propose aucune cause que je n'ai pas fournie sans la marquer « hypothèse ».
```

### Prompt 20 — Formules de rapprochement bancaire automatisé
```
Tu es un expert Excel en comptabilité.
J'ai deux onglets : « Banque » (date, libellé, référence, débit, crédit) et « Compte 521 » (date, n° pièce, libellé, débit, crédit).
Consigne : propose les formules Excel pour rapprocher automatiquement les opérations par montant et date (tolérance de [3] jours), marquer les opérations rapprochées, isoler les suspens des deux côtés, et produire l'état de rapprochement final au format classique (solde banque, opérations non enregistrées, solde comptable).
Explique chaque formule en une phrase.
```

---

## E. ONG ET ASSOCIATIONS

### Prompt 21 — Clarifier un projet par questions successives
```
Tu es un expert en montage de projets pour les ONG au Niger.
Je veux soumettre un projet à [bailleur]. Pose-moi des questions une par une (problème, cible, zone, partenaires, activités, résultats, budget, durée, risques, durabilité). Attends ma réponse avant de passer à la suivante.
Après 12 questions maximum, rédige la synthèse du projet en une page et liste les informations encore manquantes.
```

### Prompt 22 — Cadre logique
```
Tu es spécialiste en gestion axée sur les résultats.
Voici les éléments de mon projet : [objectif général, objectifs spécifiques, activités, données de base disponibles].
Consigne : construis le cadre logique (logique d'intervention, indicateurs objectivement vérifiables SMART, sources de vérification, hypothèses) au format tableau.
N'invente aucune valeur de référence ni cible chiffrée : laisse « [valeur à renseigner] » quand je ne l'ai pas fournie.
```

### Prompt 23 — Rapport narratif au bailleur
```
Tu es responsable suivi-évaluation d'une ONG.
Période : [période]. Activités réalisées et données : [coller]. Difficultés : [liste]. Témoignages : [anonymisés].
Consigne : rédige le rapport narratif selon le canevas du bailleur suivant : [coller le canevas]. Mets en évidence l'écart entre prévu et réalisé avec un tableau, explique les écarts, présente les leçons apprises et les perspectives.
Tous les chiffres doivent provenir des données fournies.
```

### Prompt 24 — Manuel de procédures administratives et financières
```
Tu es consultant en gouvernance des ONG.
ONG : [taille, nombre de salariés, bailleurs, nombre de bureaux].
Consigne : propose le sommaire détaillé d'un manuel de procédures administratives, financières et comptables (gouvernance, achats et passation de marchés, trésorerie, caisse, immobilisations, paie, missions et per diem, clôture comptable, reporting bailleurs, archivage, lutte contre la fraude).
Puis rédige entièrement la section [préciser], avec acteurs, étapes, seuils (laisser « [seuil à fixer] »), contrôles et formulaires associés.
```

### Prompt 25 — Préparer un audit de projet financé
```
Tu es auditeur de projets financés par des bailleurs.
Le projet [description] va être audité sur la période [période]. Exigences du bailleur : [coller la clause d'audit / les règles d'éligibilité].
Consigne : liste les 20 points que l'auditeur va contrôler, les pièces justificatives attendues pour chaque catégorie de dépense, les dépenses à risque d'inéligibilité, et une checklist d'auto-contrôle à remplir avant l'arrivée de l'auditeur.
```

---

## F. CONSEIL, RH ET GESTION DU CABINET

### Prompt 26 — Offre technique et financière
```
Tu es directeur d'un cabinet de conseil en fiscalité, comptabilité et RH au Niger.
Voici les termes de référence (TDR) : [coller].
Nos atouts : [références, équipe, outils].
Consigne : rédige l'offre technique : 1) compréhension de la mission, 2) méthodologie détaillée par phase, 3) chronogramme, 4) composition de l'équipe et rôles, 5) livrables. Puis propose la structure de l'offre financière (jours-homme par profil, taux journalier [à renseigner], frais remboursables).
Respecte strictement l'ordre et les critères d'évaluation des TDR.
```

### Prompt 27 — Contrat de travail (projet)
```
Tu es juriste en droit du travail nigérien.
Rédige un projet de contrat de travail à durée [indéterminée / déterminée de x mois] pour le poste de [poste], catégorie [x], lieu [ville], salaire [montant], période d'essai [durée], horaires [x].
Appuie-toi uniquement sur les articles du Code du travail (loi n° 2012-45) et de la Convention collective interprofessionnelle que je te fournis : [coller].
N'utilise aucune notion du droit français. Ajoute en fin de document la liste des clauses à faire valider par un juriste.
```

### Prompt 28 — Fiche de poste et grille d'entretien annuel
```
Tu es consultant RH.
Poste : [intitulé], rattachement [supérieur], missions principales : [liste].
Consigne : rédige 1) la fiche de poste (finalité, missions, activités, compétences techniques et comportementales, indicateurs de performance), 2) la grille d'entretien annuel correspondante avec 5 objectifs SMART, une échelle d'évaluation de 1 à 4 et une section « besoins de formation ».
```

### Prompt 29 — Support de formation
```
Tu es formateur professionnel pour adultes.
Thème : [thème], public : [profil], durée : [x heures], niveau : [débutant / confirmé].
Consigne : produis 1) les objectifs pédagogiques (verbes d'action), 2) le déroulé minute par minute, 3) le contenu des diapositives (titre + 3 à 5 puces chacune), 4) 2 études de cas nigériennes fictives avec corrigé, 5) un QCM de 10 questions avec réponses, 6) une fiche d'évaluation à chaud.
```

### Prompt 30 — Publication LinkedIn ou blog d'expertise
```
Tu es rédacteur spécialisé en fiscalité et RH, pour un public de dirigeants et de comptables au Niger.
Sujet : [ex. : les nouveautés de la loi de finances, les erreurs de paie les plus fréquentes]. Points clés que je veux transmettre : [liste].
Consigne : rédige une publication LinkedIn de 200 à 250 mots : une première phrase accrocheuse, 3 à 5 points concrets, une conclusion avec une question pour susciter les commentaires, 3 hashtags.
Ton professionnel et direct, sans emojis excessifs, sans formules creuses. N'ajoute aucun fait que je n'ai pas fourni.
```

---

## Checklist de vérification avant usage d'un document produit avec l'IA

| # | Contrôle | ✓ |
|---|---|---|
| 1 | Aucun nom de client, NIF, numéro CNSS, RIB ou salaire nominatif n'a été transmis | ☐ |
| 2 | Chaque article de loi cité existe et a été vérifié dans le texte en vigueur | ☐ |
| 3 | Chaque taux, seuil et plafond a été vérifié (loi de finances de l'année, textes CNSS) | ☐ |
| 4 | Tous les calculs ont été refaits (Excel ou calculatrice) | ☐ |
| 5 | Les comptes SYSCOHADA sont conformes au plan comptable révisé | ☐ |
| 6 | Aucune notion de droit étranger (français notamment) ne s'est glissée | ☐ |
| 7 | Les points marqués « À VÉRIFIER » ont tous été traités | ☐ |
| 8 | Le document a été relu et adapté au ton et à la situation du client | ☐ |
| 9 | Le professionnel signataire assume le contenu final | ☐ |
