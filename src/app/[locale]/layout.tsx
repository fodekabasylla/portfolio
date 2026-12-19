import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import Analytics from '@/components/Analytics';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import {siteConfig} from '@/data/site';
import {routing} from '@/i18n/routing';
import {getSiteUrl} from '@/lib/site-url';
import '../globals.css';

type Props = {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({locale, namespace: 'Metadata'});
  const title = t('title');
  const description = t('description');
  const openGraphLocale = locale === 'fr' ? 'fr_FR' : 'en_US';
  const alternateLocale = locale === 'fr' ? 'en_US' : 'fr_FR';

  return {
    metadataBase: new URL(getSiteUrl()),
    title,
    description,
    applicationName: siteConfig.name,
    authors: [{name: siteConfig.name}],
    creator: siteConfig.name,
    keywords: t('keywords').split(',').map((keyword) => keyword.trim()),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        fr: '/fr',
        en: '/en',
        'x-default': '/fr'
      }
    },
    openGraph: {
      type: 'website',
      locale: openGraphLocale,
      alternateLocale: [alternateLocale],
      url: `/${locale}`,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: '/images/profile.jpg',
          width: 640,
          height: 640,
          alt: t('ogImageAlt')
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/profile.jpg']
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {index: true, follow: true}
    }
  };
}

// Applique le thème avant l'hydratation pour éviter tout flash de couleur.
const themeScript = `
try {
  var saved = window.localStorage.getItem('portfolio-theme');
  var isDark = saved === 'light'
    ? false
    : saved === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : true;
  document.documentElement.classList.toggle('dark', isDark);
} catch (error) {}
`;

export default async function LocaleLayout({children, params}: Props) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations({locale, namespace: 'Metadata'});
  const tA11y = await getTranslations({locale, namespace: 'Accessibility'});

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    email: `mailto:${siteConfig.email}`,
    telephone: siteConfig.phone,
    url: `${getSiteUrl()}/${locale}`,
    description: t('description'),
    sameAs: siteConfig.socials.map((social) => social.href),
    knowsAbout: [
      'Data analysis',
      'Python',
      'React',
      'SQL',
      'Power BI',
      'Artificial intelligence'
    ]
  };
  const jsonLd = JSON.stringify(personJsonLd).replace(/</g, '\\u003c');

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: themeScript}} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: jsonLd}}
        />
      </head>
      <body
        id="top"
        className="min-h-screen bg-background text-foreground antialiased"
      >
        <NextIntlClientProvider messages={messages}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            {tA11y('skipToContent')}
          </a>
          <Header />
          {children}
          <Footer />
          <Analytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
