# Historique des versions — StoneTroopers - Planning

Site : https://pascalgir.github.io/stonetroopers/
Version actuelle : **3.41.10** (10 décembre 2026)

Numérotation : le premier chiffre change lors d'une refonte importante, le second pour chaque série d'améliorations.

---

## 3.41.10 — 10 décembre 2026
- Historique : lien SoftPeelR ajouté au match du 8 décembre 2026 contre Get Dolly (2–10), https://softpeelr.com/en/matches/112489.

## 3.41.9 — 9 décembre 2026 · Fiche du match dans l'historique
- Historique : toucher une ligne de match ouvre une **popup « fiche du match »** au lieu d'ouvrir SoftPeelR dans un nouvel onglet : adversaire, date en toutes lettres, heure, piste, demi-saison, score en grand avec Victoire / Défaite / Nul, **👥 Composition** (ordre 1 à 4, « © skip », mention « renfort ») si elle existe, et **📊 face-à-face** contre cet adversaire (tous les matchs, celui-ci repéré). Le skip adverse n'est pas affiché.
- Bouton **« Feuille de match SoftPeelR ↗ »** dans la fiche (nouvel onglet), ou mention « Feuille de match pas encore publiée sur SoftPeelR ». Dans la liste, la flèche ↗ devient ›.
- La composition vient d'abord du champ facultatif `compo` du match dans `historique.js` (`{lanceurs:[…4], skip, renfort}`), sinon du Google Sheet de la saison en cours (même date et même adversaire). À archiver dans `historique.js` avant le 1er août 2027, date à laquelle le script Google n'enverra plus les matchs de 2026-27.
- Aucun changement du script Google.

## 3.41.8 — 9 décembre 2026
- Historique 2026-27 · 1re partie : équipe affichée dans l'ordre **Suettania · Pascal · Océane · Adélie · Jean-Pierre**.

## 3.41.7 — 9 décembre 2026
- Historique 2026-27 · 1re partie : **Jean-Pierre** ajouté à l'équipe (Suettania, Océane, Adélie, Pascal, Jean-Pierre) et nouvelle ligne **« 🤝 Renforts »** sous l'équipe, avec le nombre de matchs : Daniel (2 matchs) · Michel (1 match). Champ facultatif `renforts` dans `historique.js` (liste de `{nom, matchs}` ou de prénoms).
- Composition proposée par défaut (`config.js`) pour la suite : **Jean-Pierre skip**, en 4e position, devant Suettania, Pascal et Océane (un absent est remplacé par un autre joueur présent) ; si Jean-Pierre est absent, ancienne formation Suettania, Pascal, Océane, Adélie avec Suettania skip.

## 3.41.6 — 9 décembre 2026
- Bilan, comparaison avec la demi-saison précédente : la pastille de la ligne **Victoires** indique le nombre de victoires avant → maintenant (ex. « ▼ 4 → 1 victoire ») au lieu de l'écart en points de pourcentage (« −33 pts »). Le pourcentage reste affiché à gauche ; la couleur et la flèche suivent toujours le taux de victoires.

## 3.41.5 — 8 décembre 2026
- Historique : ajout du **dernier match de la 1re partie 2026-27** (8 décembre, Get Dolly, **2–10**, piste B, score relevé sur le tableau de la patinoire). La 1re partie compte désormais 9 matchs : 1 victoire, 8 défaites, 27 pierres marquées.
- Un match sans lien SoftPeelR (feuille de match pas encore publiée) s'affiche en ligne simple, sans flèche ni lien. Le lien sera ajouté quand le match sera à jour sur SoftPeelR (https://softpeelr.com/en/matches/112489).

