// Colle ici l'URL de l'application Web Google Apps Script (voir README).
// Laisse vide pour un affichage en lecture seule (sans données).
window.STONETROOPERS_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbxQ5z4Yp7GfO6ynjU8dhStBHmZ8AaHLGJpjUdQ58v_ElvAOQEf5iTAWJc1RLWBpAncpMQ/exec",
  // Sections de la page : true = affichée, false = masquée
  AFFICHER_VACANCES: false,
  AFFICHER_EQUIPE: false,
  AFFICHER_STATS: true,        // visible seulement pour les EDITEURS
  // Joueurs qui voient les boutons « + Match », ✏️ et la saisie de composition quand ils sont choisis dans « Je suis »
  EDITEURS: ["Pascal"],
  // Export calendrier (.ics) : durée d'un match en minutes, et lieu (facultatif, ex. "Patinoire de …")
  DUREE_MATCH_MIN: 120,
  // Rappels dans l'agenda, en minutes avant le match (1440 = 1 jour, 120 = 2 h)
  RAPPELS_MIN: [1440, 120],
  LIEU: "Patinoire des Eaux-Minérales, Avenue Henry-Warnery 8, 1110 Morges",
  // Composition proposée par défaut sur un match terminé (ordre 1 → 4) et skip habituel
  // Depuis la 2e partie 2026-27 : Jean-Pierre skip, en 4e position ; un joueur absent est remplacé par un autre présent
  COMPO_HABITUELLE: ["Suettania", "Pascal", "Océane", "Jean-Pierre"],
  SKIP_HABITUEL: "Jean-Pierre",
  // Formation de remplacement quand un joueur est absent ("" = place libre pour un autre joueur présent)
  COMPO_SI_ABSENT: {
    "Jean-Pierre": { ordre: ["Suettania", "Pascal", "Océane", "Adélie"], skip: "Suettania" }
  }
};
