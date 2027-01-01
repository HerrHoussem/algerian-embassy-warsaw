'use client';

import { useMemo, useState } from 'react';
import type { Locale } from '../lib/content';
import { news, type NewsCategory, type NewsItem } from '../lib/news';

type Filter = 'all' | NewsCategory;
const categories: Filter[] = ['all', 'embassy', 'announcement', 'consular', 'investment'];
const copy = {
  en: { heading: 'News and releases', subtitle: 'Independent summaries with links to official sources.', search: 'Search news', all: 'All', embassy: 'Embassy', announcement: 'Announcements', consular: 'Consular', investment: 'Investment', more: 'Read more', less: 'Read less', source: 'Official source', none: 'No articles match your search.', previous: 'Previous article', next: 'Next article', featured: 'Featured', show: 'Show article' },
  fr: { heading: 'Actualités et communiqués', subtitle: 'Résumés indépendants avec liens vers les sources officielles.', search: 'Rechercher', all: 'Tout', embassy: 'Ambassade', announcement: 'Annonces', consular: 'Consulaire', investment: 'Investissement', more: 'Lire la suite', less: 'Réduire', source: 'Source officielle', none: 'Aucun article trouvé.', previous: 'Article précédent', next: 'Article suivant', featured: 'À la une', show: 'Afficher l’article' },
  ar: { heading: 'الأخبار والبيانات', subtitle: 'ملخصات مستقلة مع روابط للمصادر الرسمية.', search: 'ابحث في الأخبار', all: 'الكل', embassy: 'السفارة', announcement: 'الإعلانات', consular: 'قنصلي', investment: 'الاستثمار', more: 'اقرأ المزيد', less: 'عرض أقل', source: 'المصدر الرسمي', none: 'لا توجد مقالات مطابقة.', previous: 'الخبر السابق', next: 'الخبر التالي', featured: 'خبر مميز', show: 'عرض الخبر' },
};

function Media({ item, locale }: { item: NewsItem; locale: Locale }) {
  const frame = 'aspect-video w-full rounded-xl bg-gray-100 object-cover';
  // Only use IDs from trusted, curated data. No autoplay or third-party media by default.
  if (item.youtubeId && /^[\w-]{11}$/.test(item.youtubeId)) {
    return <iframe className={frame} src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}`} title={item.title[locale]} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />;
  }
  if (item.video) return <video className={frame} src={item.video} poster={item.image} controls preload="metadata" />;
  if (item.image) return <img className={frame} src={item.image} alt={item.title[locale]} loading="lazy" />;
  return null;
}

function Article({ item, locale, large = false }: { item: NewsItem; locale: Locale; large?: boolean }) {
  const t = copy[locale];
  const date = new Date(`${item.date}T12:00:00Z`);
  const dateLabel = Number.isNaN(date.getTime()) ? item.date : new Intl.DateTimeFormat(locale === 'ar' ? 'ar-DZ' : locale === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
  return (
    <article className={`card min-w-0 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm ${large && (item.image || item.video || item.youtubeId) ? 'grid gap-6 md:grid-cols-2' : 'flex flex-col gap-3'}`}>
      <Media item={item} locale={locale} />
      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-bold text-forest">
          <span className="rounded-full bg-green-50 px-3 py-1">{t[item.category ?? 'embassy']}</span>
          {large && item.featured && <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900">{t.featured}</span>}
        </div>
        <h3 className={`${large ? 'text-2xl' : 'text-lg'} font-bold leading-snug text-forest`}>{item.title[locale]}</h3>
        <time dateTime={item.date} className="mt-2 block text-sm text-gray-500">{dateLabel}</time>
        <details className="group mt-3">
          <summary className="cursor-pointer font-semibold text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{t.more}</summary>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-gray-700">{item.body[locale]}</p>
        </details>
        {item.sourceUrl && <a className="mt-4 inline-flex min-h-10 items-center font-semibold text-green-800 underline underline-offset-4" href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{t.source} ↗</a>}
      </div>
    </article>
  );
}

export default function NewsSection({ locale }: { locale: Locale }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const t = copy[locale];
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return [...news]
      .filter(item => (filter === 'all' || item.category === filter) && (!q || [item.title[locale], item.body[locale]].some(text => text.toLocaleLowerCase().includes(q))))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [filter, query, locale]);
  const activeIndex = Math.max(0, filtered.findIndex(item => item.id === activeId));
  const featured = filtered[activeIndex];
  const navigate = (delta: number) => {
    if (!filtered.length) return;
    setActiveId(filtered[(activeIndex + delta + filtered.length) % filtered.length].id);
  };

  return (
    <section dir={locale === 'ar' ? 'rtl' : 'ltr'} className="mx-auto max-w-7xl px-5 py-12 lg:px-8" aria-label={t.heading}>
      <div className="mb-6">
        <h2 className="text-3xl font-extrabold text-forest">{t.heading}</h2>
        <p className="mt-2 text-sm text-gray-600">{t.subtitle}</p>
      </div>
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t.heading}>
          {categories.map(category => <button key={category} type="button" onClick={() => { setFilter(category); setActiveId(null); }} aria-pressed={filter === category} className={`rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 ${filter === category ? 'border-green-800 bg-green-800 text-white' : 'border-gray-200 bg-white text-forest hover:bg-green-50'}`}>{t[category]}</button>)}
        </div>
        <label className="block w-full md:max-w-xs">
          <span className="sr-only">{t.search}</span>
          <input type="search" value={query} onChange={e => { setQuery(e.target.value); setActiveId(null); }} placeholder={t.search} className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-700" />
        </label>
      </div>
      {!featured ? <p role="status" className="rounded-xl bg-gray-50 p-6 text-gray-600">{t.none}</p> : <>
        <Article key={featured.id} item={featured} locale={locale} large />
        {filtered.length > 1 && <nav aria-label={t.heading} className="my-5 flex items-center justify-center gap-3">
          <button type="button" onClick={() => navigate(-1)} aria-label={t.previous} className="rounded-lg border border-gray-300 px-4 py-2 text-forest hover:bg-green-50">‹</button>
          <div className="flex max-w-[65vw] flex-wrap justify-center gap-2">
            {filtered.map((item, i) => <button key={item.id} type="button" onClick={() => setActiveId(item.id)} aria-label={`${t.show}: ${item.title[locale]}`} aria-current={i === activeIndex ? 'true' : undefined} className={`h-3 w-3 rounded-full ${i === activeIndex ? 'bg-green-800' : 'bg-gray-300'}`} />)}
          </div>
          <button type="button" onClick={() => navigate(1)} aria-label={t.next} className="rounded-lg border border-gray-300 px-4 py-2 text-forest hover:bg-green-50">›</button>
        </nav>}
        <div className="mt-6 grid items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.filter(item => item.id !== featured.id).map(item => <Article key={item.id} item={item} locale={locale} />)}
        </div>
      </>}
    </section>
  );
}
