# StoneTroopers - Planning

Page de l'équipe de curling : https://pascalgir.github.io/stonetroopers/

## Utilisation

- Chacun choisit son nom dans **Je suis**, puis touche sa pastille pour répondre : vide → Oui → Incertain → Non.
- **L'administrateur** (liste `EDITEURS` dans `config.js`) peut en plus ajouter / modifier / supprimer les matchs (bouton « + Match » et ✏️), saisir les scores et les compositions, et voit les statistiques. Ces modifications demandent un **mot de passe**, saisi une fois par appareil (bouton 🔒 sinon).
- La page affiche le prochain match en grand, les matchs à venir, les matchs passés à compléter (pour l'administrateur) et les résultats en vue résumée (toucher une ligne pour le détail).

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La page |
| `config.js` | Réglages : adresse du script Google, sections affichées, éditeurs, composition habituelle |
| `Code.gs` | Script Google Apps Script relié au Google Sheet (copie de référence) |
| `StoneTroopers_Base.xlsx` | Modèle du Google Sheet d'origine |
| `CHANGELOG.md` | Historique des versions (version actuelle affichée en bas de la page) |
| `icon-180.png` | Icône du site sur l'écran d'accueil du téléphone |
| `apercu.png` | Image d'aperçu affichée quand le lien du site est partagé (WhatsApp, messageries) |
| `historique.js` | Résultats des demi-saisons terminées (onglet Historique). À la clôture d'une demi-saison, ses matchs y sont ajoutés en tête, avec `equipe` : les prénoms des joueurs de l'équipe, sans les renforts |
| `ends.js` | Scores end par end de nos matchs (source SoftPeelR), pour l'analyse début / fin de partie de l'administrateur ; à compléter après chaque match |
| `partage.html` | Lien des messages WhatsApp des matchs à venir : petit aperçu (vignette carrée) puis renvoi vers le site |
| `lien.html` | Lien compact sans image d'aperçu, utilisé dans le message de victoire : renvoie vers le site |
| `nouveautes.js` | Liste des nouveautés affichée par le lien « nouveautés » : version publique et générique de `CHANGELOG.md` (sans détails de sécurité ni noms de personnes), à compléter à chaque version |

## Réglages courants (`config.js`)

- `AFFICHER_VACANCES`, `AFFICHER_EQUIPE`, `AFFICHER_STATS` : afficher ou masquer ces blocs.
- `EDITEURS` : joueurs qui peuvent gérer matchs, scores et compositions.
- `COMPO_HABITUELLE`, `SKIP_HABITUEL`, `COMPO_SI_ABSENT` : composition proposée par défaut.
- `DUREE_MATCH_MIN`, `RAPPELS_MIN`, `LIEU` : export calendrier (durée, rappels, adresse de la patinoire).

## Le Google Sheet « StoneTroopers »

Onglets **Matchs** (une colonne par joueur, puis Lanceur 1-4, Skip, Couleur notes, Replanifier, Forfait — `eux` ou `nous`, Renfort — prénom(s) séparés par une virgule, Phase — `1re partie`, `2e partie` ou `Coupe`, Skip adverse — nom et prénom, affiché pour tous sur la carte du match), **Joueurs**, **Vacances**, et **Journal** (créé automatiquement : chaque changement de présence avec date, joueur, match, avant et après ; lisible sur la page seulement avec le mot de passe). On peut le modifier à la main en gardant les noms d'onglets et de colonnes.

Le mot de passe de l'administrateur est rangé dans Apps Script : **Paramètres du projet → Propriétés du script → `CODE_CAPITAINE`** (jamais dans un fichier public). Pour le changer, modifier cette valeur puis enregistrer (pas besoin de redéployer). Supprimer la propriété retire le mot de passe.

Le script garde les données en mémoire jusqu'à 1 h pour répondre plus vite ; cette mémoire est vidée à chaque enregistrement depuis la page et à chaque modification à la main dans le Sheet. La page, elle, affiche d'abord les dernières données reçues sur l'appareil puis se met à jour.

**Sauvegarde** : chaque lundi vers 3 h, une copie du Sheet est rangée dans le dossier Drive « StoneTroopers - sauvegardes » (8 dernières gardées). Pour l'activer ou la réactiver : dans Apps Script, choisir la fonction `installerSauvegarde`, puis **Exécuter** et autoriser l'accès demandé par Google.

Après une modification de `Code.gs` : dans Apps Script, coller le nouveau code, enregistrer, puis **Déployer → Gérer les déploiements → ✏️ → Nouvelle version → Déployer** (l'adresse ne change pas).
