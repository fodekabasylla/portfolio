import type {LanguageSkill, SkillGroup} from '@/types/content';

// Liste actualisée des compétences fournie par Fodé.
// Les niveaux restent vides : seuls les niveaux déclarés sont affichés,
// et ils sont enregistrés dans education.ts (Python, Excel, Mandarin).
export const skillGroups: SkillGroup[] = [
  {
    title: {
      fr: 'Informatique et programmation',
      en: 'Computer science & programming'
    },
    skills: [
      {name: {fr: 'Python', en: 'Python'}, level: ''},
      {name: {fr: 'React', en: 'React'}, level: ''},
      {name: {fr: 'SQL', en: 'SQL'}, level: ''},
      {
        name: {fr: 'Développement Web', en: 'Web development'},
        level: ''
      },
      {name: {fr: 'Microsoft Office', en: 'Microsoft Office'}, level: ''}
    ]
  },
  {
    title: {
      fr: 'Data et intelligence artificielle',
      en: 'Data & artificial intelligence'
    },
    skills: [
      {name: {fr: 'Data Analysis', en: 'Data analysis'}, level: ''},
      {name: {fr: 'Data Science', en: 'Data science'}, level: ''},
      {name: {fr: 'Power BI', en: 'Power BI'}, level: ''},
      {name: {fr: 'Excel', en: 'Excel'}, level: ''},
      {name: {fr: 'Statistiques', en: 'Statistics'}, level: ''},
      {name: {fr: 'IA', en: 'AI'}, level: ''}
    ]
  },
  {
    title: {fr: 'Management et organisation', en: 'Management & organization'},
    skills: [
      {name: {fr: 'Supervision', en: 'Supervision'}, level: ''},
      {name: {fr: 'Gestion d’équipe', en: 'Team management'}, level: ''},
      {name: {fr: 'Planification', en: 'Planning'}, level: ''},
      {name: {fr: 'Contrôle qualité', en: 'Quality control'}, level: ''},
      {name: {fr: 'Reporting', en: 'Reporting'}, level: ''}
    ]
  },
  {
    title: {fr: 'Communication et pédagogie', en: 'Communication & teaching'},
    skills: [
      {name: {fr: 'Relation clientèle', en: 'Customer relations'}, level: ''},
      {name: {fr: 'Communication', en: 'Communication'}, level: ''},
      {name: {fr: 'Formation', en: 'Training'}, level: ''},
      {name: {fr: 'Négociation', en: 'Negotiation'}, level: ''},
      {name: {fr: 'Travail en équipe', en: 'Teamwork'}, level: ''}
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
