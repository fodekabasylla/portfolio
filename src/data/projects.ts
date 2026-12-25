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
  // Présents seulement quand l'information a été vérifiée dans les fichiers
  // du projet ou fournie par Fodé. Aucun lien ni capture n'est inventé.
  description?: LocalizedText;
  stack?: LocalizedText;
  href?: string;
  // Image réelle fournie par le projet ou capture prise sur son site public.
  image?: string;
  imageAlt?: LocalizedText;
};

// Les 8 projets initialement communiqués par Fodé sont conservés.
// Cinq d'entre eux sont maintenant documentés à partir de leur dépôt local,
// et WhatsAuto est ajouté : les descriptions et technologies proviennent
// uniquement des README/package.json/requirements.txt trouvés sur le Bureau.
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
    statusKey: 'ongoing',
    description: {
      fr: "Gestion de stock et de commerce multi-entreprises : mouvements de stock, achats et ventes, factures et états, avec synchronisation hors ligne.",
      en: 'Inventory and commerce management for multiple companies: stock movements, purchases and sales, invoices and reports, with offline sync.'
    },
    stack: {
      fr: 'React, Vite, Tailwind, Django REST Framework, PostgreSQL',
      en: 'React, Vite, Tailwind, Django REST Framework, PostgreSQL'
    },
    image: '/images/projects/stockpilot.png',
    imageAlt: {
      fr: "Maquette de l'interface StockPilot",
      en: 'StockPilot interface mockup'
    }
  },
  {
    name: {fr: 'WhatsAuto', en: 'WhatsAuto'},
    category: {fr: 'Micro-SaaS', en: 'Micro-SaaS'},
    filter: 'saas',
    status: {fr: 'En cours', en: 'In progress'},
    statusKey: 'ongoing',
    description: {
      fr: "Automatisation WhatsApp pour petites entreprises : boîte de réception partagée, réponses automatiques par mots-clés, mini-CRM et abonnements.",
      en: 'WhatsApp automation for small businesses: shared inbox, keyword auto-replies, mini-CRM and subscriptions.'
    },
    stack: {
      fr: 'React, Django, Celery, Redis, PostgreSQL, API WhatsApp Cloud',
      en: 'React, Django, Celery, Redis, PostgreSQL, WhatsApp Cloud API'
    },
    image: '/images/projects/whatsauto.jpg',
    imageAlt: {
      fr: 'Capture du tableau de bord WhatsAuto',
      en: 'Screenshot of the WhatsAuto dashboard'
    }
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
    statusKey: 'ongoing',
    description: {
      fr: "Gestion financière scolaire multi-établissements : élèves, inscriptions, frais, factures, paiements, bourses et reçus PDF.",
      en: 'Multi-school financial management: students, enrolments, fees, invoices, payments, scholarships and PDF receipts.'
    },
    stack: {
      fr: 'React, Django REST Framework, PostgreSQL, openpyxl',
      en: 'React, Django REST Framework, PostgreSQL, openpyxl'
    },
    image: '/images/projects/schoolpay.jpg',
    imageAlt: {
      fr: 'Capture du tableau de bord SchoolPay',
      en: 'Screenshot of the SchoolPay dashboard'
    }
  },
  {
    name: {fr: 'TeamClock', en: 'TeamClock'},
    category: {fr: 'SaaS', en: 'SaaS'},
    filter: 'saas',
    status: {fr: 'En cours', en: 'In progress'},
    statusKey: 'ongoing',
    description: {
      fr: "Suivi des présences et des horaires : pointages, comparaison aux plannings, heures supplémentaires, congés, borne et exports PDF/Excel.",
      en: 'Attendance and time tracking: punches, shift comparisons, overtime, leave, kiosk and PDF/Excel exports.'
    },
    stack: {
      fr: 'React, TypeScript, Django, Redis, PostgreSQL, Dexie',
      en: 'React, TypeScript, Django, Redis, PostgreSQL, Dexie'
    },
    image: '/images/projects/teamclock.jpg',
    imageAlt: {
      fr: 'Capture du tableau de bord TeamClock',
      en: 'Screenshot of the TeamClock dashboard'
    }
  },
  {
    name: {fr: 'Kuma', en: 'Kuma'},
    category: {fr: 'Réseau social', en: 'Social network'},
    filter: 'web',
    status: {fr: 'En cours', en: 'In progress'},
    statusKey: 'ongoing',
    description: {
      fr: "Réseau social mobile-first autour de la langue malinké : fil, stories, snaps, groupes, événements et sons, avec modération.",
      en: 'Mobile-first social app built around the Malinke language: feed, stories, snaps, groups, events and sounds, with moderation.'
    },
    stack: {
      fr: 'Next.js, Supabase, TypeScript, Capacitor',
      en: 'Next.js, Supabase, TypeScript, Capacitor'
    },
    href: 'https://kuma-rosy.vercel.app',
    image: '/images/projects/kuma.jpg',
    imageAlt: {
      fr: "Capture de la page d'accueil de Kuma",
      en: 'Screenshot of the Kuma home page'
    }
  },
  {
    name: {fr: 'Sigui', en: 'Sigui'},
    category: {fr: 'Streaming musical', en: 'Music streaming'},
    filter: 'web',
    status: {fr: 'En cours', en: 'In progress'},
    statusKey: 'ongoing',
    description: {
      fr: "Plateforme de découverte et de streaming musical africain : lecteur persistant, playlists, portail artiste et catalogue Creative Commons.",
      en: 'African music discovery and streaming platform: persistent player, playlists, artist portal and Creative Commons catalogue.'
    },
    stack: {
      fr: 'Next.js, Supabase, Zustand, TypeScript',
      en: 'Next.js, Supabase, Zustand, TypeScript'
    },
    href: 'https://sigui.vercel.app',
    image: '/images/projects/sigui.jpg',
    imageAlt: {
      fr: 'Capture de la page Bibliothèque de Sigui',
      en: 'Screenshot of the Sigui library page'
    }
  }
];
