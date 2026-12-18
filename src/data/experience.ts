import type {LocalizedText} from '@/types/content';

export type Experience = {
  role: LocalizedText;
  domain: LocalizedText;
  // Volontairement vide : employeur à confirmer avec Fodé. L'ancienne valeur du CV
  // ('RGPH-4 (INS)', 'CALL-ME GUINÉE', 'African Leaders Group') n'est pas affichée.
  organization: string;
  location: LocalizedText;
  // Volontairement vide : dates à confirmer. Anciennes valeurs du CV :
  // 'Juillet – Août 2025', 'Février – Juin 2025', 'Juillet – Octobre 2024'.
  period: string;
  highlights: LocalizedText[];
  distinction?: LocalizedText;
};

// Responsabilités et distinction reprises du récapitulatif actualisé.
export const experiences: Experience[] = [
  {
    role: {fr: 'Chef d’équipe', en: 'Team leader'},
    domain: {
      fr: 'Collecte et gestion des données',
      en: 'Data collection and management'
    },
    organization: '',
    location: {fr: 'Siguiri, Guinée', en: 'Siguiri, Guinea'},
    period: '',
    highlights: [
      {
        fr: 'Encadrement et supervision des agents recenseurs',
        en: 'Supervision of census officers'
      },
      {
        fr: 'Organisation des opérations de collecte',
        en: 'Organization of collection operations'
      },
      {
        fr: 'Contrôle et vérification des données',
        en: 'Checking and verification of data'
      },
      {
        fr: 'Validation des informations collectées',
        en: 'Validation of collected information'
      },
      {
        fr: 'Suivi des activités sur le terrain',
        en: 'Monitoring of field activities'
      },
      {
        fr: 'Utilisation de dispositifs numériques de collecte',
        en: 'Use of digital data collection devices'
      },
      {
        fr: 'Respect des procédures opérationnelles',
        en: 'Compliance with operational procedures'
      }
    ],
    distinction: {
      fr: 'Satisfecit reçu pour le travail réalisé',
      en: 'Commendation received for the work completed'
    }
  },
  {
    role: {
      fr: 'Conseiller clientèle / Téléconseiller',
      en: 'Customer advisor / Call centre agent'
    },
    domain: {fr: 'Relation clientèle', en: 'Customer relations'},
    organization: '',
    location: {fr: 'Conakry, Guinée', en: 'Conakry, Guinea'},
    period: '',
    highlights: [
      {
        fr: 'Accueil et accompagnement des clients',
        en: 'Welcoming and assisting customers'
      },
      {
        fr: 'Gestion des demandes et réclamations',
        en: 'Handling requests and complaints'
      },
      {
        fr: 'Communication professionnelle',
        en: 'Professional communication'
      },
      {fr: 'Suivi des dossiers', en: 'Case follow-up'},
      {
        fr: 'Gestion confidentielle des informations',
        en: 'Confidential handling of information'
      },
      {
        fr: 'Recherche de solutions adaptées',
        en: 'Finding suitable solutions'
      }
    ]
  },
  {
    role: {
      fr: 'Formateur en informatique',
      en: 'Computer training instructor'
    },
    domain: {
      fr: 'Formation et accompagnement numérique',
      en: 'Digital training and support'
    },
    organization: '',
    location: {fr: 'Conakry, Guinée', en: 'Conakry, Guinea'},
    period: '',
    highlights: [
      {fr: 'Initiation à l’informatique', en: 'Introduction to computing'},
      {
        fr: 'Utilisation des systèmes d’exploitation',
        en: 'Use of operating systems'
      },
      {
        fr: 'Formation sur Microsoft Word et Excel',
        en: 'Training on Microsoft Word and Excel'
      },
      {fr: 'Initiation à Internet', en: 'Introduction to the internet'},
      {
        fr: 'Utilisation des logiciels de présentation',
        en: 'Use of presentation software'
      },
      {
        fr: 'Traitement et retouche d’images',
        en: 'Image processing and editing'
      },
      {fr: 'Accompagnement des apprenants', en: 'Supporting learners'}
    ]
  }
];
