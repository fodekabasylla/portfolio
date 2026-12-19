import {ArrowUp} from 'lucide-react';
import {useTranslations} from 'next-intl';
import type {IconType} from 'react-icons';
import {FaLinkedin} from 'react-icons/fa';
import {SiGmail, SiGithub, SiWhatsapp} from 'react-icons/si';
import {siteConfig, type SocialLabel} from '@/data/site';

const socialIcons = {
  email: SiGmail,
  linkedin: FaLinkedin,
  github: SiGithub,
  whatsappGn: SiWhatsapp,
  whatsappCn: SiWhatsapp
} satisfies Record<SocialLabel, IconType>;

export default function Footer() {
  const t = useTranslations('Footer');
  const tSocial = useTranslations('Social');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-soft bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-muted">{t('tagline')}</p>
          <p className="mt-1 text-xs text-muted">{t('location')}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-1.5 rounded-md text-sm text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <SiGmail aria-hidden="true" size={15} />
            {tSocial('email')}
          </a>

          {siteConfig.socials.map((social) => {
            const Icon = socialIcons[social.label];
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md text-sm text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                <Icon aria-hidden="true" size={15} />
                {tSocial(social.label)}
              </a>
            );
          })}

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-md text-sm text-muted transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <ArrowUp aria-hidden="true" size={15} />
            {t('backToTop')}
          </a>
        </div>
      </div>

      <div className="border-t border-border-soft px-5 py-4 text-center text-xs text-muted">
        © {year} {siteConfig.name}. {t('rights')}
      </div>
    </footer>
  );
}