## 3.41.4 — 8 décembre 2026 · Clôture de la 1re partie 2026-27
- **Historique** : ajout de la **1re partie de la saison 2026-27** (8 matchs joués, octobre à décembre 2026, source SoftPeelR, « Tournoi interne du CC Morges - 1er tour (26-27) ») : 1 victoire, 7 défaites, 25 pierres marquées. Équipe : Suettania, Océane, Adélie, Pascal. Le dernier match (8 décembre contre Get Dolly) sera ajouté quand son score sera connu.
- **Passage à la 2e partie** : une fois la 1re partie close dans l'Historique et sans match de championnat à venir, la bannière affiche « Saison 2026-27 · 2e partie » et la phase « 2e partie » est proposée d'office pour un nouveau match.
- **Carte « Prochainement »** (tant qu'aucun match de la 2e partie n'est saisi) : « 2e partie de saison — La 1re partie est terminée. Le calendrier de la 2e partie arrive bientôt : reprise en janvier », bouton « 🏁 Bilan de la 1re partie » ; rappel « + Match » pour l'administrateur. La section « À venir » vide est masquée.
- **Résultats et Statistiques** : filtre par défaut sur « Toute la saison » tant que la partie en cours n'a aucun résultat.
- **Correction** : un match présent à la fois dans l'Historique et dans le Google Sheet n'est compté qu'une fois dans le face-à-face, l'objectif et l'analyse.
- Aucun changement du script Google.

## 3.41.3 — 3 décembre 2026
- Bloc **🔮 Analyse** (administrateur) : la partie début / fin de partie est remplacée par la **moyenne de pierres par match** (nous – eux), contre l'adversaire et sur tous nos matchs. Chances estimées et confiance inchangées. `ends.js` est conservé mais n'est plus utilisé par la page.

## 3.41.2 — 3 décembre 2026 · Objectif du prochain match
- Ligne **🎯 Objectif** sous le face-à-face du **prochain match** (carte et message WhatsApp), visible par tous ; premier cas qui correspond : jamais rencontrés « Nouvelle équipe, nouveau défi : on donne tout ! » · dernier match gagné « On a gagné la dernière fois (score) : on remet ça ! » · dernier match nul « Après le nul (score), on vise la victoire contre … ! » · dernier match perdu mais déjà battus « On vise la revanche contre … (dernière victoire : score en mois) ! » · jamais gagné et toutes les défaites de plus de 4 pierres « Objectif : faire mieux que N pierres (meilleur score contre eux) » · sinon « On vise une première victoire contre … : elle est à notre portée ! ».

## 3.41.1 — 3 décembre 2026 · Face-à-face et début / fin de partie
- **Face-à-face** (visible par tous) sur chaque match à venir, sous le skip adverse : « 📊 Face-à-face : 2 matchs · 0 V · 2 D — 5–6 (févr. 25), 6–8 (nov. 24) », ou « Première rencontre » ; ligne « 📊 Face-à-face : 2 défaites, 5–6 et 6–8 » dans le message WhatsApp du match.
- Bloc **🔮 Analyse** (administrateur) : chances estimées de victoire (le score estimé et la cote sont retirés) et **début / fin de partie** : pierres marquées et encaissées en moyenne par match dans les ends 1 à 4 et 5 et suivants, contre l'adversaire et sur tous nos matchs, avec une phrase (« on joue mieux en fin de partie », « en début de partie » ou « assez régulier »).
- Nouveau fichier `ends.js` : scores end par end de nos 52 matchs (source SoftPeelR, totaux vérifiés), classés par date. À compléter après chaque match.

## 3.41 — 2 décembre 2026 · Pronostic
- **Pronostic** (administrateur seulement, avec le mot de passe) en bas de chaque match à venir : % de chances de victoire avec cote et barre, score estimé, confiance (faible 0-1 match, moyenne 2-3, bonne 4+) et détail des matchs précédents contre l'adversaire.
- Calcul : tous nos matchs connus contre l'adversaire (Historique + saison en cours, sans forfaits ni byes ; noms rapprochés malgré les accents et majuscules), chaque match pondéré par l'écart de pierres (0,5 + écart/20, borné entre 0 et 1), lissé par notre bilan général (poids 2) ; sans match contre l'adversaire, estimation d'après le bilan général.
- Le pronostic n'apparaît pas dans les messages WhatsApp. Aucun changement du script Google.

