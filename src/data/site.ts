import type {LocalizedText} from '@/types/content';

export type SocialLabel =
  | 'email'
  | 'linkedin'
  | 'github'
  | 'whatsappGn'
  | 'whatsappCn';

export type SocialLink = {
  label: SocialLabel;
  href: string;
};

// Coordonnées confirmées : CV fourni + comptes communiqués.
export const siteConfig: {
  name: string;
  role: string;
  email: string;
  phone: string;
  location: LocalizedText;
  socials: SocialLink[];
} = {
  name: 'Fodé Kaba Sylla',
  role: 'Data Analyst | IT Professional | Aspiring AI Specialist',
  email: 'amara.fodekabasylla@gmail.com',
  phone: '+224 623 18 37 21',
  location: {fr: 'Conakry, Guinée', en: 'Conakry, Guinea'},
  socials: [
    {
      label: 'linkedin',
      href: 'https://www.linkedin.com/in/fod%C3%A9-kaba-sylla'
    },
    {label: 'github', href: 'https://github.com/fodekabasylla'},
    {label: 'whatsappGn', href: 'https://wa.me/224623183721'},
    {label: 'whatsappCn', href: 'https://wa.me/8617512464851'}
  ]
};
