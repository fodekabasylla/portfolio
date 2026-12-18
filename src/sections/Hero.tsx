'use client';

import {motion, useReducedMotion} from 'framer-motion';
import {
  ArrowDown,
  AtSign,
  Download,
  Globe,
  Link2,
  Mail,
  MessageCircle
} from 'lucide-react';
import {useTranslations} from 'next-intl';
import Image from 'next/image';
import {siteConfig, type SocialLabel} from '@/data/site';
import {Link} from '@/i18n/navigation';

const socialIcons = {
  email: Mail,
  linkedin: Globe,
  github: Link2,
  whatsappGn: MessageCircle,
  whatsappCn: MessageCircle
} satisfies Record<SocialLabel, typeof Mail>;

export default function Hero() {
  const t = useTranslations('Hero');
  const tSocial = useTranslations('Social');
  const reduceMotion = useReducedMotion();

  function fade(delay: number) {
    if (reduceMotion) return {};

    return {
      initial: {opacity: 0, y: 18},
      animate: {opacity: 1, y: 0},
      transition: {duration: 0.5, delay, ease: 'easeOut' as const}
    };
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border-soft"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,var(--primary-soft),transparent_55%)]" />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_320px] lg:items-center lg:py-24">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.span
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand-soft px-4 py-1.5 text-xs font-medium text-brand sm:text-sm"
          >
            <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
            {t('availability')}
          </motion.span>

          <motion.h1
            {...fade(0.08)}
            className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {t('greeting')} <span className="text-brand">{siteConfig.name}</span>
          </motion.h1>

          <motion.p
            {...fade(0.16)}
            className="mt-4 text-lg font-medium text-brand-light sm:text-xl"
          >
            {t('title')}
          </motion.p>

          <motion.p
            {...fade(0.24)}
            className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {t('description')}
          </motion.p>

          <motion.div
            {...fade(0.32)}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="/documents/CV-Fode-Kaba-Sylla.pdf"
              download="CV-Fode-Kaba-Sylla.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition-all hover:-translate-y-0.5 hover:bg-brand-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <Download aria-hidden="true" size={17} />
              {t('downloadCv')}
            </a>

            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-xl border border-border-soft bg-surface px-5 py-3 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {t('viewProjects')}
              <ArrowDown aria-hidden="true" size={17} />
            </Link>
          </motion.div>

          <motion.div
            {...fade(0.4)}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label={tSocial('email')}
              title={tSocial('email')}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-soft bg-surface text-muted transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <AtSign aria-hidden="true" size={18} />
            </a>

            {siteConfig.socials.map((social) => {
              const Icon = socialIcons[social.label];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={tSocial(social.label)}
                  title={tSocial(social.label)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-soft bg-surface text-muted transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              );
            })}
          </motion.div>
        </div>

        <motion.div {...fade(0.2)} className="mx-auto w-56 sm:w-64 lg:w-full">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-border-soft bg-surface shadow-2xl shadow-black/20">
            <Image
              src="/images/profile.jpg"
              alt={t('photoAlt')}
              fill
              priority
              sizes="(max-width: 640px) 14rem, (max-width: 1024px) 16rem, 20rem"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-center text-xs text-muted">
            {t('photoCaption')}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
