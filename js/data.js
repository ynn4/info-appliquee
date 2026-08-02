/* Logo en tableau de lignes : chaque chaîne garde ses espaces exacts,
   donc aucun formateur/extension ne peut casser l'alignement. */
const LOGO_LINES = [
  "      /\\",
  "     /  \\",
  "    /    \\",
  "   /  /\\  \\",
  "  /  /  \\  \\",
  " /  / __ \\  \\",
  "/__/ /  \\ \\__\\",
  "   /______\\",
];
/* ============ EDIT ME ============
   Pour chaque module, collez le lien de partage de votre dossier
   Google Drive dans le champ "link". Laissez "" si pas encore prêt.
   =================================== */
const DATA = [
  {
    sem: "S1",
    label: "Semestre 1",
    courses: [
      {
        name: "Analyse 1",
        link: "https://drive.google.com/drive/folders/1y9ilgoVaDwXWjuWbcVVRnt69yS-agsaL",
      },
      {
        name: "Algèbre 1",
        link: "https://drive.google.com/drive/folders/1r0mX6Q31bUp3HnQh7-kthAjHaXuLnle1",
      },
      {
        name: "Électronique numérique",
        link: "https://drive.google.com/drive/folders/1HKZv5ft0NH-RXW4gqSU1zZjSZRAFpGZo",
      },
      {
        name: "Algorithmique / Programmation C 1",
        link: "https://drive.google.com/drive/folders/1FisFM61XyKSSrUrbK3nZpv0WSLbsagU7",
      },
      {
        name: "Programmation Python 1",
        link: "https://drive.google.com/drive/folders/1LR37s2eYbBje-AiBdUrcDULICblI9DU6",
      },
      {
        name: "Architecture et fonctionnement des ordinateurs",
        link: "https://drive.google.com/drive/folders/1mGtgsqOhYHitPqRt5mlPttiETjOGzlma",
      },
      {
        name: "Soft Skills : MTU",
        link: "https://drive.google.com/drive/folders/1fQKqbtULBkQDNlxDZPXiHbyrjRugwr3m",
      },
    ],
  },
  {
    sem: "S2",
    label: "Semestre 2",
    courses: [
      {
        name: "Analyse 2",
        link: "https://drive.google.com/drive/folders/1ePzF1-hzYG9VSTMLyIBbcYaa2dNATPWp",
      },
      {
        name: "Algèbre 2",
        link: "https://drive.google.com/drive/folders/1eNapjwIDKHxtrpDWnDH7QVfyhOAl7evd",
      },
      {
        name: "Traitement du signal",
        link: "https://drive.google.com/drive/folders/12-a15qpNnqAoXbgAzCjZnaH5WUzsNXv1",
      },
      {
        name: "Algorithmique / Programmation C 2",
        link: "https://drive.google.com/drive/folders/1Qd1Pm1eU10Zy-mB_VKDMC0FSyKH5Rr8j",
      },
      {
        name: "Programmation Python 2",
        link: "https://drive.google.com/drive/folders/155Tb2yYX-acAv--SU5S3YWB6WiXZSQPV",
      },
      {
        name: "Programmation Web 1",
        link: "https://drive.google.com/drive/folders/1CnlONx-4DhUlY8fjZqtap0cud4DCiGjh",
      },
      {
        name: "Digital Skills 1",
        link: "https://drive.google.com/drive/folders/1nPfgidacveidmTHKiom9ARFzh-b__taM",
      },
    ],
  },
  {
    sem: "S3",
    label: "Semestre 3",
    courses: [
      {
        name: "Programmation Web 2",
        link: "https://drive.google.com/drive/folders/1HcBFM9y8PiaA7dLTxhOuroCywkNqPJWM",
      },
      {
        name: "Structure de données en C",
        link: "https://drive.google.com/drive/folders/19bPSCd10v0Vhn1G8x-7xxJHE18gUnFSL",
      },
      {
        name: "Système d'exploitation 1",
        link: "https://drive.google.com/drive/folders/19h_wUdXIdGNFS6SOWUc51AfuFQX4DmDI",
      },
      {
        name: "Recherche opérationnelle et optimisation",
        link: "https://drive.google.com/drive/folders/1yhFtk4TiLuQgjtHMMj4yhCF2lmka2qkM",
      },
      {
        name: "Probabilités et Statistiques",
        link: "https://drive.google.com/drive/folders/19nz8vMv1tXlNn5qniZcCeRl6dE0Y2oki",
      },
      {
        name: "Modélisation objet UML",
        link: "https://drive.google.com/drive/folders/1io6-b_QjSll1AfEe7n-cR1NH10Ama5Hk",
      },
      {
        name: "Langue (Français)",
        link: "https://drive.google.com/drive/folders/19oigJZO8KFN6lZQGRlvJZ3cBdIU8r3Jr",
      },
    ],
  },
  {
    sem: "S4",
    label: "Semestre 4",
    courses: [
      {
        name: "Analyse Numérique",
        link: "https://drive.google.com/drive/folders/1E8C5Ly8VBHEqjWFqLAl1IyQkMym-bKfr",
      },
      {
        name: "Bases de données",
        link: "https://drive.google.com/drive/folders/1Tq99MGfNV0J7ksyKepTrZ1ptSr72WhGC",
      },
      {
        name: "Système d'exploitation 2",
        link: "https://drive.google.com/drive/folders/1AxvOgnKehvx4THRBYEvic11a94RKWD_4",
      },
      { name: "Programmation Objet en C++", link: "" },
      {
        name: "Réseaux",
        link: "https://drive.google.com/drive/folders/1AsSt_wXnHEhjqyEcU2GhzxO-wcgRk_Vr",
      },
      {
        name: "Sécurité informatique",
        link: "https://drive.google.com/drive/folders/1BkxLlmccJkC-CBruv5e8OBaZjP7-jM1R",
      },
      {
        name: "Langue (Français)",
        link: "https://drive.google.com/drive/folders/1romF9yUz3yIQkxgoH1mCWUDIHL18Ludh",
      },
    ],
  },
];
