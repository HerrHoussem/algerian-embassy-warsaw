import { notFound } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import type { Locale } from '../../../lib/content';
import { sections } from '../../../lib/discover';

const locales: Locale[] = ['en', 'fr', 'ar'];

const copy = {
  en: { heading: 'Discover and invest in Algeria', note: 'This is an unofficial website. Links open the official Embassy website.' },
  fr: { heading: 'Découvrir l’Algérie et y investir', note: 'Ce site n’est pas officiel. Les liens ouvrent le site officiel de l’ambassade.' },
  ar: { heading: 'اكتشف الجزائر واستثمر فيها', note: 'هذا موقع غير رسمي. تفتح الروابط الموقع الرسمي للسفارة.' },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function DiscoverPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = (await params).locale as Locale;
  if (!locales.includes(locale)) notFound();
  const t = copy[locale];

  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-forest md:text-4xl">{t.heading}</h1>
      <p className="mt-3 text-sm text-gray-600">{t.note}</p>
      <nav className="mt-6 flex flex-wrap gap-2">
        {sections.map((section) => (
          <a key={section.id} href={`#${section.id}`} className="rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold hover:bg-mint">{section.title[locale]}</a>
        ))}
      </nav>
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-24 pt-12">
          <h2 className="text-2xl font-bold">{section.title[locale]}</h2>
          <p className="mt-1 mb-5 text-gray-600">{section.intro[locale]}</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {section.items.map((entry) => (
              <a key={entry.url} href={entry.url} target="_blank" rel="noopener noreferrer" className="card flex items-center justify-between gap-3 p-5 font-semibold">
                <span>
                  {entry.title[locale]}
                  {entry.date && <time dateTime={entry.date} className="mt-1 block text-xs font-normal text-gray-500">{entry.date}</time>}
                </span>
                <ExternalLink size={17} className="shrink-0" />
              </a>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
