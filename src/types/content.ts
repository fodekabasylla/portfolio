import type {Locale} from '@/i18n/routing';

// Un texte éditorial stocké dans les deux langues dans src/data/.
// Si tu ajoutes une langue, mets d'abord à jour `locales` dans src/i18n/routing.ts.
export type LocalizedText = Record<Locale, string>;

// Clés d'icônes disponibles dans src/sections/Skills.tsx.
export type SkillIconName =
  | 'python'
  | 'react'
  | 'sql'
  | 'web'
  | 'office'
  | 'dataAnalysis'
  | 'dataScience'
  | 'powerBi'
  | 'excel'
  | 'statistics'
  | 'ai'
  | 'supervision'
  | 'team'
  | 'planning'
  | 'quality'
  | 'reporting'
  | 'customer'
  | 'communication'
  | 'training'
  | 'negotiation'
  | 'teamwork';

export type Skill = {
  name: LocalizedText;
  // Niveau volontairement vide : aucun niveau n'a été inventé.
  // Renseigne une chaîne plus tard si tu veux l'afficher dans l'interface.
  level: string;
  icon?: SkillIconName;
};

export type SkillGroup = {
  title: LocalizedText;
  skills: Skill[];
};

export type LanguageSkill = {
  name: LocalizedText;
  level: LocalizedText;
};
