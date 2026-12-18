import type {LocalizedText} from '@/types/content';

export type ProjectFilter = 'all' | 'data' | 'saas' | 'web';
export type ProjectCategory = Exclude<ProjectFilter, 'all'>;
export type ProjectStatus = 'practical' | 'development' | 'ongoing';

export type Project = {
  name: LocalizedText;
  category: LocalizedText;
  // Regroupement utilisé uniquement par les filtres de l'interface.
  filter: ProjectCategory;
  status: LocalizedText;
  statusKey: ProjectStatus;
  // Aucun lien, capture d'écran ni description n'a été fourni pour l'instant.
  // Ajoute ici `href`, `image` ou `description` quand tu les auras validés.
};

// Les 8 projets sont ceux communiqués par Fodé. Le troisième champ de sa liste
// a été repris comme statut. Pour les 6 projets notés seulement « Projet »,
// Fodé a précisé « en cours » : ils affichent donc « En cours / In progress ».
export const projects: Project[] = [
  {
    name: {
      fr: "Analyse des ventes d'une boutique de Conakry",
      en: 'Sales analysis for a shop in Conakry'
    },
    category: {fr: 'Data Analyse', en: 'Data analysis'},
    filter: 'data',
    status: {fr: 'Projet pratique', en: 'Practical project'},
    statusKey: 'practical'
  },
  {
    name: {
      fr: 'Analyse macroéconomique de la Guinée',
      en: 'Macroeconomic analysis of Guinea'
    },
    category: {fr: 'Python / Data', en: 'Python / Data'},
    filter: 'data',
    status: {fr: 'En développement', en: 'In development'},
    statusKey: 'development'
  },
  {
    name: {fr: 'StockPilot', en: 'StockPilot'},
    category: {fr: 'Micro-SaaS', en: 'Micro-SaaS'},
    filter: 'saas',
    status: {fr: 'En cours', en: 'In progress'},
    statusKey: 'ongoing'
  },
  {
    name: {fr: 'LeadFlow', en: 'LeadFlow'},
    category: {fr: 'Micro-SaaS', en: 'Micro-SaaS'},
    filter: 'saas',
    status: {fr: 'En cours', en: 'In progress'},
    statusKey: 'ongoing'
  },
  {
    name: {fr: 'SchoolPay', en: 'SchoolPay'},
    category: {fr: 'EdTech', en: 'EdTech'},
    filter: 'web',
    status: {fr: 'En cours', en: 'In progress'},
    statusKey: 'ongoing'
  },
  {
    name: {fr: 'TeamClock', en: 'TeamClock'},
    category: {fr: 'SaaS', en: 'SaaS'},
    filter: 'saas',
    status: {fr: 'En cours', en: 'In progress'},
    statusKey: 'ongoing'
  },
  {
    name: {fr: 'Kuma', en: 'Kuma'},
    category: {fr: 'Réseau social', en: 'Social network'},
    filter: 'web',
    status: {fr: 'En cours', en: 'In progress'},
    statusKey: 'ongoing'
  },
  {
    name: {fr: 'Sigui', en: 'Sigui'},
    category: {fr: 'Streaming musical', en: 'Music streaming'},
    filter: 'web',
    status: {fr: 'En cours', en: 'In progress'},
    statusKey: 'ongoing'
  }
];
