import type {LanguageSkill, SkillGroup} from '@/types/content';

// Liste actualisée des compétences fournie par Fodé.
// Les niveaux restent vides : seuls les niveaux déclarés sont affichés,
// et ils sont enregistrés dans education.ts (Python, Excel, Mandarin).
// Les icônes sont décoratives : elles ne changent pas le contenu déclaré.
export const skillGroups: SkillGroup[] = [
  {
    title: {
      fr: 'Informatique et programmation',
      en: 'Computer science & programming'
    },
    skills: [
      {name: {fr: 'Python', en: 'Python'}, level: '', icon: 'python'},
      {name: {fr: 'React', en: 'React'}, level: '', icon: 'react'},
      {name: {fr: 'SQL', en: 'SQL'}, level: '', icon: 'sql'},
      {
        name: {fr: 'Développement Web', en: 'Web development'},
        level: '',
        icon: 'web'
      },
      {
        name: {fr: 'Microsoft Office', en: 'Microsoft Office'},
        level: '',
        icon: 'office'
      }
    ]
  },
  {
    title: {
      fr: 'Data et intelligence artificielle',
      en: 'Data & artificial intelligence'
    },
    skills: [
      {
        name: {fr: 'Data Analysis', en: 'Data analysis'},
        level: '',
        icon: 'dataAnalysis'
      },
      {
        name: {fr: 'Data Science', en: 'Data science'},
        level: '',
        icon: 'dataScience'
      },
      {name: {fr: 'Power BI', en: 'Power BI'}, level: '', icon: 'powerBi'},
      {name: {fr: 'Excel', en: 'Excel'}, level: '', icon: 'excel'},
      {
        name: {fr: 'Statistiques', en: 'Statistics'},
        level: '',
        icon: 'statistics'
      },
      {name: {fr: 'IA', en: 'AI'}, level: '', icon: 'ai'}
    ]
  },
  {
    title: {fr: 'Management et organisation', en: 'Management & organization'},
    skills: [
      {
        name: {fr: 'Supervision', en: 'Supervision'},
        level: '',
        icon: 'supervision'
      },
      {
        name: {fr: 'Gestion d’équipe', en: 'Team management'},
        level: '',
        icon: 'team'
      },
      {
        name: {fr: 'Planification', en: 'Planning'},
        level: '',
        icon: 'planning'
      },
      {
        name: {fr: 'Contrôle qualité', en: 'Quality control'},
        level: '',
        icon: 'quality'
      },
      {
        name: {fr: 'Reporting', en: 'Reporting'},
        level: '',
        icon: 'reporting'
      }
    ]
  },
  {
    title: {fr: 'Communication et pédagogie', en: 'Communication & teaching'},
    skills: [
      {
        name: {fr: 'Relation clientèle', en: 'Customer relations'},
        level: '',
        icon: 'customer'
      },
      {
        name: {fr: 'Communication', en: 'Communication'},
        level: '',
        icon: 'communication'
      },
      {
        name: {fr: 'Formation', en: 'Training'},
        level: '',
        icon: 'training'
      },
      {
        name: {fr: 'Négociation', en: 'Negotiation'},
        level: '',
        icon: 'negotiation'
      },
      {
        name: {fr: 'Travail en équipe', en: 'Teamwork'},
        level: '',
        icon: 'teamwork'
      }
    ]
  }
];

// Niveaux déclarés. La formation « Langue et Civilisation arabes » n'étant pas
// confirmée comme diplôme, seule la langue est listée, avec un niveau à confirmer.
export const languageSkills: LanguageSkill[] = [
  {name: {fr: 'Français', en: 'French'}, level: {fr: 'Courant', en: 'Fluent'}},
  {name: {fr: 'Anglais', en: 'English'}, level: {fr: 'Notions', en: 'Basic'}},
  {
    name: {fr: 'Arabe', en: 'Arabic'},
    level: {fr: 'À confirmer', en: 'To be confirmed'}
  },
  {
    name: {fr: 'Langues nationales', en: 'National languages'},
    level: {fr: 'Malinké, Soussou, Peul', en: 'Malinke, Susu, Fulani'}
  },
  {
    name: {fr: 'Mandarin (HSK 1)', en: 'Mandarin (HSK 1)'},
    level: {fr: 'Débutant', en: 'Beginner'}
  }
];