## 3.40.3 — 2 décembre 2026
- Bilan : la comparaison se fait désormais avec la **demi-saison précédente** (ex. 2025-26 · 2e partie comparée à 2025-26 · 1re partie ; une 1re partie comparée à la 2e partie de la saison d'avant), et non plus avec la même partie de la saison précédente.

## 3.40.2 — 2 décembre 2026
- Historique sur **grand écran** (900 px et plus) : pour chaque demi-saison, liste des matchs à gauche (titre « 🥌 Matchs ») et **bilan collé à droite** (titre « 🏁 Bilan », mêmes informations que la fiche, bouton « Partager le bilan ») ; les deux tableaux ont la même hauteur. Le bouton « 🏁 Bilan » est masqué sur grand écran.
- Sur téléphone : inchangé (bouton « 🏁 Bilan » qui ouvre la fiche).

## 3.40.1 — 2 décembre 2026
- Bilan de demi-saison : croix **✕** en haut à droite pour fermer la fiche, en plus du bouton « Fermer ».

## 3.40 — 2 décembre 2026 · Thème, bilan et chargement
- **Choix clair / sombre** (EV-19) : sélecteur Auto · ☀️ Clair · 🌙 Sombre en bas de page, mémorisé sur l'appareil et appliqué dès l'ouverture.
- **Bilan de demi-saison** (EV-24) : bouton « 🏁 Bilan » sur chaque demi-saison de l'Historique ; fiche avec tuiles V/N/D et %, plus large victoire, meilleure série de victoires (si plus d'une), pierres par match, matchs serrés, et **comparaison avec la même partie de la saison précédente** (victoires, pierres marquées, pierres encaissées par match, matchs serrés ; flèche selon le sens, vert = progrès, rouge = recul). Pas de prénoms. Bouton « Partager sur WhatsApp » (petit aperçu).
- **Chargement allégé** (EV-18) : le script Google n'envoie plus que les matchs de la saison en cours (dès le 1er août). Script en version 3.40 (`VERSION_SERVEUR`) : à déployer (nouvelle version).

