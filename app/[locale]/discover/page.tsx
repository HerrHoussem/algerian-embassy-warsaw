import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Compass, Globe2, Newspaper, TrendingUp } from 'lucide-react';
import { discoverContent } from '../../../lib/discover';
import { locales, type Locale } from '../../../lib/content';

const icons = {
  'discover-algeria': Compass,
  'invest-in-algeria': TrendingUp,
  announcements: Newspaper,
  'diplomatic-directories': Globe2,
};

export default async function DiscoverPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!locales.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;
  const page = discoverContent[locale];

  return (
    <main dir={locale === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen pb-16">
      <section className="hero text-white">
        <div className="mx-auto max-w-7xl px-5 pb-20 pt-14 md:pb-28 md:pt-20 lg:px-8">
          <Link href={`/${locale}`} className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-white">
            <span aria-hidden="true">←</span>{locale === 'fr' ? 'Accueil' : locale === 'ar' ? 'الرئيسية' : 'Home'}
          </Link>
          <p className="tag mb-4 text-[#e2c47f]">{page.eyebrow}</p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-[-.03em] md:text-6xl">{page.title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">{page.intro}</p>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-10 grid max-w-7xl gap-5 px-5 md:grid-cols-2 lg:px-8">
        {page.sections.map((section) => {
          const Icon = icons[section.id as keyof typeof icons];
          return (
            <section key={section.id} className="card p-6 md:p-8">
              <div className="mb-5 flex items-start gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#edf4ee] text-forest"><Icon size={23} /></span>
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#183b2f] md:text-2xl">{section.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{section.description}</p>
                </div>
              </div>
              <ul className="divide-y divide-gray-100">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-4 rounded-lg py-3.5 text-[#234535] transition hover:bg-[#f7faf6] hover:px-2">
                      <span>
                        <strong className="block text-sm font-semibold group-hover:text-[#176647]">{item.title}</strong>
                        <span className="mt-1 block text-xs leading-relaxed text-gray-500">{item.description}</span>
                      </span>
                      <ArrowUpRight size={17} className="mt-0.5 shrink-0 text-[#73877b] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#176647]" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <p className="mx-auto mt-8 max-w-7xl px-5 text-xs leading-relaxed text-gray-500 lg:px-8">{page.sourceNote}</p>
    </main>
  );
}
