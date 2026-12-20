/* Réglages de l'appli / App settings
   1. Colle ici la configuration web de ton projet Firebase
      (Console Firebase > Paramètres du projet > Vos applications > Application Web > Config).
   2. Mets le numéro WhatsApp du responsable, avec l'indicatif, sans + ni espaces. */
window.MATW_CONFIG = {
  firebase: {
    apiKey: "A_REMPLIR",
    authDomain: "A_REMPLIR.firebaseapp.com",
    projectId: "A_REMPLIR",
    storageBucket: "A_REMPLIR.appspot.com",
    messagingSenderId: "A_REMPLIR",
    appId: "A_REMPLIR"
  },
  whatsapp: "22892451607", // numéro du responsable (+228 92 45 16 07)
  groupeWhatsapp: "",    // ex. "https://chat.whatsapp.com/XXXX" (facultatif)
  /* Point de départ : recensement de la visite du 16/12/2026.
     Enregistré automatiquement la première fois que la base est vide. */
  recensement: [
    { date: "2026-12-16", espece: "Papayer",     vivants: 350, ts: 1797422400000 },
    { date: "2026-12-16", espece: "Citronnier",  vivants: 288, ts: 1797422400001 },
    { date: "2026-12-16", espece: "Oranger",     vivants: 288, ts: 1797422400002 },
    { date: "2026-12-16", espece: "Avocatier",   vivants: 186, ts: 1797422400003 },
    { date: "2026-12-16", espece: "Corossolier", vivants: 122, ts: 1797422400004 }
  ]
};