## 3.39.1 — 2 décembre 2026
- Message WhatsApp du **prochain match** : ligne « 📣 *Prochain match* » en tête (pas sur les autres matchs à venir).
- Lien des messages de match vers la nouvelle page relais `partage.html` : **petit aperçu** (vignette carrée `icon-180.png`, titre et « Disponibilités et résultats de l'équipe ») au lieu du grand bandeau. Le grand aperçu reste pour l'adresse du site elle-même.

## 3.39 — 2 décembre 2026 · Répondre plus vite
- **Réponse pour plusieurs matchs** (EV-12) : bouton « ✅ Répondre pour plusieurs matchs » sous « Je suis » (dès 2 matchs à venir) ; liste des matchs à venir avec la réponse actuelle, matchs sans réponse cochés d'office, raccourcis Sans réponse / Ce mois-ci / Tous / Aucun, choix Présent / Incertain / Absent, « Valider (n matchs) ». Envois l'un après l'autre.
- **Annuler sa dernière réponse** (EV-13) : barre « Présent · joueur · vs adversaire — Annuler » pendant 6 secondes après chaque réponse (ou « Présent pour 3 matchs » après une réponse groupée, qui remet toutes les réponses d'avant).
- **WhatsApp sur chaque match** (EV-14) : icône WhatsApp à côté du 📅 sur chaque match à venir (même message que pour le prochain match, qui garde son grand bouton).
- Aucun changement du script Google.

## 3.38.1 — 2 décembre 2026
- Correction : le bandeau d'erreur (vide) s'affichait en permanence en bas de la page ; il n'apparaît plus qu'en cas d'échec d'un enregistrement.

## 3.38 — 2 décembre 2026 · Simplicité et effectif
- **Alerte sous-effectif** (EV-10, visible par tous) : bandeau rouge en haut du planning pour chaque match des 7 prochains jours (non joué, non replanifié, sans forfait) avec 3 présents ou moins, renforts compris : « ⚠️ Il manque x joueur(s) pour … : y présents sur 4 », liste de ceux qui n'ont pas répondu (hors congés) et bouton « Voir le match ».
- **Erreur d'enregistrement claire** (EV-11) : en cas d'échec (réponse, match, score, composition…), message rouge qui reste affiché en bas avec **Réessayer** et ✕ ; « pas de connexion avec le Google Sheet » au lieu du message technique.
- **Fiche du match simplifiée** (EV-09, administrateur) : À replanifier, Renfort et Forfait regroupés dans un bloc repliable « Situation du match » avec résumé (normale, renfort : …, forfait adverse…), ouvert d'office s'il est renseigné ; Skip adverse et Phase côte à côte.
- Aucun changement du script Google.

## 3.37.1 — 2 décembre 2026
- Les boutons « Partager la victoire » et « Partager sur WhatsApp » (défaite) n'apparaissent plus que sur le **dernier match joué** (le plus récent avec un score ou un forfait).

## 3.37 — 2 décembre 2026 · Message après une défaite
- Bouton **« Partager sur WhatsApp »** sous le score d'une défaite (visible par tous) : « 🥌 4 – 9 face à … », « Chaque end nous fait progresser : merci à tous pour ce match ! », « Prochain match : mardi 8 décembre contre …, on y croit ! » (ou « On y croit pour le prochain match ! » s'il n'y en a plus), puis le lien compact `lien.html`. Aucun prénom.
- Pas de bouton sur une défaite par forfait. Aucun changement du script Google.

## 3.36 — 2 décembre 2026 · Équipe dans l'historique
- Historique : ligne **« 👥 Équipe »** sous le titre de chaque demi-saison (champ `equipe` dans `historique.js`). 2023-24 (2e) et 2024-25 (1re) : Suettania, Océane, Adélie, Pascal, Raphaël ; 2024-25 (2e), 2025-26 (1re et 2e) : Suettania, Océane, Adélie, Pascal.
- À la clôture d'une demi-saison : prénoms des joueurs de l'équipe seulement, **sans les renforts**.

## 3.35.1 — 1er décembre 2026
- La ligne « 🥌 Skip adverse : … » est désormais **visible par tous** sur la carte du match (la saisie reste réservée à l'administrateur). Toujours sans numéro de téléphone, et absente du message WhatsApp.

## 3.35 — 1er décembre 2026 · Skip adverse
- Champ **« Skip adverse (nom et prénom) »** dans la fiche d'un match (administrateur), enregistré dans une nouvelle colonne **Skip adverse** du Google Sheet ; noms déjà saisis proposés en suggestion, et nom repris d'office pour un adversaire déjà rencontré.
- Ligne « 🥌 Skip adverse : … » sur la carte du match, visible **seulement par l'administrateur** (avec le mot de passe). Absente du message WhatsApp. Aucun numéro de téléphone.
- Script Google en version 3.35 (`VERSION_SERVEUR`) : à déployer (nouvelle version) pour enregistrer le skip adverse.

## 3.34.1 — 1er décembre 2026
- Historique : ajout de la **2e partie de la saison 2023-24** (10 matchs, janvier à mars 2024, source SoftPeelR, tournoi « 2ème tour et Les Finales (2023-2024) ») : 5 victoires, 1 nul, 4 défaites.

## 3.34 — 1er décembre 2026 · Pourcentages
- Bilan en 4 tuiles (Matchs, Victoires, Nuls, Défaites) avec le **pourcentage** sous chaque nombre (arrondi à l'unité) : dans l'onglet **Stats** (selon le filtre saison / partie / coupe ; remplace la ligne « x matchs joués · … ») et dans l'onglet **Historique** (selon la demi-saison choisie).
- Aucun changement du script Google.

## 3.33 — 30 novembre 2026 · Onglet Stats
- Troisième onglet **📊 Stats**, visible seulement par l'administrateur (éditeur avec le mot de passe) : **Statistiques** et **Journal des présences** y sont regroupés, avec la mention « 🔒 Onglet visible seulement par l'administrateur ».
- Filtres Toute la saison / 1re partie / 2e partie / 🏆 Coupe repris en haut de l'onglet (synchronisés avec ceux des Résultats).
- L'onglet Planning ne montre plus ces deux blocs : il s'arrête aux Résultats. Les autres joueurs voient toujours Planning et Historique.
- Masquage d'affichage seulement (comme avant) ; aucun changement du script Google.

## 3.32 — 30 novembre 2026 · Historique
- Onglets **📅 Planning | 📜 Historique** sous la bannière.
- **Historique** des demi-saisons terminées (2024-25 et 2025-26, 36 matchs, source SoftPeelR), stocké dans le fichier `historique.js` : filtres Tout / par demi-saison, bilan (matchs, victoires, nuls, défaites), pierres marquées pour et contre, plus large victoire, pastilles de forme et liste des matchs par demi-saison (lien vers la feuille de match SoftPeelR), tableau **face-à-face** des adversaires rencontrés au moins 2 fois.
- Les byes comptent comme victoires (6-0) mais sont exclus des pierres marquées et du face-à-face. Pas de prénoms dans l'historique.
- Aucun changement du script Google.

## 3.31 — 28 novembre 2026 · Parties de saison et coupe
- Nouvelle colonne **Phase** dans le Google Sheet et liste « Phase » dans la fiche d'un match (administrateur) : **1re partie**, **2e partie** ou **Coupe** ; pré-remplie avec la partie en cours pour un nouveau match. Un match sans phase compte comme « 1re partie ».
- **Bannière** : « Saison 2026-27 · 1re partie » (ou 2e partie), d'après le prochain match de championnat.
- **À venir** : séparateur « 2e partie de saison » à la bascule ; badge **🏆 Coupe** sur les matchs de coupe.
- **Résultats et Statistiques** : filtres Toute la saison / 1re partie / 2e partie / 🏆 Coupe (partie en cours par défaut, choix mémorisé sur l'appareil) appliqués à la liste, à la forme, au bilan et au tableau par joueur. Les matchs de coupe ne comptent pas dans la saison.
- Script Google en version 3.31 (`VERSION_SERVEUR`) : à déployer (nouvelle version) pour enregistrer la phase.

## 3.30.2 — 28 novembre 2026
- Message de victoire : le lien pointe vers une petite page relais `lien.html` (sans image d'aperçu) qui renvoie aussitôt vers le site, pour que WhatsApp n'affiche pas la grande image sous le message.

## 3.30.1 — 28 novembre 2026
- Message de victoire : « On s'impose » retiré (« 7 – 4 face à … ! », « Par forfait de … ! ») et lien du site ajouté à la fin.

## 3.30 — 28 novembre 2026
- Un match dont le score est enregistré (ou déclaré forfait) n'est plus affiché comme « Prochain match » ni dans « À venir », même le jour du match : il passe tout de suite dans « Résultats » (et dans « À compléter » pour l'administrateur si la composition manque), et compte dans la forme et les statistiques. Le prochain match affiché devient le suivant.

## 3.29 — 28 novembre 2026 · Message de victoire
- Bouton **« Partager la victoire »** sous le score d'un match gagné (et sur une victoire par forfait de l'adversaire), visible par tous : ouvre WhatsApp avec un message tout prêt — « 🏆 VICTOIRE ! Bravo les StoneTroopers 🥌 », le score et l'adversaire (ou « par forfait de … »), puis « Merci à tous, on remet ça au prochain match 🎉 ». Aucun prénom dans le message.
- Pas de bouton sur une défaite ou un match nul.

## 3.28 — 17 novembre 2026 · Fiabilité et partage
- **Contrôle de version du serveur** (EV-06) : le script Google annonce sa version (`VERSION_SERVEUR` dans Code.gs) ; si elle est plus ancienne que celle attendue par la page, l'administrateur voit un bandeau « Le script Google n'est pas à jour » avec la marche à suivre. La mémoire du script change de clé à chaque version, pour ne jamais resservir d'anciennes données.
- **Aperçu du lien partagé** (EV-07) : image `apercu.png` (1200 × 630), titre et description affichés quand le lien du site est collé dans WhatsApp ou une messagerie.
- **Nettoyage du code** (EV-08) : les réglages `GRAPH` (toutes les améliorations graphiques étaient activées) sont retirés, ainsi que le fichier de données de secours `data.js`, devenu inutile.

## 3.27 — 9 novembre 2026
- Message WhatsApp amélioré : titre « StoneTroopers vs adversaire », compte à rebours (Ce soir / Demain / Dans x jours) avant la date, phrase selon la situation (« 💪 On est au complet ! » ou « ⚠️ Il nous manque x joueur(s) ! » suivi de « Merci de répondre : … »), puis une ligne par joueur (✅ présents et renforts, ❔ incertains, ❌ absents / congés, ⏳ sans réponse).

## 3.26 — 9 novembre 2026 · Partage WhatsApp
- Bouton **« Partager sur WhatsApp »** en bas de la carte « Prochain match » (visible par tous) : ouvre WhatsApp avec un message tout prêt — date, heure, piste, adversaire, statut, présents (renforts compris), incertains, absents (congés indiqués), pas encore répondu, note éventuelle et lien du site.
- Pas de bouton sur un match à replanifier ou forfait.

## 3.25 — 6 novembre 2026
- Correction : les enregistrements partent désormais l'un après l'autre. Avant, une composition saisie juste après avoir ajouté un renfort pouvait arriver au serveur avant le renfort, être refusée (« joueur inconnu ») et le renfort semblait s'effacer au rechargement.

## 3.24 — 6 novembre 2026 · Renfort
- Champ **« Renfort (autre équipe) »** dans la fiche d'un match (réservé à l'administrateur) : prénom de la personne venue d'une autre équipe pour compléter l'effectif ; plusieurs prénoms séparés par une virgule. Enregistré dans une nouvelle colonne **Renfort** du Google Sheet.
- Suggestions automatiques des prénoms déjà utilisés (évite les fautes de frappe).
- Visible par tous : capsule bleue « Daniel · renfort ✓ » à côté des joueurs ; le renfort compte comme présent dans le statut (ex. 3 + 1 = « Complet (4) », « 4 confirmés (dont 1 renfort) »).
- Le renfort est proposé dans la composition (Lanceur 1-4, Skip) et apparaît dans les statistiques avec la mention « (renfort) ». Côté serveur, la composition accepte les renforts inscrits sur le match.

## 3.23 — 30 octobre 2026 · Forfait
- Liste **« Forfait »** dans la fiche d'un match (réservée à l'administrateur) : Aucun / Forfait de l'adversaire (victoire) / Forfait StoneTroopers (défaite). Enregistrée dans une nouvelle colonne **Forfait** du Google Sheet (`eux` ou `nous`).
- Visible par tous : le match passe directement dans « Résultats » (même si sa date est à venir) avec « Forfait » et V ou D ; la carte affiche un badge **Forfait adverse** (vert) ou **Forfait StoneTroopers** (rouge) et « Résultat : … · Victoire/Défaite », sans réponses ni composition.
- Compté dans la forme, les statistiques (victoires/défaites) ; exclu de « À venir », « À compléter » et de l'export calendrier.

## 3.22 — 28 octobre 2026
- **Choix direct de la réponse** : toucher sa capsule ouvre un petit menu Présent / Incertain / Absent / Pas de réponse (au lieu de faire défiler les réponses à chaque toucher). Le menu se ferme en touchant ailleurs ou avec Échap.
- **Sauvegarde automatique du Google Sheet** chaque lundi vers 3 h dans le dossier Drive « StoneTroopers - sauvegardes » (8 dernières copies gardées). Mise en route une seule fois avec `installerSauvegarde` dans Apps Script.

## 3.21 — 28 octobre 2026
- Fenêtre « Nouveautés » : chaque version sans titre particulier indique son type (**Nouveautés**, **Améliorations** ou **Corrections**) ; les titres existants sont conservés.

## 3.20 — 28 octobre 2026
- Fenêtre « Nouveautés » : les versions sans titre affichent « Améliorations » ; seule la dernière version est dépliée.

## 3.19 — 28 octobre 2026
- Nouvelle section **« À replanifier »** tout en haut de la page, puis « Prochain match », puis « À venir » (seulement les matchs planifiés).

## 3.18 — 28 octobre 2026 · Match à replanifier
- Case **« À replanifier »** dans la fiche d'un match (réservée à l'administrateur), enregistrée dans une nouvelle colonne **Replanifier** du Google Sheet.
- Un match à replanifier affiche pour tous un badge **⟳ À replanifier**, la mention « Initialement prévu le … » avec la date barrée, et une date grisée. Pas de compte à rebours ni de bouton calendrier.
- Il reste dans « À venir » même après sa date initiale, n'est jamais « Prochain match », et n'est pas inclus dans « Exporter les matchs ».
- Pour le replanifier : modifier la date et décocher la case.

## 3.17 — 28 octobre 2026
- Nettoyage des fichiers publics du dépôt : plus de prénoms dans l'historique, le README et les commentaires ; données de secours (`data.js`) vidées.

## 3.16 — 28 octobre 2026
- Profil **administrateur** : la légende n'est plus affichée en bas de page ; l'ordre est Résultats, Statistiques, puis Journal des présences. Les autres joueurs voient toujours la légende.

## 3.15 — 28 octobre 2026
- Journal des présences **ouvert d'office** (plus besoin de cliquer sur « Afficher le journal ») ; bouton « Actualiser » pour le recharger.

## 3.14 — 28 octobre 2026
- Journal des présences en **texte simple, regroupé par match** (le match en titre, puis « date · joueur : avant → après »).

## 3.13 — 28 octobre 2026 · Journal des présences
- **Journal des présences** : chaque changement de réponse est enregistré (date et heure, joueur, match, avant → après) dans un nouvel onglet **Journal** du Google Sheet.
- Bloc « Journal des présences » en bas de la page, visible **seulement par l'administrateur avec le mot de passe** ; le script refuse de le transmettre sans le mot de passe. Les 500 dernières modifications, les plus récentes en premier.
- Une réponse identique à la précédente n'est pas enregistrée en double.

## 3.12 — 28 octobre 2026
- Compteur des présences : « potentiel » ne compte plus que les joueurs **Incertain** (les confirmés ne sont plus comptés dedans) et n'apparaît que s'il y en a. Exemple : « 2 confirmés · 1 potentiel ».

## 3.11 — 28 octobre 2026 · Affichage plus rapide
- **Affichage immédiat** : la page montre tout de suite les dernières données reçues sur l'appareil, puis se met à jour en arrière-plan (« Mise à jour… » puis « À jour · heure »). Les cartes grisées ne s'affichent plus qu'à la première visite.
- Le script Google **garde les données en mémoire** (1 h au plus) au lieu de relire le Sheet à chaque visite ; la mémoire est vidée à chaque enregistrement depuis la page et à chaque modification à la main dans le Sheet.

## 3.10 — 28 octobre 2026
- Couleurs **pastel** pour les capsules (Présent, Incertain, Absent) : fond clair teinté, texte coloré, rond de l'icône en couleur vive.
- Badges « Demain » et « À toi de répondre » dans le même style, plus doux.

## 3.9 — 28 octobre 2026 · Bannière Glace
- Nouvelle **bannière « Glace »** : fond bleu glace strié, ligne rouge et cible de curling (version bleu nuit en mode sombre).
- Badge **« À toi de répondre »** sur les matchs où la personne choisie n'a pas encore répondu.
- **Jauge de réponses** sur chaque match à venir (ex. 3/5 ont répondu).
- **Séparateurs par mois** dans « À venir ».
- **Forme de l'équipe** : 5 derniers résultats en pastilles V / D / N au-dessus des Résultats.
- Petit **rebond** de la capsule quand on change sa réponse (désactivé si le téléphone réduit les animations).
- **Icône** pour l'écran d'accueil du téléphone (`icon-180.png`) et barre du navigateur aux couleurs de la bannière.
- Barre **« Je suis »** qui reste en haut de l'écran quand on fait défiler.
- **Cartes grisées** pendant le chargement au lieu d'anciennes données.
- Chaque amélioration peut être désactivée dans `index.html` (`const GRAPH`).

## 3.8 — 27 octobre 2026
- Réponse **Absent** affichée en **rouge** (vert / jaune / rouge), bien distincte de « Pas de réponse ».
- Libellé **« Pas de réponse »** utilisé partout (aide en haut et légende en bas, au lieu de « vide »).

## 3.7 — 27 octobre 2026
- Liste des nouveautés affichée sur le site rendue **générique** : plus de détails de sécurité ni de noms de personnes (ce fichier garde l'historique détaillé).

## 3.6 — 27 octobre 2026
- Lien **« nouveautés »** en bas de page : la liste des nouveautés par version s'ouvre directement sur la page, sans passer par GitHub (fonctionne aussi hors connexion, dernière version ouverte en premier).
- Nouveau fichier `nouveautes.js` (liste tirée du fichier CHANGELOG.md).

## 3.5 — 27 octobre 2026
- Légende et aide : **Présent** à la place de « Oui », **Absent** à la place de « Non » (les valeurs du Google Sheet ne changent pas).

## 3.4 — 27 octobre 2026
- Aide « Touche ta capsule… » : les réponses vide → Oui → Incertain → Non s'affichent avec les mêmes pastilles que la légende.
- Bouton renommé « 📅 Exporter les matchs », aligné à droite ; sur téléphone il tient sur la même ligne que « Je suis ».

## 3.3 — 27 octobre 2026
- **Mot de passe** pour les modifications de l'administrateur (matchs, scores, compositions) : demandé une fois par appareil, bouton 🔒 « Mot de passe pour modifier » si on choisit « Plus tard ».
- Le mot de passe est vérifié par le script Google et rangé dans ses propriétés (il n'est écrit dans aucun fichier sur GitHub).
- Les disponibilités restent modifiables par chacun sans mot de passe.

## 3.2 — 27 octobre 2026
- **Export calendrier rétabli** : il avait été effacé par erreur lors de la refonte 3.0 (bouton 📅 sur chaque match et « 📅 Exporter tous les matchs »).
- Correction : les points-virgules dans les titres et descriptions sont maintenant bien pris en compte dans le fichier calendrier.

## 3.1 — 27 octobre 2026
- Joueurs affichés dans des **capsules avec le prénom complet** (au lieu des initiales).
- Icône **…** pour « Incertain » (au lieu de « ? »), légende mise à jour.
- Mode sombre : icône ✕ de « Non » rendue lisible.

## 3.0 — 27 octobre 2026 · Refonte graphique
- Nouvel **en-tête** : bandeau bleu marine, liseré rouge, cible de curling en décor.
- **Prochain match** mis en avant en haut de page, avec compte à rebours (« Demain », « Dans 2 jours »…).
- Réponses des joueurs en **pastilles de couleur** avec icône (✓ / ? / ✕), légende ajoutée.
- **Résultats** : matchs terminés en vue résumée (date, adversaire, score, V/D/N), dépliables.
- Bloc **« À compléter »** (administrateur) pour les matchs passés sans score ou sans composition.
- Bouton « À venir / Tous » retiré (les matchs passés sont toujours visibles dans « Résultats »).
- **Mode sombre** revu.
- **Enregistrement instantané** : score, composition, modification et suppression de match s'affichent tout de suite, l'envoi au Google Sheet se fait en arrière-plan.
- Nettoyage : Google Sheet renommé **StoneTroopers**, script **StoneTroopers API**, README à jour.

## 2.5 — 23 octobre 2026 · Export calendrier
- Bouton **📅** sur chaque match : ajoute le match à son agenda (fichier .ics, compatible iPhone, Google, Outlook).
- Bouton **« 📅 Exporter tous les matchs »** : tous les matchs en un seul fichier.
- Titre de l'événement : « 🥌 StoneTroopers vs adversaire - Piste X », avec un message d'équipe dans la description.
- Lieu par défaut : Patinoire des Eaux-Minérales, Avenue Henry-Warnery 8, 1110 Morges (compatible Outlook).
- **Rappels** 1 jour et 2 h avant le match.
- Réglages dans `config.js` : `DUREE_MATCH_MIN`, `RAPPELS_MIN`, `LIEU`.

## 2.4 — 22 octobre 2026
- **Notes de match en couleur** : noir ou rouge (colonne « Couleur notes » dans le Sheet).
- Titre de l'onglet du navigateur : « StoneTroopers - Planning ».

## 2.3 — 22 octobre 2026
- **Composition d'équipe** sur les matchs terminés : ordre de lancer (1 à 4) et skip (©), réservée à l'administrateur.
- Composition proposée par défaut selon la formation habituelle, avec une variante si la skip habituelle est absente (réglages dans `config.js`).
- Bloc **Statistiques** (bilan V/D, matchs joués, skip, victoires par joueur), visible seulement par l'administrateur.
- **Saisie et modification des scores réservées à l'administrateur**.
- Titre de la page : « StoneTroopers - Planning ».

## 2.2 — 22 octobre 2026
- Ajout, modification et suppression des matchs **réservés à l'administrateur** (liste `EDITEURS` dans `config.js`).
- Blocs **Vacances** et **Équipe** masqués (réactivables dans `config.js`).
- Ligne « En congé » retirée de la légende.

## 2.1 — 21 octobre 2026
- Bouton **« + Match »** et crayon ✏️ pour gérer les matchs depuis la page.
- **Score** des matchs (Nous – Eux, Victoire / Défaite / Égalité).
- Déclaration des **vacances** (réponses passées automatiquement à « Non »).
- Ajout / retrait de **joueurs**.
- Tableau « Présences confirmées » retiré.

## 2.0 — 21 octobre 2026 · Google Sheet
- La page est reliée à un **Google Sheet** (via un script Google Apps Script).
- Chaque joueur choisit son nom dans **« Je suis »** et clique sur sa case pour répondre (vide → Oui → Incertain → Non).
- Liste des joueurs lue dans le Sheet, actualisation automatique chaque minute.

## 1.0 — 21 octobre 2026 · Première mise en ligne
- Page publiée sur GitHub Pages, en lecture seule, à partir du fichier Excel de l'équipe.
- Liste des matchs avec statut (Complet, Jouable, À confirmer, Incomplet, Surplus) et légende.
