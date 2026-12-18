import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {use} from 'react';
import {routing} from '@/i18n/routing';
import About from '@/sections/About';
import Contact from '@/sections/Contact';
import Education from '@/sections/Education';
import Experience from '@/sections/Experience';
import Hero from '@/sections/Hero';
import Projects from '@/sections/Projects';
import Skills from '@/sections/Skills';

type Props = {
  params: Promise<{locale: string}>;
};

export default function HomePage({params}: Props) {
  const {locale} = use(params);
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <main id="main-content">
      <Hero />
      <About locale={locale} />
      <Skills locale={locale} />
      <Experience locale={locale} />
      <Education locale={locale} />
      <Projects locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}
