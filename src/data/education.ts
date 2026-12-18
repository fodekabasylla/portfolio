import type {LocalizedText} from '@/types/content';

export type Degree = {
  title: LocalizedText;
  level: LocalizedText;
  school?: string;
  obtained: LocalizedText;
  field?: LocalizedText;
  note?: LocalizedText;
};

export type ContinuousLearning = {
  title: LocalizedText;
  nature: LocalizedText;
  status: LocalizedText;
};

// Exclus volontairement : la formation en Langue et Civilisation arabes
// (à corriger, pas un diplôme confirmé) et la certification en comptabilité.
export const degrees: Degree[] = [
  {
    title: {fr: 'Licence en Informatique', en: 'BSc in Computer Science'},
    level: {fr: 'Bachelor / Licence', en: 'Bachelor / Licence'},
    school: 'Université de Labé',
    obtained: {fr: 'Obtenue en octobre 2024', en: 'Completed in October 2024'},
    field: {
      fr: 'Domaine : informatique et technologies numériques',
      en: 'Field: computer science and digital technologies'
    },
    note: {
      fr: 'Formation antérieure dispensée en anglais.',
      en: 'Previous coursework delivered in English.'
    }
  },
  {
    title: {fr: 'Baccalauréat Unique', en: 'High school diploma (Baccalauréat Unique)'},
    level: {fr: 'Baccalauréat', en: 'High school diploma'},
    school: 'Complexe Scolaire Maman Aicha Condé',
    obtained: {fr: '2021', en: '2021'}
  }
];

// Anciennes mentions du CV non reprises ici sans confirmation :
// AGUIPE (2024), CJP (2024), WFD Guinée (2024) et « sans certification ».
export const trainings: ContinuousLearning[] = [
  {
    title: {
      fr: 'Web Development with React',
      en: 'Web Development with React'
    },
    nature: {fr: 'Formation', en: 'Training'},
    status: {
      fr: 'Suivie, sans certification',
      en: 'Completed, no certification'
    }
  },
  {
    title: {fr: 'Data Science', en: 'Data Science'},
    nature: {
      fr: 'Apprentissage personnel',
      en: 'Self-directed learning'
    },
    status: {fr: 'En progression', en: 'In progress'}
  },
  {
    title: {fr: 'Data Analyse', en: 'Data analysis'},
    nature: {
      fr: 'Apprentissage et pratique',
      en: 'Learning and practice'
    },
    status: {fr: 'En progression', en: 'In progress'}
  },
  {
    title: {fr: 'Python', en: 'Python'},
    nature: {
      fr: 'Apprentissage technique',
      en: 'Technical learning'
    },
    status: {
      fr: 'Niveau intermédiaire déclaré',
      en: 'Self-declared intermediate level'
    }
  },
  {
    title: {fr: 'Excel', en: 'Excel'},
    nature: {
      fr: 'Apprentissage technique',
      en: 'Technical learning'
    },
    status: {
      fr: 'Niveau intermédiaire déclaré',
      en: 'Self-declared intermediate level'
    }
  },
  {
    title: {fr: 'Power BI', en: 'Power BI'},
    nature: {
      fr: 'Apprentissage technique',
      en: 'Technical learning'
    },
    status: {fr: 'En progression', en: 'In progress'}
  },
  {
    title: {fr: 'SQL', en: 'SQL'},
    nature: {
      fr: 'Apprentissage technique',
      en: 'Technical learning'
    },
    status: {fr: 'En progression', en: 'In progress'}
  },
  {
    title: {
      fr: 'Intelligence artificielle',
      en: 'Artificial intelligence'
    },
    nature: {
      fr: 'Apprentissage personnel',
      en: 'Self-directed learning'
    },
    status: {fr: 'En progression', en: 'In progress'}
  },
  {
    title: {fr: 'Mandarin / HSK 1', en: 'Mandarin / HSK 1'},
    nature: {
      fr: 'Apprentissage linguistique',
      en: 'Language learning'
    },
    status: {fr: 'Débutant', en: 'Beginner'}
  }
];
